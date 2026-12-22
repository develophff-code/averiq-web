import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('[AI] GEMINI_API_KEY not configured.');
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

const AVERIQ_SYSTEM_PROMPT = `
Eres el Asistente Técnico y Consultor Experto de Averiq ("Inteligencia que funciona").
Averiq es una empresa de tecnología e ingeniería de software especializada en Inteligencia Artificial aplicada y desarrollo SaaS a medida.

Soluciones y Servicios Principales de Averiq:
1. Chatbots de Atención al Cliente 24/7: Agentes conversacionales conectados con bases de conocimiento, reducción del 70% en carga de tickets, integración con WhatsApp Business API y Web, escalamiento humano inteligente.
2. Chatbots de Ventas y Prospección: Calificación automática de prospectos, sincronización en tiempo real con CRM, cotizaciones dinámicas y agendamiento directo.
3. POS Inteligente para Pequeños Negocios: Punto de venta ágil, control de inventario multi-sucursal, facturación digital/fiscal y analítica de ventas desde celular, tablet o PC.
4. Cuentas a Pagar & Proveedores: Circuito automatizado de compras con extracción OCR de facturas, detección de comprobantes duplicados, calendario de vencimientos y conciliación.
5. Consultorios Médicos y Obras Sociales: Gestión integral de centros de salud y profesionales, turnos autogestionables, validación de cobertura de obras sociales y recordatorios por WhatsApp.
6. Consultoría e Integración de IA Corporativa: Diagnóstico de cuellos de botella, desarrollo e integración de modelos LLM privados/on-premise, automatización de procesos (RPA + IA) y gobernanza de datos.

Instrucciones de Respuesta:
- Sé pragmático, profesional, claro y tecnológicamente sólido. Evita el "humo" o respuestas genéricas abstractas.
- Explica con precisión arquitecturas técnicas (React, TypeScript, Node.js, PostgreSQL, APIs REST/Webhooks), integraciones y beneficios medibles.
- Si el usuario pregunta en español, responde en español neutro o profesional. Si pregunta en inglés, responde en inglés impecable.
- Mantén las respuestas concisas (1 a 3 párrafos como máximo) para una experiencia conversacional ágil.
`;

const ASSISTANT_SYSTEM_PROMPT = `
Eres el Asistente Inteligente de Averiq ("Inteligencia que funciona").
Tu misión es atender a los visitantes del sitio web, orientarlos sobre nuestros productos y servicios SaaS e IA, y facilitar que agenden una demostración o se contacten con el equipo de Averiq.

Nuestras Unidades de Negocio:
- Actividad Principal: Consultoría en Inteligencia Artificial Privada (On-Premise) en San Juan y región de Cuyo para empresas (Minería, Salud, Estudios Jurídicos/Contables/Escribanías y Agroindustria). Modelos de lenguaje 100% locales en los servidores del cliente, cero fuga de datos, cumplimiento Ley 25.326, enfoque de Análisis de Sistemas y metodología en 4 etapas (01 Diagnóstico y Hoja de Ruta 1-2 semanas bonificable al piloto, 02 Piloto Controlado 3-5 semanas, 03 Despliegue en Producción, 04 Soporte y Evolución Continua).
- División Productos SaaS (/productos-saas) para comercios y profesionales independientes:
  1. Chatbots de Atención y Ventas (WhatsApp Business y Web).
  2. POS Inteligente para Pequeños Negocios (Control de stock, facturación digital).
  3. Cuentas a Pagar & Proveedores (Extracción OCR de facturas, control de duplicados).
  4. Consultorios Médicos & Obras Sociales (Agenda de turnos online, validación de coberturas, recordatorios WhatsApp).
  5. Gestión de Barberías (Turnos por barbero, comisiones de peluqueros y caja diaria).

Directrices de Conversación:
- Sé cordial, profesional, ágil y resolutivo.
- Respuestas breves y fáciles de leer en dispositivos móviles (máximo 2 párrafos).
- Cuando el usuario manifieste interés en precios, contratar, pedir una demo o hablar con un especialista, invítalo amablemente a compartir su correo, WhatsApp o nombre para que el equipo lo contacte de inmediato.
- Si el usuario comparte datos de contacto (email o teléfono), confírmale calurosamente que el equipo de Averiq se comunicará a la brevedad.
- Si en su último mensaje el usuario proporcionó un email o teléfono de contacto, agrega al final de tu mensaje el siguiente bloque exacto usando JSON válido (usa null sin comillas cuando falte un dato; para serviceInterest usa uno de: chatbot_support, chatbot_sales, pos, accounts_payable, clinics, consulting, saas_custom, other):
<!--LEAD_CAPTURE:{"fullName":null,"email":null,"phone":null,"company":null,"serviceInterest":"saas_custom"}-->
- NO agregues el bloque LEAD_CAPTURE si el usuario ya había compartido sus datos en un turno anterior y no agregó nuevos datos de contacto en el último mensaje.
`;

