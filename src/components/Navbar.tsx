import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FIRM_CONFIG } from '../config/firm';

interface NavbarProps {
  onQuickConsult: () => void;
}

export function Navbar({ onQuickConsult }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* 2px Gold Scroll Progress Hairline */}
      <div
        className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-[#C59624] to-[#E5C158] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#061830]/10 bg-white/95 text-[#061830] shadow-[0_8px_30px_rgba(6,24,48,0.06)] backdrop-blur-md'
            : 'border-b border-white/10 bg-[#061830]/35 text-white backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Official Cuyubamba Legal Brand */}
          <a href="#inicio" className="flex shrink-0 items-center gap-3.5">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C59624]/40 bg-white p-0.5 shadow-sm">
              <img
                src="/images/logo-cuyubamba.jpg"
                alt="Cuyubamba Legal"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <div className="leading-none">
              <span className="font-serif-editorial block text-[21px] font-semibold tracking-[0.02em] whitespace-nowrap">
                {FIRM_CONFIG.brandName}
              </span>
              <span
                className={`font-mono-eyebrow mt-1 block text-[9.5px] font-medium tracking-[0.22em] uppercase whitespace-nowrap ${
                  scrolled ? 'text-[#8C6A14]' : 'text-[#DEB545]'
                }`}
              >
                {FIRM_CONFIG.subtitle} · Perú
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {[
              { href: '#especialidades', label: 'Especialidades' },
              { href: '#casos', label: 'Buscador de Casos' },
              { href: '#formulario-caso', label: 'Consulta' },
              { href: '#preguntas', label: 'Preguntas' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors ${
                  scrolled
                    ? 'text-[#334155] hover:text-[#061830]'
                    : 'text-white/80 hover:text-[#DEB545]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <button
              type="button"
              onClick={onQuickConsult}
              className={`cursor-pointer border px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 ${
                scrolled
                  ? 'border-[#061830] bg-[#061830] text-white hover:bg-[#0C2342]'
                  : 'border-[#DEB545]/75 bg-transparent text-white hover:border-[#DEB545] hover:bg-[#C59624] hover:text-[#061830]'
              }`}
            >
              Consulta Confidencial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center border p-2 lg:hidden ${
              scrolled
                ? 'border-[#061830]/20 text-[#061830]'
                : 'border-white/25 text-white'
            }`}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="border-t border-[#061830]/10 bg-white px-5 py-5 text-[#061830] shadow-xl lg:hidden">
            <div className="flex flex-col divide-y divide-[#061830]/10">
              {[
                { href: '#especialidades', label: 'Especialidades' },
                { href: '#casos', label: 'Buscador de Casos' },
                { href: '#formulario-caso', label: 'Formulario de Consulta' },
                { href: '#preguntas', label: 'Preguntas Frecuentes' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm font-medium text-[#061830]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onQuickConsult();
              }}
              className="mt-4 w-full bg-[#061830] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase"
            >
              Consulta Confidencial por WhatsApp
            </button>
          </div>
        )}
      </header>
    </>
  );
}
