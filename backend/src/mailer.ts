import { Resend } from 'resend';

// Match the contact.form.service_options labels in the frontend locale files.
const generalInquiryLabels = { es: 'Otra consulta general', en: 'General Inquiry' };
const serviceLabels = new Map([
  ['chatbot_support', { es: 'Chatbot de Atención 24/7', en: '24/7 Support Chatbot' }],
  ['chatbot_sales', { es: 'Chatbot de Ventas & Prospección', en: 'Sales & Prospecting Chatbot' }],
  ['pos', { es: 'POS para Pequeños Negocios', en: 'Small Business POS' }],
  ['accounts_payable', { es: 'Cuentas a Pagar a Proveedores', en: 'Accounts Payable & Suppliers' }],
  ['clinics', { es: 'Consultorios: Turnos & Obras Sociales', en: 'Clinics: Appointments & Insurance' }],
  ['barbershops', { es: 'Gestión de Barberías (Turnos & Peluqueros)', en: 'Barbershop Management & Scheduling' }],
  ['consulting', { es: 'Consultoría en IA Privada (On-Premise)', en: 'Private AI Consulting (On-Premise)' }],
  ['saas_custom', { es: 'Desarrollo SaaS a Medida', en: 'Custom Niche SaaS' }],
  ['other', generalInquiryLabels]
]);

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

const GENERIC_CHAT_NAMES = new Set([
  'prospecto web (asistente)',
  'usuario web (chat)'
]);

function isValidReplyEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) && !trimmed.toLowerCase().endsWith('@chat.lead');
}

export function canSendAutoReply(fromEmail: string, enabledFlag?: string): boolean {
  if (enabledFlag?.trim().toLowerCase() === 'false') {
    return false;
  }
  return !fromEmail.trim().toLowerCase().includes('resend.dev');
}

function getGreetingName(fullName: string): string | null {
  const trimmed = fullName.trim();
  if (!trimmed || GENERIC_CHAT_NAMES.has(trimmed.toLowerCase())) {
    return null;
  }
  return trimmed.split(/\s+/)[0] || trimmed;
}

export interface LeadEmailPayload {
  fullName: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  serviceInterest: string;
  message: string;
  locale: string;
  source?: string;
  metadata?: Record<string, unknown> | null;
}

