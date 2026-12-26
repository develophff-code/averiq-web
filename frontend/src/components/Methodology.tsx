import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './ui/SpotlightCard';
import { MotionReveal } from './ui/MotionReveal';

export const Methodology: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const steps = [
    {
      number: '01',
      featured: true,
      badge: isEs ? 'Bonificable al avanzar al Piloto' : 'Credited toward Pilot phase',
      title: isEs
        ? 'Diagnóstico y Hoja de Ruta (1 a 2 semanas)'
        : 'Diagnosis & Roadmap (1 to 2 weeks)',
      desc: isEs
        ? 'Relevamos procesos, riesgos de confidencialidad, permisos por rol y dimensionamiento de hardware local. Entregamos un informe ejecutivo independiente con el caso de uso de mayor ROI.'
        : 'We audit workflows, confidentiality risks, role-based permissions, and local hardware sizing. You receive an independent executive report identifying the highest-ROI use case.'
    },
    {
      number: '02',
      featured: false,
      badge: null,
      title: isEs
        ? 'Piloto Controlado (3 a 5 semanas)'
        : 'Controlled Pilot (3 to 5 weeks)',
      desc: isEs
        ? 'Implementamos un único caso de uso concreto con métricas claras de éxito para validar resultados reales antes de escalar la inversión.'
        : 'We implement a single focused use case with clear success metrics to validate measurable results before scaling your investment.'
    },
    {
      number: '03',
      featured: false,
      badge: null,
      title: isEs
        ? 'Despliegue en Producción'
        : 'Production Deployment',
      desc: isEs
        ? 'Instalación definitiva en su red local, control de accesos por área, integración con flujos existentes y capacitación al equipo.'
        : 'Permanent installation on your local network, department-level access control, integration with existing workflows, and team training.'
    },
    {
      number: '04',
      featured: false,
      badge: null,
      title: isEs
        ? 'Soporte y Evolución Continua'
        : 'Ongoing Support & Evolution',
      desc: isEs
        ? 'Abono mensual de mantenimiento, actualización periódica de modelos open-weights y curaduría documental para que el sistema mejore con su empresa.'
        : 'Monthly maintenance retainer, periodic open-weights model updates, and document curation so the system improves alongside your company.'
    }
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="metodologia"
      className="py-24 bg-[#060B14] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <MotionReveal className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            {isEs ? '02 // Metodología en 4 etapas' : '02 // 4-Stage Methodology'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
            {isEs
              ? 'De la incertidumbre a una IA privada funcionando, paso a paso'
              : 'From uncertainty to a working private AI, step by step'}
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            {isEs
              ? 'Antes de recomendar hardware o escribir código, auditamos su operación para asegurar retorno real.'
              : 'Before recommending hardware or writing code, we audit your operation to ensure real business return.'}
          </p>
        </MotionReveal>

        {/* 4-Stage Stepper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <SpotlightCard
              key={step.number}
              featured={step.featured}
              delay={idx * 0.08}
              spotlightColor={step.featured ? 'rgba(6, 182, 212, 0.2)' : 'rgba(6, 182, 212, 0.12)'}
              className="p-6"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`font-mono text-2xl font-extrabold ${
                        step.featured ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300 transition-colors'
                      }`}
                    >
                      {step.number}
                    </span>
                    {step.featured ? (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-semibold">
                        {isEs ? 'Punto de partida' : 'Starting point'}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        {isEs ? `ETAPA ${step.number}` : `STAGE ${step.number}`}
                      </span>
                    )}
                  </div>

                  {step.badge && (
                    <div className="mb-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/12 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span>{step.badge}</span>
                    </div>
                  )}

                  <h3 className="text-base font-bold text-white mb-3 leading-snug font-heading">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {step.featured && (
                  <div className="pt-5 mt-6 border-t border-cyan-500/20">
                    <button
                      type="button"
                      onClick={scrollToContact}
                      className="btn-shimmer w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition cursor-pointer"
                    >
                      <span>{isEs ? 'Consultar por Etapa 01' : 'Inquire about Stage 01'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
};
