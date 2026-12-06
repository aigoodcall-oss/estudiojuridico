import { useState } from 'react';
import { CaseCatalog } from './components/CaseCatalog';
import { CaseIntakeForm } from './components/CaseIntakeForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSearch } from './components/HeroSearch';
import { Navbar } from './components/Navbar';
import { TrustAndProcess } from './components/TrustAndProcess';
import { LEGAL_CASES, LegalCase } from './data/cases';

export function App() {
  const [selectedCase, setSelectedCase] = useState<LegalCase>(LEGAL_CASES[0]);
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#0F172A]">
      <Navbar onQuickConsult={scrollToForm} />

      <main>
        <HeroSearch
          onSelectCase={handleSelectCase}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
        />

        <CaseCatalog
          selectedCaseId={selectedCase.id}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSelectCase={handleSelectCase}
        />

        <CaseIntakeForm
          selectedCase={selectedCase}
          onSelectCaseById={handleSelectCaseById}
        />

        <TrustAndProcess />

        <FaqSection />
      </main>

      <Footer onSelectCase={handleSelectCase} />
    </div>
  );
}

export default App;
