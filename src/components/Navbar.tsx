import { FIRM_CONFIG } from '../config/firm';

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#edgard', label: 'Sobre Edgard' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/images/logo-cuyubamba.jpg"
            alt=""
            className="h-10 w-10 shrink-0 rounded-full border border-[var(--line)] bg-white object-contain p-0.5"
          />
          <span className="font-serif-editorial truncate text-[19px] font-bold text-[var(--ink)] sm:text-[21px]">
            {FIRM_CONFIG.brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      {/* En móvil los 3 accesos van en una fila deslizable bajo el logo */}
      <nav className="flex gap-5 overflow-x-auto border-t border-[var(--line)] px-4 py-2.5 md:hidden">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="shrink-0 text-[13px] font-semibold text-[var(--ink-2)]"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
