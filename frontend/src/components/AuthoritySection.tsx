import React from 'react';
import { useTranslation } from 'react-i18next';
import { Cpu, ShieldCheck, Layers } from 'lucide-react';

export const AuthoritySection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const pillars = [
    {
      icon: Layers,
      label: isEs ? 'Análisis de Sistemas de Información' : 'Information Systems Analysis'
    },
    {
      icon: ShieldCheck,
      label: isEs ? 'Arquitectura privada a medida' : 'Tailored private architecture'
    },
    {
      icon: Cpu,
      label: isEs ? 'Hardware dimensionado con criterio financiero' : 'Financially right-sized hardware'
    }
  ];

  return (
    <section className="py-24 bg-[#060B14] border-t border-slate-800/80 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0D172A] to-[#09101D] border border-slate-800 p-8 sm:p-12 shadow-2xl space-y-6">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
            {isEs ? 'Enfoque Averiq' : 'The Averiq Approach'}
          </p>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading leading-tight">
            {isEs
              ? 'Análisis de Sistemas primero. Tecnología después.'
              : 'Systems Analysis first. Technology second.'}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {isEs
              ? 'En Averiq abordamos la Inteligencia Artificial desde el Análisis de Sistemas de Información: entendemos su operación, cuantificamos dónde se pierde tiempo o dinero y diseñamos una arquitectura privada a medida. No inmovilizamos su capital en equipamiento sobredimensionado: especificamos el hardware exacto junto a proveedores aliados para que su inversión tenga sentido financiero desde el primer día.'
              : 'At Averiq we approach Artificial Intelligence from Information Systems Analysis: we understand your operation, quantify where time or money is lost, and design a tailored private architecture. We never tie up your capital in oversized servers—we specify the exact hardware alongside trusted partners so your investment makes financial sense from day one.'}
          </p>

          <div className="pt-4 border-t border-slate-800/90 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 font-medium">
                  <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{pillar.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
