import { ArrowRight, Check, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CASE_CATEGORIES, CaseCategory, LEGAL_CASES, LegalCase } from '../data/cases';

interface CaseCatalogProps {
  selectedCaseId: string;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSelectCase: (legalCase: LegalCase) => void;
}

const FLAGSHIP_IDS = [
  'demanda-alimentos',
  'sucesion-intestada',
  'minuta-compraventa',
  'cartas-notariales',
];

export function CaseCatalog({
  selectedCaseId,
  searchQuery,
  onSearchQueryChange,
  onSelectCase,
}: CaseCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'Todos' | CaseCategory>('Todos');

  const flagshipCases = useMemo(
    () =>
      FLAGSHIP_IDS.map((id) => LEGAL_CASES.find((c) => c.id === id)).filter(
        (c): c is LegalCase => Boolean(c)
      ),
    []
  );

  const filteredCases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEGAL_CASES.filter((item) => {
      const matchesCategory =
        activeCategory === 'Todos' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack =
        `${item.title} ${item.shortTitle} ${item.category} ${item.summary} ${item.legalNote} ${item.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      {/* SECTION 1: Editorial Flagship Specialties + Real Photography */}
      <section id="especialidades" className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Editorial Photography Stack */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C59624]" />
                <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#9E7516] uppercase">
                  Áreas de mayor demanda
                </span>
              </div>

              <h2 className="font-serif-editorial mt-4 text-[clamp(34px,4vw,54px)] leading-[1.05] font-medium text-[#061830]">
                Soluciones legales concretas en todo el Perú.
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4B596E]">
                En Cuyubamba Legal combinamos rigor procesal con atención ágil. Cada caso se evalúa
                con sustento en la legislación peruana vigente y trato directo con el abogado.
              </p>

              <div className="mt-8 grid grid-cols-12 gap-3">
                <div className="col-span-7 overflow-hidden bg-[#061830]">
                  <img
                    src="/images/partners-consultation.jpg"
                    alt="Abogados analizando expediente legal"
                    className="h-[260px] w-full object-cover"
                  />
                </div>
                <div className="col-span-5 overflow-hidden bg-[#061830]">
                  <img
                    src="/images/palacio-justicia.jpg"
                    alt="Palacio de Justicia del Perú"
                    className="h-[260px] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Right: Crisp Hairline Editorial List of 4 Flagship Services */}
            <div className="divide-y divide-[#061830]/12 border-t border-b border-[#061830]/12 lg:col-span-7">
              {flagshipCases.map((item, idx) => (
                <article
                  key={item.id}
                  onClick={() => onSelectCase(item)}
                  className="group cursor-pointer py-7 transition-colors hover:bg-white/60 sm:px-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex gap-5">
                      <span className="font-mono-eyebrow pt-1 text-xs font-semibold text-[#C59624]">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="font-mono-eyebrow text-[10.5px] font-medium tracking-[0.16em] text-[#4B596E] uppercase">
                          {item.category}
                        </span>
                        <h3 className="font-serif-editorial mt-1 text-[27px] leading-snug font-semibold text-[#061830] group-hover:text-[#9E7516]">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4B596E]">
                          {item.summary}
                        </p>
                        <p className="mt-3 text-xs font-medium text-[#061830]/80">
                          <span className="text-[#9E7516]">Base legal:</span> {item.legalNote}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start pt-1 text-xs font-semibold tracking-[0.12em] text-[#061830] uppercase transition-colors group-hover:text-[#9E7516]">
                      Iniciar
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Complete Searchable Case Directory (12 Cases) */}
      <section
        id="casos"
        className="border-t border-[#061830]/10 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C59624]" />
                <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#9E7516] uppercase">
                  Paso 01 · Directorio completo
                </span>
              </div>
              <h2 className="font-serif-editorial mt-3 text-[clamp(32px,4vw,52px)] leading-[1.06] font-medium text-[#061830]">
                Encuentra tu caso y abre tu ficha legal
              </h2>
            </div>

            {/* Clean Architectural Search Input */}
            <div className="relative w-full lg:w-[360px]">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#4B596E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Filtrar casos por palabra clave..."
                className="w-full border border-[#061830]/20 bg-[#F7F6F2] py-3 pr-4 pl-11 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Underline Category Tabs */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#061830]/12">
            {CASE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer border-b-2 pb-3 text-[13px] font-semibold tracking-[0.03em] transition-colors ${
                    isActive
                      ? 'border-[#C59624] text-[#061830]'
                      : 'border-transparent text-[#64748B] hover:text-[#061830]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Architectural 1px-Bordered Grid */}
          {filteredCases.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCases.map((item) => {
                const isSelected = item.id === selectedCaseId;
                return (
                  <article
                    key={item.id}
                    onClick={() => onSelectCase(item)}
                    className={`group flex cursor-pointer flex-col justify-between border p-6 transition-all duration-200 ${
                      isSelected
                        ? 'border-[#061830] bg-[#F7F6F2] shadow-[0_12px_30px_rgba(6,24,48,0.08)]'
                        : 'border-[#061830]/12 bg-white hover:border-[#C59624] hover:shadow-[0_10px_28px_rgba(6,24,48,0.06)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-eyebrow text-[10.5px] font-medium tracking-[0.16em] text-[#9E7516] uppercase">
                          {item.category}
                        </span>
                        {item.badge && (
                          <span className="border border-[#C59624]/40 bg-[#C59624]/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#7F5D0F] uppercase">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif-editorial mt-3 text-[24px] leading-snug font-semibold text-[#061830]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B596E]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#061830]/10 pt-4">
                      <span className="font-mono-eyebrow text-[10.5px] text-[#64748B]">
                        {item.estimatedTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.1em] text-[#061830] uppercase group-hover:text-[#9E7516]">
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#C59624]" />
                            Seleccionado
                          </>
                        ) : (
                          <>
                            Elegir caso
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </>
                        )}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 border border-dashed border-[#061830]/25 bg-[#F7F6F2] p-10 text-center">
              <p className="font-serif-editorial text-2xl font-semibold text-[#061830]">
                No encontramos ese término exacto en el directorio
              </p>
              <p className="mt-2 text-sm text-[#4B596E]">
                Selecciona nuestra opción de consulta legal personalizada y cuéntanos tu caso por
                WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchQueryChange('');
                  setActiveCategory('Todos');
                  onSelectCase(LEGAL_CASES[LEGAL_CASES.length - 1]);
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#061830] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase"
              >
                Abrir consulta personalizada
                <ArrowRight className="h-4 w-4 text-[#DEB545]" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
