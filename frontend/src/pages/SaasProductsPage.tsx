import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Layers, ShieldCheck } from 'lucide-react';
import { AppLink } from '../router';
import { Solutions } from '../components/Solutions';
import { InteractiveSimulator } from '../components/InteractiveSimulator';
import { ContactSection } from '../components/ContactSection';

interface SaasProductsPageProps {
  selectedService: string;
  selectionNonce: number;
  onSelectService: (service: string) => void;
  onServiceChange: (service: string) => void;
}

export const SaasProductsPage: React.FC<SaasProductsPageProps> = ({
  selectedService,
  selectionNonce,
  onSelectService,
  onServiceChange
}) => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  return (
    <div className="pt-28 bg-[#060B14]">
      {/* Dedicated SaaS Division Header */}
      <section className="pt-8 pb-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <AppLink
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-sky-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {isEs
                  ? 'Volver a Consultoría en IA Privada (On-Premise)'
                  : 'Back to Private AI Consulting (On-Premise)'}
              </span>
            </AppLink>
          </div>

          <div className="rounded-3xl bg-[#0B1220] border border-slate-800 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                <Layers className="w-3.5 h-3.5" />
                <span>{isEs ? 'División Productos SaaS • Averiq' : 'SaaS Products Division • Averiq'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-heading leading-tight">
                {isEs
                  ? 'Soluciones SaaS listas para comercios y profesionales'
                  : 'Ready-to-use SaaS platforms for local businesses & professionals'}
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {isEs
                  ? 'Aplicaciones por suscripción mensual diseñadas para resolver ventas, caja, cuentas a pagar, turnos médicos y gestión de barberías sin implementaciones complejas.'
                  : 'Monthly subscription applications built to streamline sales, point of sale, accounts payable, clinic scheduling, and barbershop operations.'}
              </p>
            </div>

            <div className="shrink-0">
              <AppLink
                to="/#contacto"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/50 text-xs font-semibold text-slate-200 transition"
              >
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>{isEs ? '¿Busca IA Privada On-Premise?' : 'Looking for On-Premise Private AI?'}</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Full SaaS Solutions Catalog (preserving existing cards + Barbershops) */}
      <Solutions onSelectService={onSelectService} />

      {/* Interactive Simulator Playground */}
      <InteractiveSimulator />

      {/* SaaS Contact Section */}
      <ContactSection
        mode="saas"
        selectedService={selectedService}
        selectionNonce={selectionNonce}
        onServiceChange={onServiceChange}
      />
    </div>
  );
};
