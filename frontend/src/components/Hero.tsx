import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Server,
  BarChart3,
  MapPin,
  Lock,
  FileSearch,
  Database,
  CheckCircle2,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';
import { GridBackground } from './ui/GridBackground';
import { SpotlightCard } from './ui/SpotlightCard';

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

  const architectureNodes = [
    {
      step: '01',
      icon: FileSearch,
      accent: 'cyan' as const,
      tag: isEs ? 'INGESTA LOCAL' : 'LOCAL INGEST',
      title: isEs ? 'Repositorio Documental Privado' : 'Private Document Repository',
      desc: isEs
        ? 'Contratos, pliegos, expedientes, balances y protocolos indexados con permisos por rol.'
        : 'Contracts, tenders, case files, financial statements & protocols indexed with role-based access.'
    },
    {
      step: '02',
      icon: Server,
      accent: 'cyan-strong' as const,
      tag: isEs ? 'INFERENCIA ON-PREMISE' : 'ON-PREMISE INFERENCE',
      title: isEs ? 'Servidor Local + Modelos Open-Weights' : 'Local Server + Open-Weights Models',
      desc: isEs
        ? 'Procesamiento íntegramente en infraestructura propia. Sin envío de datos a APIs públicas.'
        : 'Inference runs strictly on dedicated hardware. Zero data sent to public cloud APIs.'
    },
    {
      step: '03',
      icon: Database,
      accent: 'emerald' as const,
      tag: isEs ? 'AUDITORÍA & LEY 25.326' : 'AUDIT & COMPLIANCE',
      title: isEs ? 'Trazabilidad y Citas Exactas' : 'Auditability & Exact Citations',
      desc: isEs
        ? 'Cada respuesta referencia el documento original y respeta confidencialidad y Ley 25.326.'
        : 'Every answer cites the exact source document while complying with NDA & data protection laws.'
    }
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#060B14]">
      <GridBackground variant="hero" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Executive B2B Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-left">

            {/* Top Illuminated Badge with Pulsing Cyan Dot */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/75 backdrop-blur-md border border-cyan-400/30 shadow-[0_0_24px_-6px_rgba(6,182,212,0.45)] text-xs font-medium text-cyan-200 tracking-wide"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs">
                {isEs
                  ? 'Consultoría en IA Privada (On-Premise) • San Juan, Argentina'
                  : 'Private AI Consulting (On-Premise) • San Juan, Argentina'}
              </span>
            </motion.div>

            {/* Main H1 with Gradient & Luminous Cyan Highlight */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.1] font-heading"
            >
              <span className="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
                {isEs
                  ? 'Inteligencia Artificial en los servidores de su empresa. '
                  : 'Artificial Intelligence on your company servers. '}
              </span>
              <span className="bg-gradient-to-r from-cyan-300 via-[#06B6D4] to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(6,182,212,0.3)]">
                {isEs ? 'Cero fuga de datos.' : 'Zero data leakage.'}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-300/95 max-w-2xl leading-relaxed font-normal"
            >
              {isEs
                ? 'Diseñamos e implementamos soluciones con modelos de lenguaje 100% locales para analizar contratos, pliegos, normativas y documentación crítica. Sin exponer información confidencial a terceros y con costos previsibles.'
                : 'We design and deploy 100% local large language model solutions to analyze contracts, tender documents, regulations, and mission-critical files—without exposing confidential data to third parties and with predictable costs.'}
            </motion.p>

            {/* Primary Shimmer CTA & Secondary Glass CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="btn-shimmer px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-[#06B6D4] hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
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
                className="px-6 py-4 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 backdrop-blur-md border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isEs ? 'Conocer la metodología' : 'Explore the methodology'}</span>
                <ChevronDown className="w-4 h-4 text-cyan-400/80" />
              </button>
            </motion.div>

            {/* 3 Trust Items Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {trustItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-300 leading-snug"
                  >
                    <div className="p-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-cyan-400 shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Interactive On-Premise Bento / Glass Spotlight Card */}
          <div className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(6, 182, 212, 0.16)"
              className="p-6 sm:p-7 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]"
              delay={0.14}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4 mb-5">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                    {isEs ? 'ARQUITECTURA ON-PREMISE' : 'ON-PREMISE ARCHITECTURE'}
                  </p>
                  <h2 className="text-sm font-bold text-white mt-1">
                    {isEs ? 'Perímetro 100% bajo control de su empresa' : 'Perimeter 100% under company control'}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-[11px] font-mono text-emerald-300 shrink-0">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10B981]" />
                  </span>
                  <Lock className="w-3 h-3 text-emerald-400" />
                  <span>{isEs ? 'Red Interna' : 'Local LAN'}</span>
                </span>
              </div>

              {/* Animated Closed-Circuit Data Flow Pipeline */}
              <div className="relative pl-6 space-y-3.5">
                {/* Vertical track connecting the 3 nodes */}
                <div
                  className="pointer-events-none absolute left-[9px] top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-cyan-500/25 via-cyan-400/30 to-emerald-500/35 overflow-hidden"
                  aria-hidden="true"
                >
                  {/* Animated glowing data pulse traveling top -> bottom */}
                  <motion.div
                    className="w-full h-16 rounded-full bg-gradient-to-b from-transparent via-[#06B6D4] to-[#10B981] shadow-[0_0_12px_rgba(6,182,212,0.9)]"
                    animate={{ y: ['-100%', '480%'] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  />
                </div>

                {architectureNodes.map((node) => {
                  const Icon = node.icon;
                  const isStrong = node.accent === 'cyan-strong';
                  const isEmerald = node.accent === 'emerald';

                  return (
                    <div key={node.step} className="relative">
                      {/* Node dot aligned on the vertical rail */}
                      <span
                        className={`pointer-events-none absolute -left-6 top-6 w-[20px] h-[20px] rounded-full flex items-center justify-center bg-[#060B14] border ${
                          isEmerald
                            ? 'border-emerald-400/60'
                            : isStrong
                            ? 'border-cyan-400/80 shadow-[0_0_12px_rgba(6,182,212,0.55)]'
                            : 'border-cyan-500/45'
                        }`}
                        aria-hidden="true"
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isEmerald ? 'bg-[#10B981]' : 'bg-[#06B6D4]'
                          }`}
                        />
                      </span>

                      {/* Interactive sub-block */}
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className={`p-3.5 rounded-xl backdrop-blur-md border transition-all duration-200 flex items-start gap-3 ${
                          isStrong
                            ? 'bg-cyan-950/25 border-cyan-400/35 hover:border-cyan-300/60 hover:bg-cyan-950/35 shadow-[0_0_24px_-12px_rgba(6,182,212,0.45)]'
                            : isEmerald
                            ? 'bg-slate-900/75 border-white/10 hover:border-emerald-400/45 hover:bg-emerald-950/20'
                            : 'bg-slate-900/75 border-white/10 hover:border-cyan-400/40 hover:bg-slate-900/90'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg border shrink-0 transition-colors ${
                            isEmerald
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : isStrong
                              ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300'
                              : 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider font-semibold ${
                                isEmerald ? 'text-emerald-400' : 'text-cyan-400/90'
                              }`}
                            >
                              {node.step} {'//'} {node.tag}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5">
                            {node.title}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            {node.desc}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Closed-Circuit Guarantee Footer */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] space-y-3">
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{isEs ? 'Sin licencias por usuario' : 'No per-seat fees'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{isEs ? 'Operación offline / remota' : 'Offline-ready operation'}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/25 text-[11px] font-mono text-emerald-300">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981] shadow-[0_0_8px_#10B981]" />
                    </span>
                    <span>
                      {isEs
                        ? 'Tráfico saliente: 0 KB (Air-gapped)'
                        : 'Outbound traffic: 0 KB (Air-gapped)'}
                    </span>
                  </span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>
      </div>
    </section>
  );
};
