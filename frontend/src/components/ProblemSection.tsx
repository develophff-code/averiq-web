import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldAlert, DollarSign, Compass } from 'lucide-react';
import { SpotlightCard } from './ui/SpotlightCard';
import { MotionReveal } from './ui/MotionReveal';

export const ProblemSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const problems = [
    {
      code: '01 // SHADOW AI',
      icon: ShieldAlert,
      title: isEs
        ? 'Riesgo de fuga de datos (Shadow AI)'
        : 'Data leakage risk (Shadow AI)',
      description: isEs
        ? 'Muchos equipos ya pegan contratos, balances o datos de clientes en chats públicos para ganar tiempo, exponiendo secretos comerciales y vulnerando acuerdos de confidencialidad o la Ley 25.326.'
        : 'Many teams already paste contracts, financial statements, or client records into public chats to save time—exposing trade secrets and breaching NDAs or data protection regulations.'
    },
    {
      code: '02 // OPEX VARIABLE',
      icon: DollarSign,
      title: isEs
        ? 'Costos impredecibles en dólares'
        : 'Unpredictable USD cloud costs',
      description: isEs
        ? 'Las licencias por usuario y el consumo por volumen en la nube escalan mes a mes sin techo y atan la operación diaria a proveedores externos.'
        : 'Per-seat subscriptions and usage-based cloud billing scale endlessly month over month and lock daily operations into external vendors.'
    },
    {
      code: '03 // SIN ESTRATEGIA',
      icon: Compass,
      title: isEs
        ? 'Tecnología sin foco de negocio'
        : 'Technology without business focus',
      description: isEs
        ? 'Instalar herramientas de IA sin relevar antes los procesos, la calidad de los documentos y los permisos internos deriva en proyectos costosos que nadie termina usando.'
        : 'Deploying AI tools without first auditing workflows, document quality, and internal permissions leads to expensive projects nobody adopts.'
    }
  ];

  return (
    <section
      id="problema"
      className="py-24 bg-[#070D19] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[220px] bg-cyan-500/[0.04] rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            {isEs ? '01 // El problema' : '01 // The problem'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
            {isEs
              ? 'El costo oculto de adoptar IA sin privacidad ni estrategia'
              : 'The hidden cost of adopting AI without privacy or strategy'}
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SpotlightCard
                key={item.code}
                delay={idx * 0.08}
                className="p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/40 group-hover:text-cyan-300 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.07]">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-heading leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
