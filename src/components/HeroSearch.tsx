import { ArrowRight, Calculator, CheckCircle2, Search } from 'lucide-react';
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
  'incumplimiento-redam',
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
      className="relative overflow-hidden bg-[#F7F6F2] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clear Value Proposition + Instant Case Search */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#061830]/12 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#061830] uppercase shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#C59624]" />
              Atención legal directa en todo el Perú
            </div>

            <h1 className="font-serif-editorial mt-5 text-[clamp(36px,4.5vw,60px)] leading-[1.04] font-semibold tracking-[-0.015em] text-[#061830]">
              Defensa legal clara, cercana y{' '}
              <em className="italic text-[#A87D16]">sin rodeos</em> para tu familia.
            </h1>

            <p className="mt-4 max-w-[540px] text-[15.5px] leading-[1.65] text-[#4B596E] sm:text-[16.5px]">
              Con <strong className="font-semibold text-[#061830]">{FIRM_CONFIG.founder}</strong>{' '}
              y el equipo de <strong className="font-semibold text-[#061830]">Cuyubamba Legal</strong>,
              buscas tu caso, llenas tu ficha en 1 minuto y pasas directo a nuestro WhatsApp (
              {FIRM_CONFIG.whatsappDisplay}) con todo listo.
            </p>

            {/* Instant Search Bar */}
            <div className="relative mt-6">
              <label htmlFor="hero-case-search" className="sr-only">
                Buscar tu caso legal
              </label>
              <div
                className={`flex items-center rounded-xl border bg-white p-1.5 shadow-[0_12px_32px_rgba(6,24,48,0.08)] transition-all ${
                  isFocused
                    ? 'border-[#061830] ring-3 ring-[#061830]/10'
                    : 'border-[#061830]/15'
                }`}
              >
                <Search className="ml-3 h-4 w-4 shrink-0 text-[#4B596E]" />
                <input
                  id="hero-case-search"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 180)}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="¿Qué necesitas? Ej: alimentos, herencia, minuta, carta notarial..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-[#061830] placeholder:text-[#7A879A] focus:outline-none"
                />
                <a
                  href="#casos"
                  className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#061830] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#0C2342] sm:inline-flex"
                >
                  Ver casos
                  <ArrowRight className="h-3.5 w-3.5 text-[#DEB545]" />
                </a>
              </div>

              {/* Instant Dropdown */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute inset-x-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#061830]/15 bg-white shadow-2xl">
                  {matchingCases.length > 0 ? (
                    <ul className="divide-y divide-[#061830]/10">
                      {matchingCases.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseDown={() => handleChoose(item)}
                            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7F6F2]"
                          >
                            <div>
                              <span className="font-mono-eyebrow text-[10px] font-semibold tracking-wider text-[#A87D16] uppercase">
                                {item.category}
                              </span>
                              <p className="text-sm font-semibold text-[#061830]">
                                {item.title}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#061830]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-xs text-[#4B596E]">
                        No hay coincidencia exacta para &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onMouseDown={() =>
                          handleChoose(LEGAL_CASES[LEGAL_CASES.length - 1])
                        }
                        className="mt-2 cursor-pointer text-xs font-bold text-[#061830] underline decoration-[#C59624]"
                      >
                        Abrir consulta personalizada →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Case Chips */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                {quickCases.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="cursor-pointer rounded-lg border border-[#061830]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#061830] transition-colors hover:border-[#061830] hover:bg-[#061830] hover:text-white"
                  >
                    {item.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Action Links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#061830]/10 pt-5 text-xs font-medium text-[#4B596E]">
              <a
                href="#calculadora"
                className="inline-flex items-center gap-1.5 font-bold text-[#061830] underline decoration-[#C59624] decoration-2 underline-offset-4 hover:text-[#A87D16]"
              >
                <Calculator className="h-4 w-4 text-[#C59624]" />
                Usar calculadora de alimentos gratis
              </a>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#188F49]" />
                Sin planilla ni tasas judiciales
              </span>
            </div>
          </div>

          {/* Right: Real Human Photography of Edgard Cuyubamba */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#061830]/12 bg-[#061830] shadow-[0_24px_60px_rgba(6,24,48,0.16)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/edgard-familia-horizontal.jpg"
                  alt="Edgard Cuyubamba orientando a una familia peruana con sus documentos legales"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/80 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <span className="font-mono-eyebrow text-[10px] tracking-[0.18em] text-[#DEB545] uppercase">
                      Abogado fundador · Trato directo
                    </span>
                    <p className="font-serif-editorial text-2xl font-semibold leading-tight">
                      Edgard Cuyubamba
                    </p>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white p-0.5 sm:block">
                    <img
                      src="/images/logo-cuyubamba.jpg"
                      alt="Sello Cuyubamba Legal"
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Clean 3-Stat Bar underneath Edgard's photo */}
              <div className="grid grid-cols-3 divide-x divide-white/12 bg-[#061830] px-4 py-4 text-center text-white">
                <div className="px-2">
                  <p className="font-serif-editorial text-2xl font-bold text-[#DEB545]">25</p>
                  <p className="text-[11px] text-white/75">Regiones del Perú</p>
                </div>
                <div className="px-2">
                  <p className="font-serif-editorial text-2xl font-bold text-[#DEB545]">S/ 0</p>
                  <p className="text-[11px] text-white/75">Tasas en alimentos</p>
                </div>
                <div className="px-2">
                  <p className="font-serif-editorial text-2xl font-bold text-[#DEB545]">Hoy</p>
                  <p className="text-[11px] text-white/75">Orientación WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
