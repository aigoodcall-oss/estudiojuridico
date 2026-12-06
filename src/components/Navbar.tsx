import { useEffect, useState } from 'react';
import { FIRM_CONFIG } from '../config/firm';

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#edgard', label: 'Sobre Edgard' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-[var(--nav-bg)] backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(0,0,0,0.08)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/images/logo-cuyubamba.jpg"
            alt=""
            className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-0.5 ring-1 ring-black/10"
          />
          <span className="font-serif-editorial truncate text-[20px] font-bold text-[var(--nav-fg)] sm:text-[22px]">
            {FIRM_CONFIG.brandName}
          </span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-7">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative text-[13px] font-semibold text-[var(--nav-muted)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-[var(--nav-fg)] hover:after:scale-x-100 sm:text-sm ${
                i > 0 ? 'hidden md:inline' : ''
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
