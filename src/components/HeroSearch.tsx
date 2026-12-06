import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface HeroSearchProps {
  onSelectCase: (legalCase: LegalCase) => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
}

const QUICK_CASE_IDS = [
  'demanda-alimentos',
  'sucesion-intestada',
  'minuta-compraventa',
  'cartas-notariales',
  'incumplimiento-redam',
  'divorcio',
];

export function HeroSearch({
  onSelectCase,
  searchQuery,
  onSearchQueryChange,
}: HeroSearchProps) {
  const [isFocused, setIsFocused] = useState(false);

  const quickCases = useMemo(
    () =>
      QUICK_CASE_IDS.map((id) => LEGAL_CASES.find((c) => c.id === id)).filter(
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
      className="arch-grid relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
      style={{
        background:
          'radial-gradient(820px 520px at 88% 18%, rgba(6, 24, 48, 0.08), transparent 68%), radial-gradient(640px 440px at 6% 90%, rgba(217, 159, 12, 0.14), transparent 65%), #F4F6FA',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Monumental Typography + Search */}
          <div className="lg:col-span-7">
            <div className="anim-rise inline-flex items-center gap-2.5 rounded-full border border-[#DDE4EF] bg-white px-4 py-2 text-xs font-bold text-[#061830] shadow-[0_8px_24px_rgba(6,24,48,0.06)]">
              <span className="star-7 inline-block h-3.5 w-3.5 bg-[#D99F0C]" />
              <span className="font-mono-label tracking-[0.12em] uppercase">
                C. Legal · Atención en todo el Perú
              </span>
            </div>

            <h1 className="anim-rise anim-delay-1 font-display mt-6 text-[clamp(42px,5.6vw,78px)] leading-[0.95] font-extrabold tracking-[-0.035em] text-[#061830]">
              Busca tu caso.
              <br />
              Llena tus datos.
              <br />
              <span className="gold-marker">Habla hoy</span> por WhatsApp.
            </h1>

            <p className="anim-rise anim-delay-2 mt-6 max-w-[540px] text-[17px] leading-[1.6] text-[#52627A] sm:text-[18.5px]">
              En <strong className="font-bold text-[#061830]">Cuyubamba Legal</strong> eliminamos
              las vueltas innecesarias. Selecciona tu trámite, responde tres datos clave y pasa
              directo al WhatsApp de un abogado con tu ficha lista.
            </p>

            {/* Elevated Command-Style Search Bar */}
            <div className="anim-rise anim-delay-3 relative mt-8 max-w-[600px]">
              <label htmlFor="hero-case-search" className="sr-only">
                Buscar caso legal
              </label>
              <div
                className={`flex items-center rounded-2xl border bg-white p-2 shadow-[0_18px_45px_rgba(6,24,48,0.09)] transition-all duration-200 ${
                  isFocused
                    ? 'border-[#061830] ring-4 ring-[#061830]/10'
                    : 'border-[#DDE4EF]'
                }`}
              >
                <div className="pl-3.5 text-[#52627A]">
                  <Search className="h-5 w-5" />
                </div>
                <input
                  id="hero-case-search"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 180)}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="Busca: alimentos, sucesión, minuta, carta notarial..."
                  className="w-full bg-transparent px-3.5 py-3 text-[15px] font-medium text-[#061830] placeholder:text-[#8A97AB] focus:outline-none"
                />
                <a
                  href="#casos"
                  className="hidden shrink-0 items-center gap-1.5 rounded-xl bg-[#061830] px-5 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#0D2547] sm:inline-flex"
                >
                  Ver todos
                  <ArrowRight className="h-4 w-4 text-[#F2C230]" />
                </a>
              </div>

              {/* Instant Search Results */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute inset-x-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[#DDE4EF] bg-white shadow-[0_24px_60px_rgba(6,24,48,0.16)]">
                  {matchingCases.length > 0 ? (
                    <ul className="divide-y divide-[#EEF2F7]">
                      {matchingCases.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseDown={() => handleChoose(item)}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#F4F6FA]"
                          >
                            <div>
                              <span className="font-mono-label text-[11px] font-bold tracking-wider text-[#B57C05] uppercase">
                                {item.category}
                              </span>
                              <p className="text-[15px] font-bold text-[#061830]">
                                {item.title}
                              </p>
                              <p className="line-clamp-1 text-xs text-[#52627A]">
                                {item.summary}
                              </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#061830] px-3.5 py-1.5 text-xs font-bold text-white">
                              Elegir
                              <ArrowRight className="h-3.5 w-3.5 text-[#F2C230]" />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-5 text-center">
                      <p className="text-sm text-[#52627A]">
                        No aparece &ldquo;{searchQuery}&rdquo; con ese nombre exacto, pero podemos
                        atender tu consulta personalizada.
                      </p>
                      <button
                        type="button"
                        onMouseDown={() =>
                          handleChoose(LEGAL_CASES[LEGAL_CASES.length - 1])
                        }
                        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#061830] px-4 py-2 text-xs font-bold text-white"
                      >
                        Ir a consulta personalizada
                        <ArrowRight className="h-3.5 w-3.5 text-[#F2C230]" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Crisp Quick-Select Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono-label mr-1 text-[11px] font-semibold tracking-wider text-[#52627A] uppercase">
                  Frecuentes:
                </span>
                {quickCases.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="cursor-pointer rounded-full border border-[#DDE4EF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#061830] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#061830] hover:bg-[#061830] hover:text-white"
                  >
                    {item.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Signature Orbital Composition (inspired by Psyches AI) */}
          <div className="relative flex h-[430px] items-center justify-center sm:h-[520px] lg:col-span-5">
            {/* Rotating Dashed Navy Ring */}
            <div className="orb-ring-spin pointer-events-none absolute top-1/2 left-1/2 h-[350px] w-[350px] rounded-full border-2 border-dashed border-[#061830]/18 sm:h-[450px] sm:w-[450px]" />
            {/* Inner Architectural Ring */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[285px] w-[285px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#061830]/12 sm:h-[365px] sm:w-[365px]" />

            {/* Golden 7-Point Star Sparkles (echoing Cuyubamba Legal logo star) */}
            <div className="star-7 orb-float pointer-events-none absolute top-10 left-10 h-6 w-6 bg-[#D99F0C]" />
            <div className="star-7 orb-float-2 pointer-events-none absolute right-10 bottom-14 h-5 w-5 bg-[#F2C230]" />

            {/* Central Circular Real Photo: Palacio de Justicia */}
            <div className="relative h-[260px] w-[260px] overflow-hidden rounded-full border-[10px] border-white bg-[#061830] shadow-[0_30px_70px_rgba(6,24,48,0.18)] sm:h-[340px] sm:w-[340px]">
              <img
                src="/images/palacio-justicia.jpg"
                alt="Palacio de Justicia del Perú"
                className="photo-settle h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/40 via-transparent to-transparent" />
            </div>

            {/* Official Cuyubamba Legal Seal Medallion anchored at top-right */}
            <div className="orb-float-2 absolute top-4 right-2 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white p-1 shadow-[0_18px_40px_rgba(6,24,48,0.18)] sm:top-6 sm:right-4 sm:h-28 sm:w-28">
              <img
                src="/images/logo-cuyubamba.jpg"
                alt="Sello Cuyubamba Legal"
                className="h-full w-full rounded-full object-contain"
              />
            </div>

            {/* Floating Orbit Card 1 */}
            <div className="orb-float absolute top-14 left-0 flex items-center gap-3 rounded-2xl border border-[#DDE4EF] bg-white px-3.5 py-2.5 shadow-[0_16px_38px_rgba(6,24,48,0.12)] sm:left-0">
              <span className="font-mono-label flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061830] text-xs font-bold text-[#F2C230]">
                01
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#061830]">Alimentos sin planilla</p>
                <p className="text-[11px] text-[#52627A]">Exonerado de tasas judiciales</p>
              </div>
            </div>

            {/* Floating Orbit Card 2 */}
            <div className="orb-float-3 absolute bottom-6 left-2 flex items-center gap-3 rounded-2xl border border-[#DDE4EF] bg-white px-3.5 py-2.5 shadow-[0_16px_38px_rgba(6,24,48,0.12)] sm:left-4">
              <span className="font-mono-label flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99F0C] text-xs font-bold text-[#061830]">
                25
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#061830]">Todo el Perú</p>
                <p className="text-[11px] text-[#52627A]">Atención directa por WhatsApp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
