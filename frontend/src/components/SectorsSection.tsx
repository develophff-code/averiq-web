import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mountain, HeartPulse, Scale, Wheat } from 'lucide-react';

export const SectorsSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const sectors = [
    {
      icon: Mountain,
      title: isEs
        ? 'Minería y Proveedores Mineros'
        : 'Mining & Mining Suppliers',
      description: isEs
        ? 'Lectura y cruce ágil de pliegos licitatorios, contratos bajo NDA, normativas ambientales y manuales técnicos. Operación confiable incluso en entornos remotos con conectividad limitada.'
        : 'Fast parsing and cross-checking of tender documents, NDA-protected contracts, environmental regulations, and technical manuals—operating reliably even in remote sites with limited connectivity.'
    },
    {
      icon: HeartPulse,
      title: isEs
        ? 'Salud (Clínicas, Sanatorios y Laboratorios)'
        : 'Healthcare (Clinics, Hospitals & Laboratories)',
      description: isEs
        ? 'Asistencia sobre protocolos internos, auditoría documental de facturación a obras sociales y gestión administrativa bajo estricto resguardo de la Ley de Protección de Datos Personales.'
        : 'Internal protocol assistance, document auditing for health insurance billing, and administrative workflows under strict compliance with Personal Data Protection regulations.'
    },
    {
      icon: Scale,
      title: isEs
        ? 'Estudios Jurídicos, Contables y Escribanías'
        : 'Law, Accounting & Notary Firms',
      description: isEs
        ? 'Búsqueda inteligente con citas exactas a la fuente sobre archivos históricos, expedientes, contratos y resoluciones fiscales, ahorrando horas profesionales de alto costo.'
        : 'Intelligent search with exact source citations across historical archives, case files, contracts, and tax rulings—saving high-value professional hours.'
    },
    {
      icon: Wheat,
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
      className="py-24 bg-[#080E1A] border-t border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
            {isEs ? 'Sectores y casos de uso' : 'Industries & Use Cases'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading leading-tight">
            {isEs
              ? 'Soluciones diseñadas para industrias donde la confidencialidad no es negociable'
              : 'Solutions engineered for industries where confidentiality is non-negotiable'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectors.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0D1526] border border-slate-800 hover:border-sky-500/40 p-7 sm:p-8 transition-colors duration-200 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-sky-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-white font-heading leading-snug">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {sector.description}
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
