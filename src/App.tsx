import { useEffect, useState } from 'react';
import { AlimentosCalculator } from './components/AlimentosCalculator';
import { CaseCatalog } from './components/CaseCatalog';
import { CaseIntakeForm } from './components/CaseIntakeForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSearch } from './components/HeroSearch';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { TrustAndProcess } from './components/TrustAndProcess';
import { LEGAL_CASES, LegalCase } from './data/cases';

export function App() {
  const [selectedCase, setSelectedCase] = useState<LegalCase>(LEGAL_CASES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [prefillDetails, setPrefillDetails] = useState('');

  // Smooth IntersectionObserver scroll-reveal across all sections
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById('formulario-caso');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCase = (legalCase: LegalCase) => {
    setSelectedCase(legalCase);
    scrollToForm();
  };

  const handleSelectCaseById = (id: string) => {
    const found = LEGAL_CASES.find((c) => c.id === id);
    if (found) {
      setSelectedCase(found);
    }
  };

  const handleStartDemandWithCalc = (summaryText: string) => {
    setSelectedCase(LEGAL_CASES[0]);
    setPrefillDetails(summaryText);
    scrollToForm();
  };

  return (
    <div className="min-h-screen bg-white text-[#061830]">
      <Navbar onQuickConsult={scrollToForm} />

      <main>
        <HeroSearch
          onSelectCase={handleSelectCase}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onStart={scrollToForm}
        />

        <HowItWorks />

        <div className="reveal">
          <CaseCatalog
            selectedCaseId={selectedCase.id}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSelectCase={handleSelectCase}
          />
        </div>

        <div className="reveal">
          <AlimentosCalculator onStartDemandWithCalc={handleStartDemandWithCalc} />
        </div>

        <div className="reveal">
          <TrustAndProcess onStart={scrollToForm} />
        </div>

        <div className="reveal">
          <CaseIntakeForm
            selectedCase={selectedCase}
            onSelectCaseById={handleSelectCaseById}
            prefillDetails={prefillDetails}
          />
        </div>

        <div className="reveal">
          <FaqSection />
        </div>
      </main>

      <Footer onSelectCase={handleSelectCase} />
    </div>
  );
}

export default App;