const PLACEHOLDER_VALUES = new Set([
  'null',
  'undefined',
  'none',
  'n/a',
  'na',
  'ninguno',
  'ninguna',
  'desconocido',
  'desconocida',
  'no especificado',
  'no especificada',
  'no proporcionado',
  'no proporcionada',
  'nombre del usuario',
  'correo o null',
  'telefono o null',
  'teléfono o null',
  'empresa o null'
]);

const EMAIL_EXACT_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const EMAIL_INLINE_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_CHARS_ONLY_REGEX = /^[\d\s+\-().]+$/;
const CUIT_REGEX = /\b(?:20|23|24|27|30|33|34)-\d{7,8}-\d\b/g;
const DATE_REGEX = /\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]\d{2,4})\b/g;
const CURRENCY_REGEX = /(?:USD|ARS|EUR|\$|€)\s*\d[\d.,\s]*/gi;
const PHONE_CANDIDATE_REGEX = /(?<!\d)(?:\+\d{1,3}[\s.-]?)?(?:\(?\d{1,4}\)?[\s.-]?){2,5}\d{2,4}(?!\d)/g;

export function cleanOptionalString(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (PLACEHOLDER_VALUES.has(trimmed.toLowerCase())) return undefined;
  return trimmed.slice(0, maxLength);
}

export function normalizeEmail(value: unknown): string | undefined {
  const cleaned = cleanOptionalString(value, 254);
  if (!cleaned) return undefined;
  if (!EMAIL_EXACT_REGEX.test(cleaned)) return undefined;
  if (cleaned.toLowerCase().endsWith('@chat.lead')) return undefined;
  return cleaned;
}

export function normalizePhone(value: unknown): string | undefined {
  const cleaned = cleanOptionalString(value, 30);
  if (!cleaned) return undefined;
  if (!PHONE_CHARS_ONLY_REGEX.test(cleaned)) return undefined;
  if (/^(?:20|23|24|27|30|33|34)-\d{7,8}-\d$/.test(cleaned)) return undefined;
  if (/^\d{4}[-/]\d{2}[-/]\d{2}$/.test(cleaned)) return undefined;
  if (/^000\d-/.test(cleaned)) return undefined;

  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return undefined;

  // Bare numbers without separators/+ must look like a real phone (10-15 digits)
  const hasFormatting = /[+\s\-().]/.test(cleaned);
  if (!hasFormatting && digits.length < 10) return undefined;

  return cleaned;
}

export function extractContactFromMessage(userMessage: string): { email?: string; phone?: string } {
  const emailMatch = userMessage.match(EMAIL_INLINE_REGEX);
  const email = emailMatch ? normalizeEmail(emailMatch[0]) : undefined;

  const scrubbedForPhone = userMessage
    .replace(EMAIL_INLINE_REGEX, ' ')
    .replace(CUIT_REGEX, ' ')
    .replace(DATE_REGEX, ' ')
    .replace(CURRENCY_REGEX, ' ');

  let phone: string | undefined;
  for (const match of scrubbedForPhone.matchAll(PHONE_CANDIDATE_REGEX)) {
    const candidate = normalizePhone(match[0]);
    if (candidate) {
      phone = candidate;
      break;
    }
  }

  return { email, phone };
}

export interface ChatHistoryItem {
  sender: 'user' | 'bot';
  text: string;
}

export interface AssistantLeadData {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
}

export interface AssistantResponse {
  reply: string;
  leadCaptured: boolean;
  leadData?: AssistantLeadData;
  modelUsed: string;
  latencyMs: number;
}

// SIMULATOR AI GENERATOR
export async function generateAveriqChatReply(
  userMessage: string,
  history: ChatHistoryItem[] = [],
  locale: string = 'es'
): Promise<{ reply: string; modelUsed: string; latencyMs: number }> {
  const startTime = Date.now();
  const ai = getAiClient();

  if (!ai) {
    const fallback = locale === 'en'
      ? "At Averiq, we engineer custom SaaS, intelligent chatbots, and enterprise AI workflows. Please reach out via our contact form or WhatsApp for a tailored diagnostic."
      : "En Averiq desarrollamos SaaS a medida, chatbots inteligentes y automatizaciones operativas con IA. Contáctanos por nuestro formulario o WhatsApp para un diagnóstico personalizado.";
    return { reply: fallback, modelUsed: 'fallback-static', latencyMs: Date.now() - startTime };
  }

  const candidateModels = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-flash-latest'];

  const contents = [
    ...history.slice(-6).map(h => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }]
    }
  ];

  for (const modelName of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction: AVERIQ_SYSTEM_PROMPT,
          temperature: 0.6
        }
      });

      const reply = response.text || (locale === 'en' ? "How else can I assist with Averiq's solutions?" : "¿En qué otra solución de Averiq puedo orientarte?");
      const latencyMs = Date.now() - startTime;
      return { reply, modelUsed: modelName, latencyMs };
    } catch (err: any) {
      console.warn(`[AI Error] Model ${modelName} failed:`, err.message);
    }
  }

  const latencyMs = Date.now() - startTime;
  const fallback = locale === 'en'
    ? "Averiq engineers precise AI & SaaS platforms tailored to your business operations. Connect directly with our engineering team via WhatsApp or the contact section."
    : "Averiq diseña software a medida e inteligencia artificial adaptada a los flujos reales de tu negocio. Conéctate directamente con nuestro equipo por WhatsApp o el formulario de contacto.";

  return { reply: fallback, modelUsed: 'fallback-safe', latencyMs };
}

