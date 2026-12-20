import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, ShieldCheck, FileText } from 'lucide-react';

export type LegalDocumentType = 'privacy' | 'terms';

interface LegalModalProps {
  documentType: LegalDocumentType | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ documentType, onClose }) => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  useEffect(() => {
    if (!documentType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentType, onClose]);

  if (!documentType) return null;

  const isPrivacy = documentType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] rounded-3xl glass-panel-glow border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
              {isPrivacy ? <ShieldCheck className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div>
              <h3 id="legal-modal-title" className="text-base sm:text-lg font-bold text-white font-heading">
                {isPrivacy
                  ? (isEs ? 'Política de Privacidad' : 'Privacy Policy')
                  : (isEs ? 'Términos de Servicio' : 'Terms of Service')}
              </h3>
              <p className="text-[11px] text-slate-400">
                Averiq — www.averiqsj.com
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label={isEs ? 'Cerrar' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {isPrivacy ? (
            isEs ? (
              <>
                <p>
                  En <strong className="text-white">Averiq</strong> valoramos tu privacidad y protegemos los datos personales que nos confiás al utilizar nuestro sitio web (<span className="text-cyan-400">www.averiqsj.com</span>), formulario de contacto y asistente virtual.
                </p>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">1. Datos que recopilamos</h4>
                  <p className="text-slate-400">
                    Recopilamos únicamente la información que nos proporcionás voluntariamente: nombre, correo electrónico, teléfono/WhatsApp, empresa, solución de interés y el contenido de tu consulta o conversación en el asistente.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">2. Finalidad del tratamiento</h4>
                  <p className="text-slate-400">
                    Utilizamos tus datos exclusivamente para responder tus consultas, enviarte la confirmación de recepción, coordinar entrevistas o demostraciones y elaborar propuestas técnicas/comerciales sobre nuestros servicios. No vendemos ni cedemos tus datos a terceros con fines publicitarios.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">3. Proveedores de infraestructura</h4>
                  <p className="text-slate-400">
                    Para operar el sitio empleamos proveedores cloud confiables (Vercel, Neon PostgreSQL, Resend para correos transaccionales y Google Gemini para el asistente conversacional), bajo medidas técnicas de seguridad y cifrado en tránsito.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">4. Tus derechos</h4>
                  <p className="text-slate-400">
                    En cumplimiento con la Ley N.º 25.326 de Protección de Datos Personales (Argentina), podés solicitar en cualquier momento el acceso, rectificación o eliminación de tus datos escribiendo a{' '}
                    <a href="mailto:contacto.averiq@gmail.com" className="text-cyan-400 hover:underline">
                      contacto.averiq@gmail.com
                    </a>.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  At <strong className="text-white">Averiq</strong>, we respect your privacy and safeguard the personal information you share when using our website (<span className="text-cyan-400">www.averiqsj.com</span>), contact form, and virtual assistant.
                </p>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">1. Information We Collect</h4>
                  <p className="text-slate-400">
                    We only collect details you voluntarily submit: your name, email address, phone/WhatsApp number, company name, selected solution of interest, and the content of your inquiry or chat conversation.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">2. How We Use Your Data</h4>
                  <p className="text-slate-400">
                    We use your information exclusively to respond to your inquiries, send confirmation emails, schedule discovery calls or demos, and prepare tailored technical proposals. We never sell or rent your data to third parties.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">3. Infrastructure Providers</h4>
                  <p className="text-slate-400">
                    To operate this website we rely on trusted cloud providers (Vercel, Neon PostgreSQL, Resend for transactional emails, and Google Gemini for AI chat responses) with encrypted transport and strict access controls.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-white font-semibold">4. Your Rights</h4>
                  <p className="text-slate-400">
                    You may request access to, correction of, or deletion of your personal data at any time by contacting{' '}
                    <a href="mailto:contacto.averiq@gmail.com" className="text-cyan-400 hover:underline">
                      contacto.averiq@gmail.com
                    </a>.
                  </p>
                </div>
              </>
            )
          ) : isEs ? (
            <>
              <p>
                Al acceder y utilizar <span className="text-cyan-400">www.averiqsj.com</span> aceptás los presentes Términos de Servicio de <strong className="text-white">Averiq</strong>.
              </p>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">1. Alcance del sitio y simuladores</h4>
                <p className="text-slate-400">
                  Este sitio tiene carácter informativo y demostrativo. Los simuladores interactivos (POS, turnos médicos, lectura OCR y asistente técnico) utilizan datos de ejemplo y respuestas generadas por IA con fines ilustrativos, sin constituir asesoramiento médico, fiscal ni contractual vinculante.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">2. Uso responsable</h4>
                <p className="text-slate-400">
                  El usuario se compromete a utilizar los formularios y chats de buena fe, evitando envíos automatizados masivos, contenido malicioso o intentos de vulnerar los límites de uso del servicio.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">3. Propiedad intelectual</h4>
                <p className="text-slate-400">
                  Las marcas, diseños, textos, interfaces y software exhibidos en este sitio pertenecen a Averiq y no pueden ser reproducidos comercialmente sin autorización previa.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">4. Contratación de soluciones SaaS y consultoría</h4>
                <p className="text-slate-400">
                  El alcance, plazos, niveles de servicio (SLA) y tarifas de cualquier plataforma SaaS o desarrollo a medida se acuerdan mediante propuesta comercial o contrato específico entre las partes.
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                By accessing and using <span className="text-cyan-400">www.averiqsj.com</span>, you agree to these Terms of Service of <strong className="text-white">Averiq</strong>.
              </p>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">1. Scope of Website & Interactive Simulators</h4>
                <p className="text-slate-400">
                  This website is provided for informational and demonstration purposes. Interactive simulators (POS, clinic scheduling, OCR parsing, and AI chat) use sample data and AI-generated outputs for illustration only and do not constitute binding medical, tax, or contractual advice.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">2. Acceptable Use</h4>
                <p className="text-slate-400">
                  You agree to use our forms and chat tools in good faith, refraining from automated abuse, malicious payloads, or attempts to bypass service rate limits.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">3. Intellectual Property</h4>
                <p className="text-slate-400">
                  All trademarks, designs, copy, interfaces, and software presented on this site belong to Averiq and may not be commercially reproduced without prior authorization.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-white font-semibold">4. SaaS & Consulting Engagements</h4>
                <p className="text-slate-400">
                  Specific deliverables, timelines, SLAs, and pricing for custom SaaS or AI consulting services are governed by separate written proposals or service agreements.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-slate-900/90 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs transition"
          >
            {isEs ? 'Entendido' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
};
