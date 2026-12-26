import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, ArrowRight, Layers, ArrowUpRight } from 'lucide-react';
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
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#060B14]/75 border-b border-white/[0.06] transition-all duration-300 ${
        isScrolled
          ? 'shadow-[0_10px_40px_-15px_rgba(0,0,0,0.75)] py-2.5'
          : 'py-3.5'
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
              className="h-9 md:h-11 w-auto object-contain mix-blend-screen filter drop-shadow-[0_0_12px_rgba(6,182,212,0.22)] group-hover:drop-shadow-[0_0_18px_rgba(6,182,212,0.45)] transition-all duration-200"
            />
            <span className="sr-only">AVERIQ</span>
          </AppLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Navegación principal">
            <button
              type="button"
              onClick={() => handleNavClick('/#problema')}
              className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEs ? 'IA Privada' : 'Private AI'}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#metodologia')}
              className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEs ? 'Metodología' : 'Methodology'}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#sectores')}
              className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEs ? 'Sectores' : 'Industries'}
            </button>

            {/* Visual separation for Secondary SaaS Division */}
            <span className="h-4 w-px bg-white/10 shrink-0" aria-hidden="true" />

            <AppLink
              to="/productos-saas"
              className={`group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all duration-200 whitespace-nowrap ${
                isSaasPage
                  ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200 shadow-[0_0_20px_-6px_rgba(6,182,212,0.65)]'
                  : 'bg-cyan-500/[0.08] border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/[0.16] hover:border-cyan-400/55 hover:text-white shadow-[0_0_16px_-8px_rgba(6,182,212,0.45)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{isEs ? 'Soluciones SaaS' : 'SaaS Solutions'}</span>
              <ArrowUpRight className="w-3 h-3 text-cyan-300/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </AppLink>
          </nav>

          {/* Right Actions: Language Switcher + Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/60 border border-white/10 text-[11px] font-mono font-semibold text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors cursor-pointer whitespace-nowrap"
              title={isEs ? 'Cambiar a Inglés' : 'Switch to Spanish'}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className={isEs ? 'text-cyan-300 font-bold' : 'opacity-60'}>ES</span>
              <span className="opacity-35 text-[10px]">/</span>
              <span className={!isEs ? 'text-cyan-300 font-bold' : 'opacity-60'}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/#contacto')}
              className="btn-shimmer px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>{isEs ? 'Solicitar Diagnóstico' : 'Request Diagnosis'}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-xs font-mono font-bold text-cyan-300"
            >
              <span>{isEs ? 'ES' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden px-4 pt-3 pb-6 bg-[#060B14]/95 border-b border-white/10 backdrop-blur-2xl"
          >
            <div className="space-y-3">
              <div className="flex flex-col space-y-1.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('/#problema')}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {isEs ? 'IA Privada' : 'Private AI'}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('/#metodologia')}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {isEs ? 'Metodología' : 'Methodology'}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('/#sectores')}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {isEs ? 'Sectores' : 'Industries'}
                </button>

                <div className="my-2 border-t border-white/10 pt-3">
                  <AppLink
                    to="/productos-saas"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/35 text-xs font-semibold text-cyan-200"
                  >
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{isEs ? 'Soluciones SaaS' : 'SaaS Solutions'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleNavClick('/#contacto')}
                  className="btn-shimmer w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 font-bold text-sm text-slate-950 shadow-lg shadow-cyan-500/25"
                >
                  <span>{isEs ? 'Solicitar Diagnóstico' : 'Request Diagnosis'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
