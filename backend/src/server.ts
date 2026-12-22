import express, { Request, Response, NextFunction } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';
import { Prisma } from '@prisma/client';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { z } from 'zod';
import { db, checkDbConnection } from './db.js';
import { PostgresRateLimitStore } from './rateLimit.js';
import { sendLeadNotification, dispatchLeadEmails } from './mailer.js';
import { generateAveriqChatReply, generateAssistantReply } from './ai.js';

dotenv.config();

const app = express();
if (process.env.VERCEL === '1') app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Security & Parsing Middlewares
app.use(helmet());
app.use(cors({
  origin: [CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

// Rate limiter for contact submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  store: new PostgresRateLimitStore('contact:'),
  passOnStoreError: false,
  message: {
    success: false,
    message: 'Demasiadas solicitudes desde esta IP. Por favor intenta más tarde.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Both chats share the same per-IP allowance and a daily application budget.
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  store: new PostgresRateLimitStore('ai:'),
  passOnStoreError: false,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Alcanzaste el límite de consultas. Intentá de nuevo más tarde.' }
});

const aiDailyLimit = z.coerce.number().int().min(1).max(100000).parse(process.env.AI_DAILY_LIMIT || '300');
const aiDailyLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: aiDailyLimit,
  keyGenerator: () => 'application',
  store: new PostgresRateLimitStore('ai-daily:'),
  passOnStoreError: false,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'El chat alcanzó su límite diario. Podés contactarnos por el formulario o WhatsApp.' }
});

app.use('/api/leads', (req: Request, res: Response, next: NextFunction) => {
  const token = process.env.LEADS_ADMIN_TOKEN;
  if (!token) {
    res.status(503).json({ success: false, message: 'Administración de leads deshabilitada.' });
    return;
  }
  const authorization = req.get('authorization') || '';
  const expected = createHash('sha256').update('Bearer ' + token).digest();
  const supplied = createHash('sha256').update(authorization).digest();
  if (!timingSafeEqual(expected, supplied)) {
    res.setHeader('WWW-Authenticate', 'Bearer');
    res.status(401).json({ success: false, message: 'Autenticación requerida.' });
    return;
  }
  next();
});

// Zod Validation Schema for Leads
const ContactLeadSchema = z.object({
  fullName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100),
  email: z.string().email('Formato de correo electrónico inválido'),
  phone: z.string().max(30).optional().nullable(),
  company: z.string().max(100).optional().nullable(),
  serviceInterest: z.string().default('chatbot_support'),
  message: z.string().min(5, 'El mensaje debe tener al menos 5 caracteres').max(2000),
  locale: z.string().default('es'),
  source: z.string().default('web_form'),
  metadata: z.record(z.any()).optional().nullable()
});

const UpdateLeadSchema = z.object({
  status: z.enum(['NUEVO', 'CONTACTADO', 'EN_EVALUACION', 'CONVERTIDO', 'DESCARTADO']).optional(),
  notes: z.string().max(2000).optional().nullable()
});

// Service key mapper for Prisma Enum
function mapServiceInterest(service: string) {
  switch (service.toLowerCase()) {
    case 'chatbot_support': return 'CHATBOT_SUPPORT';
    case 'chatbot_sales': return 'CHATBOT_SALES';
    case 'pos': return 'POS';
    case 'accounts_payable': return 'ACCOUNTS_PAYABLE';
    case 'clinics': return 'CLINICS';
    case 'consulting': return 'CONSULTING';
    case 'barbershops': return 'SAAS_CUSTOM';
    case 'saas_custom': return 'SAAS_CUSTOM';
    default: return 'OTHER';
  }
}

// ----------------------------------------------------
// 1. HEALTH & OPERATIONAL ROUTES
// ----------------------------------------------------
app.get('/api/health', async (_req: Request, res: Response) => {
  const connected = await checkDbConnection();
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'unavailable',
    brand: 'Averiq — Inteligencia que funciona',
    timestamp: new Date().toISOString(),
    database: connected ? 'connected (PostgreSQL)' : 'unavailable'
  });
});

