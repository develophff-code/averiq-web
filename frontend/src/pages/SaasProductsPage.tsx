import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Layers, ShieldCheck } from 'lucide-react';
import { AppLink } from '../router';
import { Solutions } from '../components/Solutions';
import { InteractiveSimulator } from '../components/InteractiveSimulator';
import { ContactSection } from '../components/ContactSection';
import { GridBackground } from '../components/ui/GridBackground';
import { SpotlightCard } from '../components/ui/SpotlightCard';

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
    <div className="pt-28 bg-[#060B14] relative">
      {/* Dedicated SaaS Division Header */}
      <section className="pt-8 pb-8 relative overflow-hidden">
        <GridBackground variant="saas" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-7">
            <AppLink
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {isEs
                  ? 'Volver a Consultoría en IA Privada (On-Premise)'
                  : 'Back to Private AI Consulting (On-Premise)'}
              </span>
            </AppLink>
          </div>

          <SpotlightCard
            featured
            spotlightColor="rgba(6, 182, 212, 0.14)"
            className="rounded-3xl p-7 sm:p-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3.5 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/70 border border-cyan-400/30 text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isEs ? 'DIVISIÓN PRODUCTOS SAAS • AVERIQ' : 'SAAS PRODUCTS DIVISION • AVERIQ'}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950/70 hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/45 text-xs font-semibold text-slate-200 hover:text-emerald-200 transition"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{isEs ? '¿Busca IA Privada On-Premise?' : 'Looking for On-Premise Private AI?'}</span>
                </AppLink>
              </div>
            </div>
          </SpotlightCard>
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
