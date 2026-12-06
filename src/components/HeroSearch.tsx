import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface HeroSearchProps {
  onSelectCase: (legalCase: LegalCase) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
}

const TRIAGE_CASE_IDS = [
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

  const triageCases = useMemo(
    () =>
      TRIAGE_CASE_IDS.map((id) => LEGAL_CASES.find((c) => c.id === id)).filter(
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
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#061830] pt-[76px] text-white"
    >
      {/* Full-Bleed Architectural Boardroom Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-architecture.jpg"
          alt="Estudio Jurídico Cuyubamba Legal"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(6, 24, 48, 0.92) 0%, rgba(6, 24, 48, 0.78) 52%, rgba(6, 24, 48, 0.64) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 items-center px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Editorial Authority Statement */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C59624]" />
              <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.22em] text-[#DEB545] uppercase">
                Cuyubamba Legal · Estudio Jurídico · Perú
              </span>
            </div>

            <h1 className="font-serif-editorial mt-6 text-[clamp(42px,5.4vw,76px)] leading-[1.02] font-medium tracking-[-0.015em] text-white">
              Defensa jurídica de <em className="italic text-[#E5C158]">rigor</em> y
              orientación directa para tu caso.
            </h1>

            <p className="mt-6 max-w-[560px] text-[16px] leading-[1.7] text-white/75 sm:text-[17px]">
              Atendemos procesos de derecho de familia, sucesiones intestadas, minutas de
              compraventa, cartas notariales y litigios en todo el Perú. Selecciona tu caso,
              completa tu ficha en un minuto y conversa directamente con un abogado por WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#formulario-caso"
                className="group inline-flex items-center gap-3 bg-[#C59624] px-7 py-4 text-[12.5px] font-semibold tracking-[0.14em] text-[#061830] uppercase transition-colors hover:bg-[#DEB545]"
              >
                Iniciar consulta ahora
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#casos"
                className="inline-flex items-center gap-2 border border-white/30 px-7 py-4 text-[12.5px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#DEB545] hover:text-[#DEB545]"
              >
                Explorar 12 casos
              </a>
            </div>
          </div>

          {/* Right: Architectural Case Triage & Live Search Panel */}
          <aside className="border border-white/15 bg-[#061830]/82 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/12 pb-4">
              <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.18em] text-[#DEB545] uppercase">
                Buscador de casos
              </span>
              <span className="inline-flex items-center gap-2 text-[11px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Atención en línea
              </span>
            </div>

            <h2 className="font-serif-editorial mt-5 text-[28px] leading-tight font-medium text-white">
              ¿Qué trámite o caso legal necesitas resolver hoy?
            </h2>

            {/* Live Search Field */}
            <div className="relative mt-5">
              <label htmlFor="hero-case-search" className="sr-only">
                Buscar caso legal
              </label>
              <div
                className={`flex items-center border bg-white px-3.5 transition-all ${
                  isFocused
                    ? 'border-[#C59624] ring-2 ring-[#C59624]/30'
                    : 'border-white/20'
                }`}
              >
                <Search className="h-4 w-4 shrink-0 text-[#4B596E]" />
                <input
                  id="hero-case-search"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 180)}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="Escribe: alimentos, herencia, minuta, desalojo..."
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:outline-none"
                />
              </div>

              {/* Instant Search Results */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute inset-x-0 z-30 mt-1 border border-[#061830]/15 bg-white text-[#061830] shadow-2xl">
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
                              <span className="font-mono-eyebrow text-[10px] font-semibold tracking-wider text-[#9E7516] uppercase">
                                {item.category}
                              </span>
                              <p className="text-sm font-semibold text-[#061830]">
                                {item.title}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#C59624]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-xs text-[#4B596E]">
                        Sin coincidencia exacta para &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onMouseDown={() =>
                          handleChoose(LEGAL_CASES[LEGAL_CASES.length - 1])
                        }
                        className="mt-2 cursor-pointer text-xs font-semibold text-[#061830] underline decoration-[#C59624] underline-offset-4"
                      >
                        Abrir consulta personalizada →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 4 Flagship Direct Case Rows */}
            <div className="mt-5 divide-y divide-white/10 border-t border-b border-white/10">
              {triageCases.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCase(item)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:pl-1.5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-eyebrow text-[11px] text-[#DEB545]">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-white group-hover:text-[#DEB545]">
                        {item.shortTitle}
                      </p>
                      <p className="text-[11.5px] text-white/55">{item.category}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-[#DEB545]" />
                </button>
              ))}
            </div>

            <p className="mt-4 text-[11.5px] text-white/55">
              Selecciona cualquier opción para abrir el formulario con tu caso preconfigurado.
            </p>
          </aside>
        </div>
      </div>

      {/* Bottom Institutional Strip */}
      <div className="relative border-t border-white/12 bg-[#061830]/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1320px] divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="py-4 sm:pr-6">
            <span className="font-mono-eyebrow text-[10px] tracking-[0.2em] text-[#DEB545] uppercase">
              Jurisdicción
            </span>
            <p className="mt-0.5 text-sm font-medium text-white">
              Atención en Lima y las 25 regiones del Perú
            </p>
          </div>
          <div className="py-4 sm:px-6">
            <span className="font-mono-eyebrow text-[10px] tracking-[0.2em] text-[#DEB545] uppercase">
              Derecho de Familia
            </span>
            <p className="mt-0.5 text-sm font-medium text-white">
              Demandas de alimentos sin boletas ni tasas judiciales
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <span className="font-mono-eyebrow text-[10px] tracking-[0.2em] text-[#DEB545] uppercase">
              Atención Directa
            </span>
            <p className="mt-0.5 text-sm font-medium text-white">
              Ficha legal enviada directo al WhatsApp del estudio
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
