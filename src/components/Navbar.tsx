import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FIRM_CONFIG } from '../config/firm';

interface NavbarProps {
  onQuickConsult: () => void;
}

export function Navbar({ onQuickConsult }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DDE4EF] bg-white/90 shadow-[0_6px_28px_rgba(6,24,48,0.06)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Official Cuyubamba Legal Brand */}
        <a href="#inicio" className="group flex shrink-0 items-center gap-3">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#061830]/15 bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/logo-cuyubamba.jpg"
              alt="Cuyubamba Legal - Estudio Jurídico"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="font-display block text-[19px] font-extrabold tracking-[-0.025em] text-[#061830] whitespace-nowrap">
              {FIRM_CONFIG.brandName}
            </span>
            <span className="font-mono-label mt-1 block text-[10px] font-semibold tracking-[0.22em] text-[#52627A] uppercase whitespace-nowrap">
              {FIRM_CONFIG.subtitle}
            </span>
          </div>
        </a>

        {/* Clean Single-Line Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <a
            href="#especialidades"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#061830] whitespace-nowrap transition-colors hover:bg-[#E8EEF7]"
          >
            Especialidades
          </a>
          <a
            href="#casos"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#061830] whitespace-nowrap transition-colors hover:bg-[#E8EEF7]"
          >
            Directorio de casos
          </a>
          <a
            href="#formulario-caso"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#061830] whitespace-nowrap transition-colors hover:bg-[#E8EEF7]"
          >
            Formulario
          </a>
          <a
            href="#preguntas"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#061830] whitespace-nowrap transition-colors hover:bg-[#E8EEF7]"
          >
            Preguntas
          </a>
        </nav>

        {/* Primary CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={onQuickConsult}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#061830] px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shadow-[0_10px_24px_rgba(6,24,48,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D2547]"
          >
            Iniciar consulta
            <ArrowRight className="h-4 w-4 text-[#F2C230] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-[#DDE4EF] bg-white p-2.5 text-[#061830] lg:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#DDE4EF] bg-white px-5 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            <a
              href="#especialidades"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#061830] hover:bg-[#F4F6FA]"
            >
              Especialidades
            </a>
            <a
              href="#casos"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#061830] hover:bg-[#F4F6FA]"
            >
              Directorio de casos
            </a>
            <a
              href="#formulario-caso"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#061830] hover:bg-[#F4F6FA]"
            >
              Llenar formulario
            </a>
            <a
              href="#preguntas"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#061830] hover:bg-[#F4F6FA]"
            >
              Preguntas frecuentes
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onQuickConsult();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#061830] px-5 py-3 text-sm font-bold text-white"
            >
              Iniciar consulta por WhatsApp
              <ArrowRight className="h-4 w-4 text-[#F2C230]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
