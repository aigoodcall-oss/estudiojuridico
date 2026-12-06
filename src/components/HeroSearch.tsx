import { ArrowRight, Calculator, Search, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEGAL_CASES, LegalCase } from '../data/cases';
import { FIRM_CONFIG } from '../config/firm';

interface HeroSearchProps {
  onSelectCase: (legalCase: LegalCase) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
}

const QUICK_IDS = [
  'demanda-alimentos',
  'sucesion-intestada',
  'minuta-compraventa',
  'cartas-notariales',
];

export function HeroSearch({
  onSelectCase,
  searchQuery,
  onSearchQueryChange,
}: HeroSearchProps) {
  const [isFocused, setIsFocused] = useState(false);

  const quickCases = useMemo(
    () =>
      QUICK_IDS.map((id) => LEGAL_CASES.find((c) => c.id === id)).filter(
        (c): c is LegalCase => Boolean(c)
      ),
    []
  );

  const matchingCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return LEGAL_CASES.filter((item) => {
      const haystack =
        `${item.title} ${item.shortTitle} ${item.category} ${item.summary} ${item.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

  const handleChoose = (c: LegalCase) => {
    setIsFocused(false);
    onSelectCase(c);
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#061830] text-white"
    >
      {/* Full-Bleed Editorial Photo of Edgard Cuyubamba with Asymmetric Atmospheric Veil */}
      <div className="absolute inset-0">
        <img
          src="/images/edgard-familia-horizontal.jpg"
          alt="Edgard Cuyubamba orientando a una familia peruana"
          className="h-full w-full object-cover object-[72%_20%] opacity-85 sm:opacity-90 lg:opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, #061830 0%, rgba(6, 24, 48, 0.94) 38%, rgba(6, 24, 48, 0.56) 62%, rgba(6, 24, 48, 0.14) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/95 via-transparent to-[#061830]/35" />
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-[1260px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="max-w-[640px]">
          <div className="animate-fade-up flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#F5C531]" />
            <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.22em] text-[#F5C531] uppercase">
              {FIRM_CONFIG.brandName} · Estudio Jurídico · Perú
            </span>
          </div>

          <h1 className="animate-fade-up-d1 font-serif-editorial mt-5 text-[clamp(40px,5.2vw,72px)] leading-[1.01] font-medium tracking-[-0.015em] text-white">
            Defensa legal clara, cercana y{' '}
            <em className="italic text-[#F5C531]">efectiva</em> para tu familia.
          </h1>

          <p className="animate-fade-up-d2 mt-5 max-w-[540px] text-[15.5px] leading-[1.7] text-white/80 sm:text-[17px]">
            Con <strong className="font-semibold text-white">{FIRM_CONFIG.founder}</strong> y
            nuestro equipo jurídico, encuentras tu caso, llenas tu ficha en 1 minuto y pasas directo
            a nuestro WhatsApp ({FIRM_CONFIG.whatsappDisplay}) con todo estructurado.
          </p>

          {/* Refined Elevated Search Bar */}
          <div className="animate-fade-up-d2 relative mt-8 max-w-[580px]">
            <label htmlFor="hero-case-search" className="sr-only">
              Buscar tu caso legal
            </label>
            <div
              className={`flex items-center rounded-xl border bg-white p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.4)] transition-all ${
                isFocused
                  ? 'border-[#F5C531] ring-4 ring-[#F5C531]/25'
                  : 'border-white/20'
              }`}
            >
              <Search className="ml-3.5 h-4 w-4 shrink-0 text-[#4A586D]" />
              <input
                id="hero-case-search"
                type="text"
                value={searchQuery}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 180)}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Busca: alimentos, herencia, minuta, divorcio..."
                className="w-full bg-transparent px-3 py-3 text-sm font-medium text-[#061830] placeholder:text-[#7A879A] focus:outline-none"
              />
              <a
                href="#casos"
                className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#061830] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase whitespace-nowrap transition-colors hover:bg-[#0B2242] sm:inline-flex"
              >
                Buscar
                <ArrowRight className="h-3.5 w-3.5 text-[#F5C531]" />
              </a>
            </div>

            {/* Instant Search Dropdown */}
            {isFocused && searchQuery.trim().length > 0 && (
              <div className="absolute inset-x-0 z-30 mt-2 overflow-hidden rounded-xl border border-[#061830]/15 bg-white text-[#061830] shadow-2xl">
                {matchingCases.length > 0 ? (
                  <ul className="divide-y divide-[#061830]/10">
                    {matchingCases.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => handleChoose(item)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8FAFC]"
                        >
                          <div>
                            <span className="font-mono-eyebrow text-[10px] font-semibold tracking-wider text-[#B47B00] uppercase">
                              {item.category}
                            </span>
                            <p className="text-sm font-semibold text-[#061830]">
                              {item.title}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#E5A910]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center">
                    <p className="text-xs text-[#4A586D]">
                      Sin coincidencia exacta para &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onMouseDown={() =>
                        handleChoose(LEGAL_CASES[LEGAL_CASES.length - 1])
                      }
                      className="mt-2 cursor-pointer text-xs font-bold text-[#061830] underline decoration-[#E5A910]"
                    >
                      Abrir consulta personalizada →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Subtle Translucent Quick Picks */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono-eyebrow mr-1 text-[10.5px] tracking-[0.14em] text-white/55 uppercase">
                Frecuentes:
              </span>
              {quickCases.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCase(item)}
                  className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-all hover:border-[#F5C531] hover:bg-[#E5A910] hover:text-[#061830]"
                >
                  {item.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Utility Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/80">
            <a
              href="#calculadora"
              className="inline-flex items-center gap-2 font-semibold text-[#F5C531] transition-colors hover:text-white"
            >
              <Calculator className="h-4 w-4" />
              Calcular pensión de alimentos gratis →
            </a>
            <span className="inline-flex items-center gap-1.5 text-white/75">
              <ShieldCheck className="h-4 w-4 text-[#F5C531]" />
              Atención en Lima y las 25 regiones
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Precision Architectural Bar */}
      <div className="relative border-t border-white/12 bg-[#061830]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="flex items-center justify-between py-4 sm:pr-6">
            <span className="text-xs text-white/65">Cobertura Nacional</span>
            <span className="font-serif-editorial text-xl font-semibold text-[#F5C531]">
              25 Regiones
            </span>
          </div>
          <div className="flex items-center justify-between py-4 sm:px-6">
            <span className="text-xs text-white/65">Tasas Judiciales en Alimentos</span>
            <span className="font-serif-editorial text-xl font-semibold text-[#F5C531]">
              Exonerado (S/ 0)
            </span>
          </div>
          <div className="flex items-center justify-between py-4 sm:pl-6">
            <span className="text-xs text-white/65">Canal Directo</span>
            <span className="font-serif-editorial text-xl font-semibold text-[#F5C531]">
              WhatsApp Hoy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
