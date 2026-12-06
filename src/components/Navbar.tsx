import { FIRM_CONFIG } from '../config/firm';

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#edgard', label: 'Sobre Edgard' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--navy)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/images/logo-cuyubamba.jpg"
            alt=""
            className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-0.5"
          />
          <span className="font-serif-editorial truncate text-[20px] font-bold text-white sm:text-[22px]">
            {FIRM_CONFIG.brandName}
          </span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-7">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] font-semibold text-white/75 transition-colors hover:text-white sm:text-sm ${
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
