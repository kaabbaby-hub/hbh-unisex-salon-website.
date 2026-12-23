import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Branches } from './components/Branches';
import { ContactEnquiry } from './components/ContactEnquiry';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import type { BranchId } from './data/salonData';

export default function App() {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('khairtabad');
  const [selectedService, setSelectedService] = useState<string>(
    'General pricing enquiry'
  );

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleEnquireBranch = useCallback(
    (branchId: BranchId) => {
      setSelectedBranch(branchId);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1C1815]">
      <Navbar onEnquireClick={scrollToContact} />

      <main>
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <Branches onEnquireBranch={handleEnquireBranch} />
        <Gallery />
        <ContactEnquiry
          selectedBranch={selectedBranch}
          onBranchChange={setSelectedBranch}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
