import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ShieldCheck,
  Server,
  BarChart3,
  MapPin,
  Lock,
  FileSearch,
  Database,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const trustItems = [
    {
      icon: Server,
      label: isEs
        ? 'Soberanía total de datos (On-Premise)'
        : 'Full data sovereignty (On-Premise)'
    },
    {
      icon: BarChart3,
      label: isEs
        ? 'Enfoque de Análisis de Sistemas y ROI medible'
        : 'Systems Analysis approach & measurable ROI'
    },
    {
      icon: MapPin,
      label: isEs
        ? 'Acompañamiento presencial en San Juan y región'
        : 'On-site advisory in San Juan & Cuyo region'
    }
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#060B14]">
      {/* Subtle Executive Background */}
      <div className="absolute inset-0 grid-bg-subtle opacity-45 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[420px] bg-sky-500/[0.07] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-blue-700/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Executive B2B Value Proposition */}
          <div className="lg:col-span-7 space-y-7 text-left">

            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-sky-300 tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>
                {isEs
                  ? 'Consultoría en IA Privada (On-Premise) • San Juan, Argentina'
                  : 'Private AI Consulting (On-Premise) • San Juan, Argentina'}
              </span>
            </div>

            {/* Main H1 */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12] font-heading">
              {isEs
                ? 'Inteligencia Artificial en los servidores de su empresa. Cero fuga de datos.'
                : 'Artificial Intelligence on your company servers. Zero data leakage.'}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {isEs
                ? 'Diseñamos e implementamos soluciones con modelos de lenguaje 100% locales para analizar contratos, pliegos, normativas y documentación crítica. Sin exponer información confidencial a terceros y con costos previsibles.'
                : 'We design and deploy 100% local large language model solutions to analyze contracts, tender documents, regulations, and mission-critical files—without exposing confidential data to third parties and with predictable costs.'}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="px-7 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm shadow-lg shadow-sky-500/20 hover:shadow-sky-400/30 transition-all duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <span>
                  {isEs
                    ? 'Solicitar Diagnóstico de IA Privada'
                    : 'Request Private AI Diagnosis'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('metodologia')}
                className="px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isEs ? 'Conocer la metodología' : 'Explore the methodology'}</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* 3 Trust Items Row */}
            <div className="pt-6 border-t border-slate-800/90 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {trustItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-300 leading-snug"
                  >
                    <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sky-400 shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Minimalist On-Premise Security & Server Architecture Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B1220]/95 border border-slate-800 shadow-2xl shadow-black/50 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold">
                    {isEs ? 'Arquitectura On-Premise' : 'On-Premise Architecture'}
                  </p>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    {isEs ? 'Perímetro 100% bajo control de su empresa' : 'Perimeter 100% under company control'}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
                  <Lock className="w-3 h-3" />
                  <span>{isEs ? 'Red Interna' : 'Local LAN'}</span>
                </span>
              </div>

              <div className="space-y-3">
                {/* Layer 1 */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <FileSearch className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white">
                      {isEs ? 'Repositorio Documental Privado' : 'Private Document Repository'}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                      {isEs
                        ? 'Contratos, pliegos, expedientes, balances y protocolos indexados con permisos por rol.'
                        : 'Contracts, tenders, case files, financial statements & protocols indexed with role-based access.'}
                    </p>
                  </div>
                </div>

                {/* Layer 2 */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-sky-500/30 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 shrink-0">
                    <Server className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>{isEs ? 'Servidor Local + Modelos Open-Weights' : 'Local Server + Open-Weights Models'}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                      {isEs
                        ? 'Procesamiento íntegramente en infraestructura propia. Sin envío de datos a APIs públicas.'
                        : 'Inference runs strictly on dedicated hardware. Zero data sent to public cloud APIs.'}
                    </p>
                  </div>
                </div>

                {/* Layer 3 */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 shrink-0">
                    <Database className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white">
                      {isEs ? 'Trazabilidad y Citas Exactas' : 'Auditability & Exact Citations'}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                      {isEs
                        ? 'Cada respuesta referencia el documento original y respeta confidencialidad y Ley 25.326.'
                        : 'Every answer cites the exact source document while complying with NDA & data protection laws.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom guarantees */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-3 text-[11px]">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{isEs ? 'Sin licencias por usuario' : 'No per-seat fees'}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{isEs ? 'Operación offline / remota' : 'Offline-ready operation'}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
