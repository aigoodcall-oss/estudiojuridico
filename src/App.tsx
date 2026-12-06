import { useEffect, useState } from 'react';
import { AlimentosCalculator } from './components/AlimentosCalculator';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { TrustAndProcess } from './components/TrustAndProcess';

/**
 * Orden pensado en lo que busca quien entra:
 * 1) pedir ayuda ya (portada + botón en cada servicio)
 * 2) ver qué servicios hay
 * 3) resolver su duda rápido (preguntas)
 * 4) saber quién le atiende
 */
export function App() {
  const [calcOpen, setCalcOpen] = useState(false);

  // Animaciones al hacer scroll: secciones y tarjetas en cascada
  useEffect(() => {
    const els = document.querySelectorAll('.reveal-up, .stagger');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--ivory)] text-[var(--ink)]">
      <Navbar />
      <main>
        <Hero />
        <Services onOpenCalculator={() => setCalcOpen(true)} />
        <FaqSection />
        <TrustAndProcess />
      </main>
      <Footer />
      {calcOpen && <AlimentosCalculator onClose={() => setCalcOpen(false)} />}
    </div>
  );
}

export default App;
