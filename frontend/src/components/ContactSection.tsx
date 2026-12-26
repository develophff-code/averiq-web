import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import confetti from 'canvas-confetti';
import {
  Send,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Clock
} from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { SITE_CONTACT, buildWhatsAppUrl } from '../config/site';
import { SpotlightCard } from './ui/SpotlightCard';
import { MotionReveal } from './ui/MotionReveal';

interface ContactSectionProps {
  mode?: 'consulting' | 'saas';
  selectedService?: string;
  selectionNonce?: number;
  onServiceChange?: (service: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  mode = 'consulting',
  selectedService = 'chatbot_sales',
  selectionNonce = 0,
  onServiceChange
}) => {
  const { t, i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');
  const isConsulting = mode === 'consulting';

  const industryOptions = [
    {
      id: 'mining',
      es: 'Minería y Proveedores Mineros',
      en: 'Mining & Mining Suppliers'
    },
    {
      id: 'health',
      es: 'Salud (Clínicas, Sanatorios y Laboratorios)',
      en: 'Healthcare (Clinics, Hospitals & Labs)'
    },
    {
      id: 'legal_accounting',
      es: 'Estudios Jurídicos, Contables y Escribanías',
      en: 'Law, Accounting & Notary Firms'
    },
    {
      id: 'agribusiness',
      es: 'Agroindustria y Empresas Exportadoras',
      en: 'Agribusiness & Export Companies'
    },
    {
      id: 'other',
      es: 'Industria / Servicios Corporativos / Otro',
      en: 'Industry / Corporate Services / Other'
    }
  ];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    industry: 'mining',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedAtNonce, setSubmittedAtNonce] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const isSubmitted = submittedAtNonce !== null && submittedAtNonce === selectionNonce;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (e.target.name === 'serviceInterest') {
      onServiceChange?.(e.target.value);
      return;
    }
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const selectedIndustry = industryOptions.find(opt => opt.id === formData.industry);
      const payload = isConsulting
        ? {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone || null,
            company: formData.company || null,
            serviceInterest: 'consulting',
            message: formData.message,
            locale: i18n.language,
            source: 'web_form',
            metadata: {
              role: formData.role.trim() || null,
              industry: selectedIndustry ? selectedIndustry.es : formData.industry,
              originPage: 'home_private_ai'
            }
          }
        : {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone || null,
            company: formData.company || null,
            serviceInterest: selectedService,
            message: formData.message,
            locale: i18n.language,
            source: 'web_form',
            metadata: {
              originPage: 'productos_saas'
            }
          };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            (isEs ? 'Error al procesar la solicitud en el servidor' : 'Server error processing inquiry')
        );
      }

      setSubmittedAtNonce(selectionNonce);

      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
      } catch {
        // ignore confetti errors
      }
    } catch (err: any) {
      console.error('[Contact Form Submit Error]', err);
      const isConnectionError =
        err.message?.includes('Failed to fetch') ||
        err.message?.includes('NetworkError') ||
        err.message?.includes('fetch');
      setErrorMessage(
        isConnectionError
          ? isEs
            ? 'No se pudo conectar con el servidor. Por favor, intentá de nuevo.'
            : 'Could not connect to the server. Please try again.'
          : err.message ||
              (isEs
                ? 'Hubo un error al enviar el formulario. Por favor intenta nuevamente.'
                : 'There was an error submitting the form. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = isConsulting
    ? formData.fullName.trim()
      ? isEs
        ? `Hola Averiq, soy ${formData.fullName.trim()}${formData.company.trim() ? ` de ${formData.company.trim()}` : ''}. Me gustaría coordinar una reunión inicial de 20 minutos para evaluar el Diagnóstico de IA Privada (On-Premise).`
        : `Hello Averiq, I'm ${formData.fullName.trim()}${formData.company.trim() ? ` from ${formData.company.trim()}` : ''}. I would like to schedule a 20-minute initial call to evaluate Private AI (On-Premise) Diagnosis.`
      : isEs
      ? 'Hola Averiq, me gustaría coordinar una reunión inicial de 20 minutos para evaluar el Diagnóstico de IA Privada (On-Premise) en nuestra empresa.'
      : 'Hello Averiq, I would like to schedule a 20-minute initial call to evaluate Private AI (On-Premise) Diagnosis for our company.'
    : formData.fullName.trim()
    ? isEs
      ? `¡Hola Averiq! Mi nombre es ${formData.fullName.trim()}. Me gustaría consultar sobre sus plataformas SaaS.`
      : `Hello Averiq! My name is ${formData.fullName.trim()}. I would like to inquire about your SaaS platforms.`
    : isEs
    ? '¡Hola Averiq! Me gustaría recibir información sobre sus soluciones SaaS para negocios.'
    : 'Hello Averiq! I would like to receive information about your SaaS solutions.';

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <section
      id="contacto"
      className="py-24 relative overflow-hidden bg-[#060B14] border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[260px] bg-cyan-500/[0.05] rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <MotionReveal className="text-center max-w-3xl mx-auto mb-14 space-y-3.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            {isConsulting
              ? isEs
                ? '05 // Contacto ejecutivo • Diagnóstico Etapa 1'
                : '05 // Executive Contact • Stage 1 Diagnosis'
              : t('contact.badge')}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight font-heading leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
            {isConsulting
              ? isEs
                ? 'Evalúe el impacto de la IA privada en su empresa sin asumir riesgos'
                : 'Evaluate the impact of private AI in your company with zero risk'
              : t('contact.title')}
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            {isConsulting
              ? isEs
                ? 'Agende una conversación inicial de 20 minutos para analizar sus procesos y verificar si el Diagnóstico de IA Privada (Etapa 1) aplica a su operación.'
                : 'Schedule an initial 20-minute call to review your workflows and verify whether our Private AI Diagnosis (Stage 1) fits your operation.'
              : t('contact.subtitle')}
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Direct Channels & Executive Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-7 sm:p-8" spotlightColor="rgba(16, 185, 129, 0.12)">
              <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white font-heading">
                  {t('contact.direct_channels.title')}
                </h3>
                {isConsulting && (
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {isEs
                      ? 'Atención directa desde San Juan, Argentina. Reuniones virtuales o presenciales para empresas de Cuyo.'
                      : 'Direct advisory from San Juan, Argentina. Virtual or on-site meetings for companies in the Cuyo region.'}
                  </p>
                )}
              </div>

              <div className="space-y-3.5">
                {/* WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/35 hover:border-emerald-400 hover:bg-emerald-950/20 transition-all duration-200 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {t('contact.direct_channels.whatsapp_label')}
                    </div>
                    <div className="text-xs text-slate-400">
                      {isConsulting
                        ? isEs
                          ? 'Coordinar reunión inicial por WhatsApp'
                          : 'Schedule initial call via WhatsApp'
                        : t('contact.direct_channels.whatsapp_sub')}
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all duration-200 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-800/80 text-slate-300 group-hover:text-pink-400 flex items-center justify-center transition-colors shrink-0">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">
                      {t('contact.direct_channels.instagram_label')}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {t('contact.direct_channels.instagram_sub')}
                    </div>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href={SITE_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all duration-200 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-800/80 text-slate-300 group-hover:text-sky-400 flex items-center justify-center transition-colors shrink-0">
                    <FacebookIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">
                      {t('contact.direct_channels.facebook_label')}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {t('contact.direct_channels.facebook_sub')}
                    </div>
                  </div>
                </a>
              </div>

              {/* Confidentiality & SLA notes */}
              <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    {isEs
                      ? 'Respuesta garantizada en menos de 24 horas hábiles.'
                      : 'Guaranteed response within 24 business hours.'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {isEs
                      ? 'Tratamiento confidencial y acuerdo NDA disponible desde la primera reunión.'
                      : 'Confidential handling and NDA available from the first meeting.'}
                  </span>
                </div>
              </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-7 sm:p-9" delay={0.08}>
              {isSubmitted ? (
                <div className="text-center py-12 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-sky-500/15 border border-sky-400/50 text-sky-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white font-heading">
                      {t('contact.form.success_title')}
                    </h3>
                    <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                      {isConsulting
                        ? isEs
                          ? 'Gracias por contactar a Averiq. En menos de 24 horas hábiles nos comunicaremos a su correo para coordinar la reunión inicial de 20 minutos.'
                          : 'Thank you for reaching out to Averiq. Within 24 business hours we will contact your email to schedule the 20-minute initial call.'
                        : t('contact.form.success_desc')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedAtNonce(null);
                      if (!isConsulting) onServiceChange?.('chatbot_sales');
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        company: '',
                        role: '',
                        industry: 'mining',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white transition cursor-pointer"
                  >
                    {isEs ? 'Enviar otra consulta' : 'Send another inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {isConsulting ? (
                    <>
                      {/* Row 1: Nombre + Empresa */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Nombre' : 'Full Name'} <span className="text-sky-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder={isEs ? 'Ej: Martín Gómez' : 'e.g. Martin Gomez'}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Empresa' : 'Company'} <span className="text-sky-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="company"
                            required
                            value={formData.company}
                            onChange={handleChange}
                            placeholder={isEs ? 'Nombre de su empresa o institución' : 'Company or organization name'}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>
                      </div>

                      {/* Row 2: Cargo + Rubro */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Cargo' : 'Role / Title'}
                          </label>
                          <input
                            type="text"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            placeholder={isEs ? 'Ej: Gerente General, Socio, IT' : 'e.g. Managing Director, Partner, IT'}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Rubro' : 'Industry'} <span className="text-sky-400">*</span>
                          </label>
                          <select
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          >
                            {industryOptions.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {isEs ? opt.es : opt.en}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Row 3: Email + Teléfono */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Email corporativo' : 'Work Email'} <span className="text-sky-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="nombre@empresa.com"
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {isEs ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+54 9 264 ..."
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* SaaS Mode Form Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {t('contact.form.name')} <span className="text-sky-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder={t('contact.form.name_placeholder')}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {t('contact.form.email')} <span className="text-sky-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder={t('contact.form.email_placeholder')}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {t('contact.form.phone')}
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder={t('contact.form.phone_placeholder')}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300">
                            {t('contact.form.company')}
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder={t('contact.form.company_placeholder')}
                            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300">
                          {t('contact.form.service')} <span className="text-sky-400">*</span>
                        </label>
                        <select
                          id="service-select"
                          name="serviceInterest"
                          value={selectedService}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition"
                        >
                          <option value="chatbot_support">{t('contact.form.service_options.chatbot_support')}</option>
                          <option value="chatbot_sales">{t('contact.form.service_options.chatbot_sales')}</option>
                          <option value="pos">{t('contact.form.service_options.pos')}</option>
                          <option value="accounts_payable">{t('contact.form.service_options.accounts_payable')}</option>
                          <option value="clinics">{t('contact.form.service_options.clinics')}</option>
                          <option value="barbershops">{t('contact.form.service_options.barbershops')}</option>
                          <option value="consulting">{t('contact.form.service_options.consulting')}</option>
                          <option value="saas_custom">{t('contact.form.service_options.saas_custom')}</option>
                          <option value="other">{t('contact.form.service_options.other')}</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* Consulta / Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {isConsulting
                        ? isEs
                          ? 'Consulta'
                          : 'Inquiry'
                        : t('contact.form.message')}{' '}
                      <span className="text-sky-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={
                        isConsulting
                          ? isEs
                            ? 'Cuéntenos brevemente qué tipo de documentación o procesos desea optimizar con IA privada...'
                            : 'Briefly describe which documents or workflows you want to optimize with private AI...'
                          : t('contact.form.message_placeholder')
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-sky-400 transition resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shimmer w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-[#06B6D4] hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>{t('contact.form.submitting')}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {isConsulting
                            ? isEs
                              ? 'Solicitar reunión inicial'
                              : 'Request initial meeting'
                            : t('contact.form.submit')}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
};
