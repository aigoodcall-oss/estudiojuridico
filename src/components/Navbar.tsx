import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

const NAV_ITEMS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#casos', label: 'Casos y requisitos' },
  { href: '#calculadora', label: 'Pensión de alimentos' },
  { href: '#edgard', label: 'Sobre Edgard' },
  { href: '#preguntas', label: 'Preguntas' },
];

interface NavbarProps {
  onQuickConsult: () => void;
}

export function Navbar({ onQuickConsult }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const directWa = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, deseo realizar una consulta legal.`
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* 2px Gold Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#061830] via-[#E5A910] to-[#E5A910] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex h-[74px] max-w-[1260px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <a href="#inicio" className="group flex shrink-0 items-center gap-3">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#061830]/15 bg-white p-0.5 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/logo-cuyubamba.jpg"
              alt="Cuyubamba Legal"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="font-serif-editorial block text-[21px] font-bold tracking-tight text-[#061830] whitespace-nowrap">
              {FIRM_CONFIG.brandName}
            </span>
            <span className="font-mono-eyebrow mt-0.5 block text-[9.5px] font-bold tracking-[0.2em] text-[#8C6200] uppercase whitespace-nowrap">
              {FIRM_CONFIG.subtitle} · Perú
            </span>
          </div>
        </a>

        {/* Nav en el mismo orden que la página: nadie se pierde */}
        <nav className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-semibold whitespace-nowrap text-slate-600 transition-colors hover:text-[#061830]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Un solo CTA */}
        <div className="ml-auto hidden shrink-0 items-center gap-4 sm:flex xl:ml-0">
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-[13px] font-bold whitespace-nowrap text-[#061830] transition-colors hover:text-[#8C6200] 2xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#E5A910]" />
            {FIRM_CONFIG.whatsappDisplay}
          </a>
          <button
            type="button"
            onClick={onQuickConsult}
            className="btn-gold btn-sheen cursor-pointer px-5 py-2.5 text-[13px] whitespace-nowrap"
          >
            Empezar mi consulta
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#061830] xl:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#061830] hover:bg-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onQuickConsult();
              }}
              className="btn-gold mt-2 px-4 py-3 text-sm"
            >
              Empezar mi consulta
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