app.get('/api/stats', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      uptime: process.uptime(),
      version: '2.0.0',
      activeModules: [
        'Chatbot Support & Sales',
        'Small Business POS',
        'Accounts Payable Automation',
        'Healthcare & Clinics ERP',
        'AI Strategy & Private LLMs'
      ]
    }
  });
});

// ----------------------------------------------------
// 2. LEAD SUBMISSION (WEB FORM / ASSISTANT / SIMULATOR)
// ----------------------------------------------------
app.post('/api/contact', contactLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = ContactLeadSchema.parse(req.body);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';

    const leadRecord = await db.lead.create({
      data: {
        fullName: validatedData.fullName,
        email: validatedData.email,
        phone: validatedData.phone || null,
        company: validatedData.company || null,
        serviceInterest: mapServiceInterest(validatedData.serviceInterest),
        message: validatedData.message,
        locale: validatedData.locale,
        source: validatedData.source,
        metadata: validatedData.metadata || undefined,
        ipAddress: clientIp
      }
    });

    // Complete both internal notification and visitor confirmation before the function returns.
    await dispatchLeadEmails(validatedData);

    res.status(201).json({
      success: true,
      message: validatedData.locale === 'en'
        ? 'Thank you! Your inquiry has been received. An Averiq specialist will contact you shortly.'
        : '¡Gracias! Tu consulta ha sido recibida. Un especialista de Averiq se contactará a la brevedad.',
      leadId: leadRecord.id
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Datos de formulario inválidos',
        errors: error.errors
      });
    }
    next(error);
  }
});

// ----------------------------------------------------
// 2.1 AI CHAT SIMULATION ENDPOINT (FASE 3)
// ----------------------------------------------------
const AiChatSchema = z.object({
  message: z.string().min(1, 'El mensaje no puede estar vacío').max(1000),
  history: z.array(z.object({
    sender: z.enum(['user', 'bot']),
    text: z.string().max(4000)
  })).max(8).optional().default([]),
  locale: z.string().default('es')
});

app.post('/api/ai/simulate-chat', aiLimiter, aiDailyLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { message, history, locale } = AiChatSchema.parse(req.body);
    const result = await generateAveriqChatReply(message, history, locale);
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: 'Parámetros inválidos', errors: error.errors });
    }
    next(error);
  }
});

// ----------------------------------------------------
// 2.2 FLOATING ASSISTANT WITH AUTONOMOUS LEAD CAPTURE (FASE 4)
// ----------------------------------------------------
const AssistantChatSchema = z.object({
  sessionId: z.string().max(200).optional(),
  message: z.string().min(1, 'El mensaje no puede estar vacío').max(1000),
  history: z.array(z.object({
    sender: z.enum(['user', 'bot']),
    text: z.string().max(4000)
  })).max(8).optional().default([]),
  locale: z.string().default('es')
});

