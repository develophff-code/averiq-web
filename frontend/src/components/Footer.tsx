import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, MessageSquare, ArrowUp } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { SITE_CONTACT, buildWhatsAppUrl } from '../config/site';
import { LegalModal, type LegalDocumentType } from './LegalModal';
import { AppLink } from '../router';
import averiqLogo from '../assets/averiq_logo_extendido.webp';

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');
  const [legalDoc, setLegalDoc] = useState<LegalDocumentType | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(isEs ? 'en' : 'es');
  };

  return (
    <footer className="bg-[#040811] border-t border-white/[0.06] pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">

          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <AppLink to="/">
                <img
                  src={averiqLogo}
                  alt="AVERIQ - Consultoría en IA Privada On-Premise"
                  className="h-11 md:h-12 w-auto object-contain mix-blend-screen filter drop-shadow-[0_0_12px_rgba(56,189,248,0.18)] -ml-1"
                />
              </AppLink>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed text-xs">
              {isEs
                ? 'Consultoría en Inteligencia Artificial Privada (On-Premise) y Análisis de Sistemas de Información. San Juan y región de Cuyo, Argentina.'
                : 'Private Artificial Intelligence (On-Premise) Consulting & Information Systems Analysis. San Juan and the Cuyo region, Argentina.'}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition"
                title="WhatsApp Averiq"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:border-pink-500/50 transition"
                title="Instagram Averiq"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-500/50 transition"
                title="Facebook Averiq"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Col */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
              {isEs ? 'Consultoría IA Privada' : 'Private AI Consulting'}
            </h4>
            <ul className="space-y-2">
              <li>
                <AppLink to="/#problema" className="hover:text-cyan-400 transition">
                  {isEs ? 'IA Privada (On-Premise)' : 'Private AI (On-Premise)'}
                </AppLink>
              </li>
              <li>
                <AppLink to="/#metodologia" className="hover:text-cyan-400 transition">
                  {isEs ? 'Metodología en 4 Etapas' : '4-Stage Methodology'}
                </AppLink>
              </li>
              <li>
                <AppLink to="/#sectores" className="hover:text-cyan-400 transition">
                  {isEs ? 'Sectores y Casos de Uso' : 'Industries & Use Cases'}
                </AppLink>
              </li>
              <li>
                <AppLink to="/#contacto" className="hover:text-cyan-400 transition">
                  {isEs ? 'Solicitar Diagnóstico' : 'Request Diagnosis'}
                </AppLink>
              </li>
              <li className="pt-2 border-t border-white/[0.06]">
                <AppLink to="/productos-saas" className="text-cyan-300 hover:text-cyan-200 transition font-medium">
                  {isEs ? 'División Productos SaaS →' : 'SaaS Products Division →'}
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Switcher Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
              {isEs ? 'Idioma / Language' : 'Language / Idioma'}
            </h4>
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:border-sky-500/50 hover:text-white transition cursor-pointer"
            >
              <Globe className="w-4 h-4 text-sky-400" />
              <span>{isEs ? 'Cambiar a English' : 'Switch to Español'}</span>
            </button>

            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{isEs ? 'Volver al inicio' : 'Back to top'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Averiq. {t('footer.rights')}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              {t('footer.privacy')}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              {t('footer.terms')}
            </button>
          </div>
        </div>

      </div>

      <LegalModal documentType={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
};
