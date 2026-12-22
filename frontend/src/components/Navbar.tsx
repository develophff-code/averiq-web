import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ArrowRight, Layers } from 'lucide-react';
import { AppLink } from '../router';
import { useRouter } from '../routerContext';
import averiqLogo from '../assets/averiq_logo_extendido.webp';

export const Navbar: React.FC = () => {
  const { i18n } = useTranslation();
  const { pathname, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isEs = i18n.language.startsWith('es');
  const isSaasPage = pathname === '/productos-saas';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = isEs ? 'en' : 'es';
    i18n.changeLanguage(nextLang);
  };

  const handleNavClick = (to: string) => {
    setMobileMenuOpen(false);
    navigate(to);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060B14]/95 backdrop-blur-xl border-b border-slate-800/90 shadow-2xl shadow-black/40 py-2.5'
          : 'bg-[#060B14]/75 backdrop-blur-md border-b border-slate-900/80 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Brand: AVERIQ */}
          <AppLink
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label="AVERIQ"
          >
            <img
              src={averiqLogo}
              alt="AVERIQ - Consultoría en IA Privada On-Premise"
              className="h-9 md:h-11 w-auto object-contain mix-blend-screen filter drop-shadow-[0_0_10px_rgba(56,189,248,0.2)] group-hover:drop-shadow-[0_0_16px_rgba(56,189,248,0.4)] transition-all duration-200"
            />
            <span className="sr-only">AVERIQ</span>
          </AppLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Navegación principal">
            <button
              type="button"
              onClick={() => handleNavClick('/#problema')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {isEs ? 'IA Privada' : 'Private AI'}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#metodologia')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {isEs ? 'Metodología' : 'Methodology'}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#sectores')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {isEs ? 'Sectores' : 'Industries'}
            </button>

            {/* Visual separation for Secondary SaaS Division */}
            <span className="h-4 w-px bg-slate-800" aria-hidden="true" />

            <AppLink
              to="/productos-saas"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                isSaasPage
                  ? 'bg-slate-800/90 border-sky-500/40 text-sky-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5 opacity-75" />
              <span>{isEs ? 'Soluciones SaaS' : 'SaaS Solutions'}</span>
            </AppLink>
          </nav>

          {/* Right Actions: Language Switcher + Primary CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-semibold text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
              title={isEs ? 'Cambiar a Inglés' : 'Switch to Spanish'}
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span className={isEs ? 'text-sky-400 font-bold' : 'opacity-60'}>ES</span>
              <span className="opacity-40 text-[10px]">/</span>
              <span className={!isEs ? 'text-sky-400 font-bold' : 'opacity-60'}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#contacto')}
              className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/15 hover:shadow-sky-400/25 transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isEs ? 'Solicitar Diagnóstico' : 'Request Diagnosis'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300"
            >
              <span>{isEs ? 'ES' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-[#060B14]/98 border-b border-slate-800 backdrop-blur-2xl space-y-3 animate-in fade-in duration-200">
          <div className="flex flex-col space-y-1.5 pt-2">
            <button
              type="button"
              onClick={() => handleNavClick('/#problema')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {isEs ? 'IA Privada' : 'Private AI'}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/#metodologia')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {isEs ? 'Metodología' : 'Methodology'}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('/#sectores')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              {isEs ? 'Sectores' : 'Industries'}
            </button>

            <div className="my-2 border-t border-slate-800/80 pt-2">
              <AppLink
                to="/productos-saas"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              >
                <Layers className="w-4 h-4 text-slate-500" />
                <span>{isEs ? 'Soluciones SaaS' : 'SaaS Solutions'}</span>
              </AppLink>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80">
            <button
              type="button"
              onClick={() => handleNavClick('/#contacto')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 font-bold text-sm text-slate-950"
            >
              <span>{isEs ? 'Solicitar Diagnóstico' : 'Request Diagnosis'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