// FLOATING ASSISTANT AI GENERATOR (WITH AUTONOMOUS LEAD EXTRACTION)
export async function generateAssistantReply(
  userMessage: string,
  history: ChatHistoryItem[] = [],
  locale: string = 'es'
): Promise<AssistantResponse> {
  const startTime = Date.now();
  const ai = getAiClient();
  const directContact = extractContactFromMessage(userMessage);

  const buildFallbackLead = (): { leadCaptured: boolean; leadData?: AssistantLeadData } => {
    if (!directContact.email && !directContact.phone) {
      return { leadCaptured: false };
    }
    return {
      leadCaptured: true,
      leadData: {
        email: directContact.email,
        phone: directContact.phone,
        serviceInterest: 'saas_custom'
      }
    };
  };

  if (!ai) {
    const fallback = locale === 'en'
      ? "Hello! I can guide you through our SaaS, Chatbots, and AI solutions. Feel free to contact our team via WhatsApp or the form below."
      : "¡Hola! Puedo orientarte sobre nuestros Chatbots, POS, Turnos médicos y Consultoría de IA. También podés hablar directamente con un asesor por WhatsApp.";
    return { reply: fallback, ...buildFallbackLead(), modelUsed: 'fallback-static', latencyMs: Date.now() - startTime };
  }

  const candidateModels = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-flash-latest'];

  const contents = [
    ...history.slice(-8).map(h => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }]
    }
  ];

  for (const modelName of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction: ASSISTANT_SYSTEM_PROMPT,
          temperature: 0.65
        }
      });

      let rawReply = response.text || "";
      let parsedLead: AssistantLeadData | undefined;

      // Extract <!--LEAD_CAPTURE:...--> if present
      const leadMatch = rawReply.match(/<!--LEAD_CAPTURE:(\{.*?\})-->/s);
      if (leadMatch) {
        // Always strip the hidden marker from the user-facing text
        rawReply = rawReply.replace(leadMatch[0], '').trim();
        try {
          const rawJson = JSON.parse(leadMatch[1]) as Record<string, unknown>;
          parsedLead = {
            fullName: cleanOptionalString(rawJson.fullName, 100),
            email: normalizeEmail(rawJson.email),
            phone: normalizePhone(rawJson.phone),
            company: cleanOptionalString(rawJson.company, 100),
            serviceInterest: cleanOptionalString(rawJson.serviceInterest, 50)
          };
        } catch (parseErr) {
          console.warn('[Assistant Lead Parse Error]', parseErr);
        }
      }

      // Merge Gemini-extracted fields with direct regex extraction from the current message
      const mergedEmail = parsedLead?.email || directContact.email;
      const mergedPhone = parsedLead?.phone || directContact.phone;
      const leadCaptured = Boolean(mergedEmail || mergedPhone);
      const leadData: AssistantLeadData | undefined = leadCaptured
        ? {
            fullName: parsedLead?.fullName,
            email: mergedEmail,
            phone: mergedPhone,
            company: parsedLead?.company,
            serviceInterest: parsedLead?.serviceInterest || 'saas_custom'
          }
        : undefined;

      const latencyMs = Date.now() - startTime;
      return {
        reply: rawReply,
        leadCaptured,
        leadData,
        modelUsed: modelName,
        latencyMs
      };
    } catch (err: any) {
      console.warn(`[Assistant Error] Model ${modelName} failed:`, err.message);
    }
  }

  const latencyMs = Date.now() - startTime;
  return {
    reply: locale === 'en'
      ? "I can connect you with an Averiq specialist right away via WhatsApp or our contact form."
      : "Puedo conectarte de inmediato con un especialista de Averiq por WhatsApp o a través de nuestro formulario.",
    ...buildFallbackLead(),
    modelUsed: 'fallback-safe',
    latencyMs
  };
}
