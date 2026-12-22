import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldAlert, DollarSign, Compass } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const problems = [
    {
      icon: ShieldAlert,
      title: isEs
        ? 'Riesgo de fuga de datos (Shadow AI)'
        : 'Data leakage risk (Shadow AI)',
      description: isEs
        ? 'Muchos equipos ya pegan contratos, balances o datos de clientes en chats públicos para ganar tiempo, exponiendo secretos comerciales y vulnerando acuerdos de confidencialidad o la Ley 25.326.'
        : 'Many teams already paste contracts, financial statements, or client records into public chats to save time—exposing trade secrets and breaching NDAs or data protection regulations.'
    },
    {
      icon: DollarSign,
      title: isEs
        ? 'Costos impredecibles en dólares'
        : 'Unpredictable USD cloud costs',
      description: isEs
        ? 'Las licencias por usuario y el consumo por volumen en la nube escalan mes a mes sin techo y atan la operación diaria a proveedores externos.'
        : 'Per-seat subscriptions and usage-based cloud billing scale endlessly month over month and lock daily operations into external vendors.'
    },
    {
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
      className="py-24 bg-[#080E1A] border-t border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
            {isEs ? 'El problema' : 'The problem'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading leading-tight">
            {isEs
              ? 'El costo oculto de adoptar IA sin privacidad ni estrategia'
              : 'The hidden cost of adopting AI without privacy or strategy'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0D1526] border border-slate-800 hover:border-slate-700 p-7 transition-colors duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-sky-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-heading leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
