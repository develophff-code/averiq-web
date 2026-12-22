import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppLink } from '../router';

export const SaasDivisionBanner: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language.startsWith('es');

  const saasChips = isEs
    ? [
        'Chatbot de Ventas',
        'POS para Pequeños Negocios',
        'Cuentas a Pagar y Proveedores',
        'Turnos y Obras Sociales para Consultorios',
        'Gestión de Barberías'
      ]
    : [
        'Sales Chatbot',
        'Small Business POS',
        'Accounts Payable & Suppliers',
        'Clinic Scheduling & Insurance',
        'Barbershop Management'
      ];

  return (
    <section className="py-16 bg-[#0B1322] border-t border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#070C16] border border-slate-800/90 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
              {isEs
                ? 'OTRA UNIDAD DE NEGOCIO • PLATAFORMAS SAAS'
                : 'ANOTHER BUSINESS UNIT • SAAS PLATFORMS'}
            </p>

            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading leading-snug">
              {isEs
                ? '¿Busca software listo para usar para comercios o profesionales independientes?'
                : 'Looking for ready-to-use software for local businesses or independent professionals?'}
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed">
              {isEs
                ? 'Además de nuestra consultoría corporativa en IA Privada, desarrollamos aplicaciones por suscripción mensual diseñadas para resolver la gestión diaria de negocios locales.'
                : 'Alongside our corporate Private AI consulting, we build monthly subscription software designed to streamline daily operations for local businesses.'}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {saasChips.map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <AppLink
              to="/productos-saas"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/60 text-sm font-semibold text-slate-100 hover:text-white transition-all duration-200 whitespace-nowrap"
            >
              <span>{isEs ? 'Explorar Soluciones SaaS →' : 'Explore SaaS Solutions →'}</span>
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
};
