import { ArrowUpRight, Check, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CASE_CATEGORIES, CaseCategory, LEGAL_CASES, LegalCase } from '../data/cases';

interface CaseCatalogProps {
  selectedCaseId: string;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSelectCase: (legalCase: LegalCase) => void;
}

const FEATURED_DOORS: Array<{
  caseId: string;
  num: string;
  image: string;
  tagline: string;
}> = [
  {
    caseId: 'demanda-alimentos',
    num: '01',
    image: '/images/palacio-justicia.jpg',
    tagline: 'Hasta 60% de ingresos · Sin tasas judiciales',
  },
  {
    caseId: 'sucesion-intestada',
    num: '02',
    image: '/images/palacio-panoramica.jpg',
    tagline: 'Declaratoria de herederos e inscripción SUNARP',
  },
  {
    caseId: 'minuta-compraventa',
    num: '03',
    image: '/images/contrato.jpg',
    tagline: 'Compraventa segura con revisión registral',
  },
  {
    caseId: 'cartas-notariales',
    num: '04',
    image: '/images/mazo.jpg',
    tagline: 'Redacción jurídica con fecha cierta en 24h',
  },
];

export function CaseCatalog({
  selectedCaseId,
  searchQuery,
  onSearchQueryChange,
  onSelectCase,
}: CaseCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'Todos' | CaseCategory>('Todos');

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
      {/* SECTION A: Expanding Editorial Doors (Puertas Legales) */}
      <section id="especialidades" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE4EF] bg-white px-3.5 py-1.5 text-xs font-bold text-[#061830] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#D99F0C]" />
                Trámites más solicitados
              </div>
              <h2 className="font-display mt-4 text-[clamp(34px,4.4vw,62px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-[#061830]">
                Cuatro puertas directas
                <br />
                a tu <span className="text-[#0D3B7A]">solución legal.</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[16px] leading-relaxed text-[#52627A]">
              Pasa el cursor o haz clic en cualquiera de nuestras áreas principales para cargar el
              formulario con las preguntas exactas de tu caso.
            </p>
          </div>

          <div className="legal-doors mt-10">
            {FEATURED_DOORS.map((door) => {
              const found = LEGAL_CASES.find((c) => c.id === door.caseId);
              if (!found) return null;
              return (
                <button
                  key={door.caseId}
                  type="button"
                  onClick={() => onSelectCase(found)}
                  className="legal-door group cursor-pointer p-7 text-left text-white"
                >
                  <img src={door.image} alt={found.title} />
                  <span className="font-mono-label absolute top-6 left-6 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                    {door.num}
                  </span>
                  <span className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#F2C230] group-hover:text-[#061830]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  <div className="relative z-10 mt-auto">
                    <span className="font-mono-label text-[11px] font-bold tracking-[0.14em] text-[#F2C230] uppercase">
                      {found.category}
                    </span>
                    <h3 className="font-display mt-1.5 text-2xl leading-tight font-extrabold sm:text-3xl">
                      {found.shortTitle}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-white/85">
                      {door.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION B: Full Searchable Case Directory */}
      <section id="casos" className="border-t border-[#DDE4EF] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-label text-xs font-bold tracking-[0.18em] text-[#B57C05] uppercase">
                Directorio completo · 12 trámites
              </span>
              <h2 className="font-display mt-2 text-[clamp(30px,3.8vw,50px)] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#061830]">
                Elige tu caso para iniciar el formulario
              </h2>
            </div>

            <div className="relative w-full lg:w-[340px]">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#52627A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Buscar caso o palabra clave..."
                className="w-full rounded-full border border-[#DDE4EF] bg-[#F4F6FA] py-3 pr-5 pl-11 text-sm font-medium text-[#061830] placeholder:text-[#7E8DA3] focus:border-[#061830] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {CASE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-[13px] ${
                    isActive
                      ? 'bg-[#061830] text-white shadow-sm'
                      : 'border border-[#DDE4EF] bg-[#F4F6FA] text-[#35465E] hover:border-[#061830] hover:text-[#061830]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Clean Cards Grid */}
          {filteredCases.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCases.map((item) => {
                const isSelected = item.id === selectedCaseId;
                return (
                  <article
                    key={item.id}
                    onClick={() => onSelectCase(item)}
                    className={`group flex cursor-pointer flex-col justify-between rounded-[22px] border p-6 transition-all duration-200 ${
                      isSelected
                        ? 'border-[#061830] bg-[#F4F6FA] shadow-[0_14px_34px_rgba(6,24,48,0.1)]'
                        : 'border-[#DDE4EF] bg-white hover:-translate-y-0.5 hover:border-[#061830]/40 hover:shadow-[0_14px_34px_rgba(6,24,48,0.07)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label text-[11px] font-bold tracking-[0.12em] text-[#B57C05] uppercase">
                          {item.category}
                        </span>
                        {item.badge && (
                          <span className="rounded-full bg-[#FDF5DF] px-2.5 py-0.5 text-[11px] font-bold text-[#8A5D00]">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-3 text-[21px] leading-snug font-bold text-[#061830]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#52627A]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EEF2F7] pt-4">
                      <span className="font-mono-label text-[11px] font-semibold text-[#64748B]">
                        {item.estimatedTime}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          isSelected
                            ? 'text-[#061830]'
                            : 'text-[#061830] group-hover:text-[#B57C05]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4 text-[#D99F0C]" />
                            Seleccionado
                          </>
                        ) : (
                          <>
                            Llenar formulario
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-[#C7D2E2] bg-[#F4F6FA] p-10 text-center">
              <p className="font-display text-2xl font-bold text-[#061830]">
                No encontramos ese término exacto
              </p>
              <p className="mt-2 text-sm text-[#52627A]">
                Igual podemos ayudarte. Elige consulta personalizada y cuéntanos tu caso.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchQueryChange('');
                  setActiveCategory('Todos');
                  onSelectCase(LEGAL_CASES[LEGAL_CASES.length - 1]);
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#061830] px-6 py-3 text-sm font-bold text-white"
              >
                Ir a consulta personalizada
                <ArrowUpRight className="h-4 w-4 text-[#F2C230]" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