app.post('/api/ai/assistant', aiLimiter, aiDailyLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { sessionId, message, history, locale } = AssistantChatSchema.parse(req.body);
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';

    const result = await generateAssistantReply(message, history, locale);

    let leadCapturedForResponse = false;

    // If the assistant autonomously captured a lead during the conversation
    if (result.leadCaptured && result.leadData) {
      const syntheticEmail = `${sessionId || Date.now()}@chat.lead`;
      const extractedFullName = result.leadData.fullName;
      const extractedEmail = result.leadData.email;
      const extractedPhone = result.leadData.phone;
      const extractedCompany = result.leadData.company;
      const extractedService = result.leadData.serviceInterest || 'saas_custom';

      const formattedMessage = `[Captura Autónoma Chatbot]: "${message}"\n\nÚltimos mensajes de la sesión:\n${history.slice(-4).map(h => `${h.sender.toUpperCase()}: ${h.text}`).join('\n')}`;
      const metadataPayload = {
        sessionId: sessionId || null,
        chatSnippet: history.slice(-4)
      };

      const existingLead = sessionId
        ? await db.lead.findFirst({
            where: {
              source: 'chat_assistant',
              metadata: {
                path: ['sessionId'],
                equals: sessionId
              }
            },
            orderBy: { createdAt: 'desc' }
          })
        : null;

      if (existingLead) {
        const existingHasRealEmail = !existingLead.email.toLowerCase().endsWith('@chat.lead');
        const hasNewEmail = Boolean(
          extractedEmail &&
          (!existingHasRealEmail || existingLead.email.toLowerCase() !== extractedEmail.toLowerCase())
        );
        const existingPhoneDigits = existingLead.phone?.replace(/\D/g, '') || '';
        const extractedPhoneDigits = extractedPhone?.replace(/\D/g, '') || '';
        const hasNewPhone = Boolean(extractedPhone && extractedPhoneDigits !== existingPhoneDigits);
        const isGenericExistingName =
          existingLead.fullName === 'Prospecto Web (Asistente)' ||
          existingLead.fullName === 'Usuario Web (Chat)';

        const mergedFullName =
          extractedFullName && (isGenericExistingName || extractedFullName !== existingLead.fullName)
            ? extractedFullName
            : existingLead.fullName;
        const mergedEmail = hasNewEmail && extractedEmail ? extractedEmail : existingLead.email;
        const mergedPhone = hasNewPhone && extractedPhone ? extractedPhone : existingLead.phone;
        const mergedCompany = extractedCompany || existingLead.company;
        const mergedServiceKey =
          extractedService !== 'saas_custom'
            ? extractedService
            : existingLead.serviceInterest.toLowerCase();

        await db.lead.update({
          where: { id: existingLead.id },
          data: {
            fullName: mergedFullName,
            email: mergedEmail,
            phone: mergedPhone,
            company: mergedCompany,
            serviceInterest: mapServiceInterest(mergedServiceKey),
            message: formattedMessage,
            metadata: metadataPayload
          }
        });

        // Notify and show confirmation only if the user provided new contact details
        if (hasNewEmail || hasNewPhone) {
          leadCapturedForResponse = true;
          const updatedLeadPayload = {
            fullName: mergedFullName,
            email: mergedEmail,
            phone: mergedPhone,
            company: mergedCompany,
            serviceInterest: mergedServiceKey,
            message: formattedMessage,
            locale,
            source: 'chat_assistant'
          };
          // Only send visitor auto-reply if a real email was newly provided/updated
          if (hasNewEmail) {
            await dispatchLeadEmails(updatedLeadPayload);
          } else {
            await sendLeadNotification(updatedLeadPayload);
          }
        }
      } else {
        const leadPayload = {
          fullName: extractedFullName || 'Prospecto Web (Asistente)',
          email: extractedEmail || syntheticEmail,
          phone: extractedPhone || null,
          company: extractedCompany || null,
          serviceInterest: extractedService,
          message: formattedMessage,
          locale,
          source: 'chat_assistant'
        };

        await db.lead.create({
          data: {
            fullName: leadPayload.fullName,
            email: leadPayload.email,
            phone: leadPayload.phone,
            company: leadPayload.company,
            serviceInterest: mapServiceInterest(leadPayload.serviceInterest),
            message: leadPayload.message,
            locale: leadPayload.locale,
            source: 'chat_assistant',
            metadata: metadataPayload,
            ipAddress: clientIp
          }
        });

        // A captured lead is confirmed only after PostgreSQL accepts it.
        leadCapturedForResponse = true;
        await dispatchLeadEmails(leadPayload);
      }
    }

    res.json({
      success: true,
      data: {
        ...result,
        leadCaptured: leadCapturedForResponse
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: 'Parámetros inválidos', errors: error.errors });
    }
    next(error);
  }
});

// ----------------------------------------------------
// 3. LEADS MANAGEMENT & ANALYTICS API (FASE 2)
// ----------------------------------------------------