export async function sendLeadNotification(payload: LeadEmailPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL || 'contacto.averiq@gmail.com';
  const fromEmail = process.env.EMAIL_FROM || 'Averiq Web <onboarding@resend.dev>';

  if (!apiKey) {
    console.warn('[Mailer] RESEND_API_KEY not configured. Email notification skipped.');
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const language = payload.locale.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
    const labels = serviceLabels.get(payload.serviceInterest.toLowerCase()) ?? generalInquiryLabels;
    const serviceLabel = labels[language];
    const hasRealEmail = isValidReplyEmail(payload.email);
    const sourceLabel = payload.source === 'chat_assistant' ? 'Asistente IA (Chat Web)' : 'Formulario de Contacto Web';
    const safeFullName = escapeHtml(payload.fullName);
    const safeEmail = escapeHtml(payload.email.trim());
    const safePhone = escapeHtml(payload.phone || 'No especificado');
    const safeCompany = escapeHtml(payload.company || 'No especificada');
    const rawRole = typeof payload.metadata?.role === 'string' ? payload.metadata.role.trim() : '';
    const rawIndustry = typeof payload.metadata?.industry === 'string' ? payload.metadata.industry.trim() : '';
    const roleRowHtml = rawRole
      ? `
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Cargo:</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 14px;">${escapeHtml(rawRole)}</td>
              </tr>`
      : '';
    const industryRowHtml = rawIndustry
      ? `
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Rubro:</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 14px;">${escapeHtml(rawIndustry)}</td>
              </tr>`
      : '';
    const safeLocale = escapeHtml(payload.locale);
    const safeMessage = escapeHtml(payload.message);
    const serviceLabelHtml = escapeHtml(serviceLabel);
    const safeSourceLabel = escapeHtml(sourceLabel);
    const safeSubject = sanitizeHeaderValue(`⚡ [Nuevo Lead Averiq] ${serviceLabel} — ${payload.fullName}`);

    const emailCellHtml = hasRealEmail
      ? `<a href="mailto:${safeEmail}" style="color: #38BDF8; text-decoration: none;">${safeEmail}</a>`
      : `<span style="color: #94A3B8;">No especificado (contacto por teléfono/WhatsApp)</span>`;

    const result = await resend.emails.send({
      from: fromEmail,
      to: [notifyEmail],
      ...(hasRealEmail ? { replyTo: sanitizeHeaderValue(payload.email) } : {}),
      subject: safeSubject,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #080C14; color: #F1F5F9; border-radius: 16px; border: 1px solid #1E293B; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #00D2FF 0%, #0062FF 100%); padding: 24px; text-align: center;">
            <h1 style="color: #FFFFFF; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">AVERIQ</h1>
            <p style="color: #E0F2FE; margin: 4px 0 0 0; font-size: 12px; font-weight: 600; text-transform: uppercase;">Nuevo Lead — ${safeSourceLabel}</p>
          </div>

          <div style="padding: 28px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; width: 140px;">Origen:</td>
                <td style="padding: 10px 0; color: #E2E8F0; font-size: 13px; font-weight: 600;">${safeSourceLabel}</td>
              </tr>
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; width: 140px;">Nombre:</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 14px; font-weight: 600;">${safeFullName}</td>
              </tr>
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Email:</td>
                <td style="padding: 10px 0; color: #38BDF8; font-size: 14px;">${emailCellHtml}</td>
              </tr>
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">WhatsApp / Tel:</td>
                <td style="padding: 10px 0; color: #10B981; font-size: 14px; font-weight: 600;">${safePhone}</td>
              </tr>
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Empresa:</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 14px;">${safeCompany}</td>
              </tr>${roleRowHtml}${industryRowHtml}
              <tr style="border-bottom: 1px solid #1E293B;">
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Solución de Interés:</td>
                <td style="padding: 10px 0; color: #00D2FF; font-size: 13px; font-weight: bold;">
                  <span style="background: rgba(0, 210, 255, 0.15); padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(0, 210, 255, 0.3);">${serviceLabelHtml}</span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px;">Idioma Web:</td>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; text-transform: uppercase;">${safeLocale}</td>
              </tr>
            </table>

            <div style="background: #0F172A; border: 1px solid #334155; border-radius: 12px; padding: 16px; margin-top: 10px;">
              <div style="color: #94A3B8; font-size: 12px; font-weight: 600; text-transform: uppercase; margin-bottom: 8px;">Mensaje / Consulta:</div>
              <div style="color: #E2E8F0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
            </div>
          </div>

          <div style="background: #05080E; padding: 16px; text-align: center; border-top: 1px solid #1E293B; font-size: 11px; color: #64748B;">
            Averiq — Inteligencia que funciona | Notificación automática de sistema
          </div>
        </div>
      `
    });

    if (result.error) {
      console.error('[Mailer Resend] Notification rejected:', result.error.name);
      return;
    }
    console.log('[Mailer Resend] Lead notification accepted.');
  } catch (error) {
    console.error('[Mailer Resend Error] Failed to send email via Resend:', error);
  }
}

export async function sendLeadAutoReply(payload: LeadEmailPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL || 'contacto.averiq@gmail.com';
  const fromEmail = process.env.EMAIL_FROM || 'Averiq Web <onboarding@resend.dev>';
  const whatsappNumber = (process.env.WHATSAPP_NUMBER || '5492643163414').replace(/\D/g, '') || '5492643163414';

  if (!apiKey) {
    console.warn('[Mailer AutoReply] RESEND_API_KEY not configured. Skipped.');
    return;
  }

  if (!canSendAutoReply(fromEmail, process.env.ENABLE_LEAD_AUTOREPLY)) {
    console.log('[Mailer AutoReply] Skipped until EMAIL_FROM uses a verified domain (or ENABLE_LEAD_AUTOREPLY is enabled).');
    return;
  }

  if (!isValidReplyEmail(payload.email)) {
    console.log('[Mailer AutoReply] Skipped: lead does not have a real email address.');
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const language = payload.locale.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
    const isEn = language === 'en';
    const labels = serviceLabels.get(payload.serviceInterest.toLowerCase()) ?? generalInquiryLabels;
    const serviceLabel = labels[language];
    const serviceLabelHtml = escapeHtml(serviceLabel);
    const safeEmail = escapeHtml(payload.email.trim());
    const greetingName = getGreetingName(payload.fullName);
    const safeGreeting = greetingName
      ? (isEn ? `Hi ${escapeHtml(greetingName)},` : `Hola ${escapeHtml(greetingName)},`)
      : (isEn ? 'Hello,' : 'Hola,');

    const isFromWebForm = payload.source !== 'chat_assistant';
    const safeMessage = escapeHtml(payload.message);
    const whatsappText = encodeURIComponent(
      isEn
        ? 'Hello Averiq! I just submitted an inquiry on the website and wanted to follow up.'
        : '¡Hola Averiq! Acabo de enviar una consulta desde la web y quería hacer un seguimiento.'
    );
    const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

    const subject = sanitizeHeaderValue(
      isEn
        ? `We received your inquiry (${serviceLabel}) — Averiq`
        : `Recibimos tu consulta (${serviceLabel}) — Averiq`
    );

    const summaryMessageBlock = isFromWebForm
      ? `
            <div style="background: #0F172A; border: 1px solid #334155; border-radius: 12px; padding: 16px; margin-top: 16px;">
              <div style="color: #94A3B8; font-size: 11px; font-weight: 600; text-transform: uppercase; margin-bottom: 8px;">
                ${isEn ? 'Your message summary:' : 'Resumen de tu consulta:'}
              </div>
              <div style="color: #E2E8F0; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
            </div>
        `
      : '';

    const result = await resend.emails.send({
      from: fromEmail,
      to: [sanitizeHeaderValue(payload.email)],
      replyTo: sanitizeHeaderValue(notifyEmail),
      subject,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #080C14; color: #F1F5F9; border-radius: 16px; border: 1px solid #1E293B; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #00D2FF 0%, #0062FF 100%); padding: 24px; text-align: center;">
            <h1 style="color: #FFFFFF; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">AVERIQ</h1>
            <p style="color: #E0F2FE; margin: 4px 0 0 0; font-size: 12px; font-weight: 600; text-transform: uppercase;">
              ${isEn ? 'Intelligence that works' : 'Inteligencia que funciona'}
            </p>
          </div>

          <div style="padding: 28px; line-height: 1.65; font-size: 14px; color: #E2E8F0;">
            <p style="margin: 0 0 14px 0; font-size: 16px; font-weight: 700; color: #FFFFFF;">${safeGreeting}</p>

            <p style="margin: 0 0 14px 0;">
              ${isEn
                ? `Thank you for reaching out to <strong style="color: #FFFFFF;">Averiq</strong>. We have received your inquiry regarding <strong style="color: #00D2FF;">${serviceLabelHtml}</strong>.`
                : `¡Gracias por escribirnos a <strong style="color: #FFFFFF;">Averiq</strong>! Confirmamos que hemos tomado tu consulta sobre <strong style="color: #00D2FF;">${serviceLabelHtml}</strong>.`}
            </p>

            <p style="margin: 0 0 18px 0;">
              ${isEn
                ? `Our team is already reviewing your request and will contact you at <strong style="color: #38BDF8;">${safeEmail}</strong> within the next <strong style="color: #FFFFFF;">24 hours</strong> to schedule a virtual meeting and discuss your needs in detail.`
                : `Nuestro equipo ya está revisando tu pedido y nos comunicaremos con vos a este correo (<strong style="color: #38BDF8;">${safeEmail}</strong>) dentro de las próximas <strong style="color: #FFFFFF;">24 horas</strong> para coordinar una entrevista virtual y conversar en detalle sobre lo que necesitás.`}
            </p>

            <div style="background: #0F172A; border: 1px solid #1E293B; border-radius: 12px; padding: 14px 16px;">
              <div style="color: #94A3B8; font-size: 11px; font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">
                ${isEn ? 'Selected solution' : 'Solución de interés'}
              </div>
              <div style="color: #00D2FF; font-size: 14px; font-weight: 700;">${serviceLabelHtml}</div>
            </div>

            ${summaryMessageBlock}

            <p style="margin: 20px 0 16px 0; font-size: 13px; color: #94A3B8;">
              ${isEn
                ? 'If you would like to share additional details or reach us sooner, simply reply to this email or write to us on WhatsApp:'
                : 'Si querés adelantarnos algún detalle o escribirnos antes, podés responder directamente a este correo o contactarnos por WhatsApp:'}
            </p>

            <div style="text-align: center; margin: 20px 0 8px 0;">
              <a href="${whatsappHref}" style="display: inline-block; background: #10B981; color: #052E16; font-weight: 700; font-size: 13px; text-decoration: none; padding: 11px 22px; border-radius: 10px;">
                ${isEn ? 'Chat on WhatsApp' : 'Escribir por WhatsApp'}
              </a>
            </div>
          </div>

          <div style="background: #05080E; padding: 16px; text-align: center; border-top: 1px solid #1E293B; font-size: 11px; color: #64748B;">
            Averiq — ${isEn ? 'Intelligence that works' : 'Inteligencia que funciona'} | <a href="https://www.averiqsj.com" style="color: #38BDF8; text-decoration: none;">www.averiqsj.com</a>
          </div>
        </div>
      `
    });

    if (result.error) {
      console.error('[Mailer AutoReply] Rejected by Resend:', result.error.name);
      return;
    }
    console.log('[Mailer AutoReply] Confirmation email sent to lead.');
  } catch (error) {
    console.error('[Mailer AutoReply Error] Failed to send confirmation email:', error);
  }
}

export async function dispatchLeadEmails(payload: LeadEmailPayload): Promise<void> {
  await Promise.allSettled([
    sendLeadNotification(payload),
    sendLeadAutoReply(payload)
  ]);
}
