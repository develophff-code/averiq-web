import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mountain, HeartPulse, Scale, Wheat } from 'lucide-react';
import { SpotlightCard } from './ui/SpotlightCard';
import { MotionReveal } from './ui/MotionReveal';

export const SectorsSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const sectors = [
    {
      icon: Mountain,
      tag: isEs ? 'MINERÍA // NDA & OFFLINE' : 'MINING // NDA & OFFLINE',
      title: isEs
        ? 'Minería y Proveedores Mineros'
        : 'Mining & Mining Suppliers',
      description: isEs
        ? 'Lectura y cruce ágil de pliegos licitatorios, contratos bajo NDA, normativas ambientales y manuales técnicos. Operación confiable incluso en entornos remotos con conectividad limitada.'
        : 'Fast parsing and cross-checking of tender documents, NDA-protected contracts, environmental regulations, and technical manuals—operating reliably even in remote sites with limited connectivity.'
    },
    {
      icon: HeartPulse,
      tag: isEs ? 'SALUD // LEY 25.326' : 'HEALTHCARE // COMPLIANCE',
      title: isEs
        ? 'Salud (Clínicas, Sanatorios y Laboratorios)'
        : 'Healthcare (Clinics, Hospitals & Laboratories)',
      description: isEs
        ? 'Asistencia sobre protocolos internos, auditoría documental de facturación a obras sociales y gestión administrativa bajo estricto resguardo de la Ley de Protección de Datos Personales.'
        : 'Internal protocol assistance, document auditing for health insurance billing, and administrative workflows under strict compliance with Personal Data Protection regulations.'
    },
    {
      icon: Scale,
      tag: isEs ? 'LEGAL & CONTABLE // CITAS EXACTAS' : 'LEGAL & TAX // CITATIONS',
      title: isEs
        ? 'Estudios Jurídicos, Contables y Escribanías'
        : 'Law, Accounting & Notary Firms',
      description: isEs
        ? 'Búsqueda inteligente con citas exactas a la fuente sobre archivos históricos, expedientes, contratos y resoluciones fiscales, ahorrando horas profesionales de alto costo.'
        : 'Intelligent search with exact source citations across historical archives, case files, contracts, and tax rulings—saving high-value professional hours.'
    },
    {
      icon: Wheat,
      tag: isEs ? 'AGROINDUSTRIA // EXPORTACIÓN' : 'AGRIBUSINESS // EXPORT',
      title: isEs
        ? 'Agroindustria y Empresas Exportadoras'
        : 'Agribusiness & Exporting Companies',
      description: isEs
        ? 'Control documental de exportaciones, normativas vigentes, trazabilidad operativa y análisis de condiciones con proveedores y clientes.'
        : 'Export documentation control, regulatory tracking, operational traceability, and contract analysis across suppliers and international buyers.'
    }
  ];

  return (
    <section
      id="sectores"
      className="py-24 bg-[#070D19] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            {isEs ? '03 // Sectores y casos de uso' : '03 // Industries & Use Cases'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
            {isEs
              ? 'Soluciones diseñadas para industrias donde la confidencialidad no es negociable'
              : 'Solutions engineered for industries where confidentiality is non-negotiable'}
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectors.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <SpotlightCard
                key={sector.tag}
                delay={idx * 0.08}
                className="p-7 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-950/75 border border-white/10 group-hover:border-cyan-400/40 flex items-center justify-center text-cyan-400 shrink-0 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2.5 min-w-0">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-emerald-400/90 font-semibold">
                      {sector.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white font-heading leading-snug">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