// GET /api/leads/stats - Analytics Dashboard Metrics
app.get('/api/leads/stats', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalCount, todayCount, statusDistribution, serviceDistribution, sourceDistribution] = await Promise.all([
      db.lead.count(),
      db.lead.count({ where: { createdAt: { gte: today } } }),
      db.lead.groupBy({ by: ['status'], _count: { status: true } }),
      db.lead.groupBy({ by: ['serviceInterest'], _count: { serviceInterest: true } }),
      db.lead.groupBy({ by: ['source'], _count: { source: true } })
    ]);

    return res.json({
      success: true,
      data: {
        totalLeads: totalCount,
        leadsToday: todayCount,
        byStatus: Object.fromEntries(statusDistribution.map(s => [s.status, s._count.status])),
        byService: Object.fromEntries(serviceDistribution.map(s => [s.serviceInterest, s._count.serviceInterest])),
        bySource: Object.fromEntries(sourceDistribution.map(s => [s.source, s._count.source]))
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/leads - List and Search Leads (Filtered & Paginated)
app.get('/api/leads', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, service, search, page = '1', limit = '50' } = req.query;
    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit as string, 10) || 50));
    const skip = (pageNum - 1) * limitNum;

    const whereClause: any = {};

    if (status && typeof status === 'string' && status !== 'ALL') {
      whereClause.status = status;
    }

    if (service && typeof service === 'string' && service !== 'ALL') {
      whereClause.serviceInterest = mapServiceInterest(service);
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      whereClause.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { message: { contains: search, mode: 'insensitive' } }
      ];
    }

    const [total, leads] = await Promise.all([
      db.lead.count({ where: whereClause }),
      db.lead.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum
      })
    ]);

    return res.json({
      success: true,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      },
      data: leads
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/leads/:id - Get Single Lead
app.get('/api/leads/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);

    const lead = await db.lead.findUnique({ where: { id } });
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead no encontrado' });
    }
    return res.json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/leads/:id - Update Status / Notes
app.patch('/api/leads/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const validatedUpdate = UpdateLeadSchema.parse(req.body);

    const updated = await db.lead.update({
      where: { id },
      data: {
        ...(validatedUpdate.status ? { status: validatedUpdate.status } : {}),
        ...(validatedUpdate.notes !== undefined ? { notes: validatedUpdate.notes } : {})
      }
    });
    return res.json({ success: true, message: 'Lead actualizado correctamente', data: updated });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: 'Datos inválidos', errors: error.errors });
    }
    next(error);
  }
});

// DELETE /api/leads/:id - Delete Lead
app.delete('/api/leads/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);

    await db.lead.delete({ where: { id } });
    return res.json({ success: true, message: 'Lead eliminado correctamente' });
  } catch (error) {
    next(error);
  }
});

// ----------------------------------------------------
// 4. CENTRALIZED ERROR HANDLER & SERVER BOOT
// ----------------------------------------------------
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Prisma.PrismaClientKnownRequestError ||
      err instanceof Prisma.PrismaClientInitializationError ||
      err instanceof Prisma.PrismaClientUnknownRequestError) {
    const code = 'code' in err ? err.code : undefined;
    console.error('[Database Operation Failed]', code || err.name);
    const status = code === 'P2025' ? 404 : 503;
    res.status(status).json({
      success: false,
      message: status === 404 ? 'Lead no encontrado' : 'No se pudo completar la operación. Por favor intentá de nuevo.'
    });
    return;
  }
  console.error('[Unhandled Server Error]', err.name);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor. Por favor intenta más tarde.'
  });
});

export default app;

if (require.main === module) {
  app.listen(PORT, async () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Averiq Backend API running on port ${PORT}`);
    console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📊 Leads Analytics API: http://localhost:${PORT}/api/leads/stats`);
    console.log(`======================================================\n`);
    await checkDbConnection();
  });
}
