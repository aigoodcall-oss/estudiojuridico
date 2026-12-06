import { ArrowRight, Calculator, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEGAL_CASES, LegalCase } from '../data/cases';
import { FIRM_CONFIG } from '../config/firm';

interface HeroSearchProps {
  onSelectCase: (legalCase: LegalCase) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onStart: () => void;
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
  onStart,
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
      {/* Subtle Ambient Gold & Royal Navy Architectural Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(780px 520px at 82% 28%, rgba(229, 169, 16, 0.16), transparent 65%), radial-gradient(640px 480px at 10% 85%, rgba(18, 51, 97, 0.55), transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Main Split Hero */}
      <div className="relative mx-auto max-w-[1260px] px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline + Interactive Case Search */}
          <div className="lg:col-span-7">
            <div className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm">
              <span className="gold-dot-pulse h-2 w-2 rounded-full bg-[#E5A910]" />
              <span className="font-mono-eyebrow text-[10.5px] font-semibold tracking-[0.2em] text-[#E5A910] uppercase">
                {FIRM_CONFIG.brandName} · Estudio Jurídico · Perú
              </span>
            </div>

            <h1 className="hero-rise-1 font-serif-editorial mt-5 text-[clamp(40px,5.1vw,70px)] leading-[1.01] font-medium tracking-[-0.015em] text-white">
              Defensa legal clara, cercana y{' '}
              <em className="italic text-[#E5A910]">efectiva</em> para tus derechos.
            </h1>

            <p className="hero-rise-2 mt-5 max-w-[540px] text-[15.5px] leading-[1.7] text-slate-300 sm:text-[17px]">
              Con el abogado{' '}
              <strong className="font-semibold text-white">{FIRM_CONFIG.founder}</strong>, buscas
              tu caso, llenas tu ficha en 1 minuto y pasas directo a nuestro WhatsApp (
              {FIRM_CONFIG.whatsappDisplay}) con todo listo para actuar hoy.
            </p>

            {/* Elevated Command Search Bar */}
            <div className="hero-rise-3 relative mt-7 max-w-[580px]">
              <label htmlFor="hero-case-search" className="sr-only">
                Buscar tu caso legal
              </label>
              <div
                className={`flex items-center rounded-xl border bg-white p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-200 ${
                  isFocused
                    ? 'border-[#E5A910] ring-4 ring-[#E5A910]/25'
                    : 'border-white/20'
                }`}
              >
                <Search className="ml-3.5 h-4 w-4 shrink-0 text-slate-500" />
                <input
                  id="hero-case-search"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 180)}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="Busca: alimentos, herencia, minuta, divorcio..."
                  className="w-full bg-transparent px-3 py-3 text-sm font-medium text-[#061830] placeholder:text-slate-400 focus:outline-none"
                />
                <a
                  href="#casos"
                  className="btn-sheen hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#061830] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase whitespace-nowrap transition-colors hover:bg-[#0A2447] sm:inline-flex"
                >
                  Buscar
                  <ArrowRight className="h-3.5 w-3.5 text-[#E5A910]" />
                </a>
              </div>

              {/* Instant Dropdown */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute inset-x-0 z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white text-[#061830] shadow-2xl">
                  {matchingCases.length > 0 ? (
                    <ul className="divide-y divide-slate-100">
                      {matchingCases.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseDown={() => handleChoose(item)}
                            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8FAFC]"
                          >
                            <div>
                              <span className="font-mono-eyebrow text-[10px] font-bold tracking-wider text-[#8C6200] uppercase">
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
                      <p className="text-xs text-slate-600">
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

              {/* Quick Picks */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono-eyebrow mr-1 text-[10.5px] tracking-[0.14em] text-slate-400 uppercase">
                  Frecuentes:
                </span>
                {quickCases.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E5A910] hover:bg-[#E5A910] hover:text-[#061830]"
                  >
                    {item.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Un CTA principal + una salida secundaria. Nada más. */}
            <div className="hero-rise-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                onClick={onStart}
                className="btn-gold btn-sheen cursor-pointer px-7 py-4 text-[15px]"
              >
                Empezar mi consulta
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#calculadora"
                className="group inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#E5A910]"
              >
                <Calculator className="h-4 w-4 text-[#E5A910]" />
                ¿Es por alimentos? Calcula tu pensión
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <p className="hero-rise-3 mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E5A910]" />
              Confidencial · {FIRM_CONFIG.responseTime}
            </p>
          </div>

          {/* Right Column: Official Studio Portrait of Edgard Cuyubamba ("La hora de tus DERECHOS") */}
          <div className="hero-rise-2 flex justify-center lg:col-span-5 lg:justify-end">
            <div className="portrait-card relative w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#E5A910]/35 bg-[#0A2447] shadow-[0_30px_75px_rgba(0,0,0,0.5)]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/edgard-estudio-retrato.jpg"
                  alt="La hora de tus Derechos con el Abogado Edgard Cuyubamba"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/12 bg-[#061830]/95 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#E5A910]" />
                  <div>
                    <p className="text-xs font-bold text-white">Abogado Edgard Cuyubamba</p>
                    <p className="text-[11px] text-slate-300">Atención directa por WhatsApp</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5A910]/15 px-2.5 py-1 text-[10.5px] font-bold text-[#E5A910]">
                  <span className="gold-dot-pulse h-1.5 w-1.5 rounded-full bg-[#E5A910]" />
                  Atiende hoy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Institutional Bar */}
      <div className="relative border-t border-white/10 bg-[#041124]/90">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="flex items-center justify-between py-4 sm:pr-6">
            <span className="text-xs text-slate-400">Cobertura Nacional</span>
            <span className="font-serif-editorial text-xl font-bold text-[#E5A910]">
              25 Regiones
            </span>
          </div>
          <div className="flex items-center justify-between py-4 sm:px-6">
            <span className="text-xs text-slate-400">Tasas judiciales en alimentos</span>
            <span className="font-serif-editorial text-xl font-bold whitespace-nowrap text-[#E5A910]">
              S/ 0
            </span>
          </div>
          <div className="flex items-center justify-between py-4 sm:pl-6">
            <span className="text-xs text-slate-400">WhatsApp Directo</span>
            <span className="font-serif-editorial text-xl font-bold text-[#E5A910]">
              {FIRM_CONFIG.whatsappDisplay}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
