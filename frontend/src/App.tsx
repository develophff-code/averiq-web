import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { Methodology } from './components/Methodology';
import { SectorsSection } from './components/SectorsSection';
import { AuthoritySection } from './components/AuthoritySection';
import { SaasDivisionBanner } from './components/SaasDivisionBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LiveChatWidget } from './components/LiveChatWidget';
import { SaasProductsPage } from './pages/SaasProductsPage';
import { useRouter } from './routerContext';

export function App() {
  const { pathname } = useRouter();
  const [selectedSaasService, setSelectedSaasService] = useState('chatbot_sales');
  const [saasSelectionNonce, setSaasSelectionNonce] = useState(0);

  const isSaasRoute = pathname === '/productos-saas';

  useEffect(() => {
    document.title = isSaasRoute
      ? 'Averiq | División Productos SaaS — Soluciones para Comercios y Profesionales'
      : 'Averiq | Consultoría en IA Privada On-Premise en San Juan, Argentina';
  }, [isSaasRoute]);

  const handleSelectSaasService = (service: string) => {
    setSelectedSaasService(service);
    setSaasSelectionNonce(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#060B14] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <main>
        {isSaasRoute ? (
          <SaasProductsPage
            selectedService={selectedSaasService}
            selectionNonce={saasSelectionNonce}
            onSelectService={handleSelectSaasService}
            onServiceChange={setSelectedSaasService}
          />
        ) : (
          <>
            <Hero />
            <ProblemSection />
            <Methodology />
            <SectorsSection />
            <AuthoritySection />
            <SaasDivisionBanner />
            <ContactSection mode="consulting" />
          </>
        )}
      </main>
      <Footer />
      <LiveChatWidget />
    </div>
  );
}

export default App;
