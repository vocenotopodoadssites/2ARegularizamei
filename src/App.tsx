/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Hero from "./components/Hero";
import PainSection from "./components/PainSection";
import DesireSection, { ObjectionSection } from "./components/DesireSection";
import AuthoritySection, { HowItWorks } from "./components/AuthoritySection";
import { UrgencySection, FinalCTA } from "./components/UrgencySection";
import Simulator from "./components/Simulator";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import WhatsAppModal from "./components/WhatsAppModal";

export default function App() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const openWhatsApp = () => setIsWhatsAppModalOpen(true);

  return (
    <main className="min-h-screen bg-brand-dark selection:bg-brand-primary/30">
      <Hero onOpenWhatsApp={openWhatsApp} />
      <PainSection />
      <Simulator onOpenWhatsApp={openWhatsApp} />
      <DesireSection />
      <ObjectionSection />
      <HowItWorks />
      <AuthoritySection />
      <UrgencySection />
      <FinalCTA onOpenWhatsApp={openWhatsApp} />
      
      <footer className="py-12 px-4 border-t border-white/5 text-center text-white/20 text-sm">
        <div className="max-w-7xl mx-auto">
          <p>© 2026 Regulariza MEI - Consultoria Contábil Especializada. Todos os direitos reservados.</p>
          <p className="mt-2">CNPJ: 00.000.000/0001-00 | Endereço: Av. Paulista, 1000 - São Paulo, SP</p>
        </div>
      </footer>

      <FloatingWhatsApp onOpenWhatsApp={openWhatsApp} />
      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} />
    </main>
  );
}
