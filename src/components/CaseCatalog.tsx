import { ArrowRight, Check, FileCheck2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CASE_CATEGORIES, CaseCategory, LEGAL_CASES, LegalCase } from '../data/cases';

interface CaseCatalogProps {
  selectedCaseId: string;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSelectCase: (legalCase: LegalCase) => void;
}

const CASE_REQUIREMENTS: Record<string, string[]> = {
  'demanda-alimentos': [
    'Partida de nacimiento del menor',
    'Copia de DNI del solicitante',
    'Dirección o referencia del demandado',
  ],
  'incumplimiento-redam': [
    'Sentencia judicial o acta de conciliación',
    'Número de expediente (si lo tienes)',
    'Detalle de meses impagos',
  ],
  'sucesion-intestada': [
    'Acta de defunción del causante',
    'Partidas de nacimiento / matrimonio de herederos',
    'Copia literal del inmueble o bienes (si aplica)',
  ],
  'minuta-compraventa': [
    'Copia literal actualizada de SUNARP',
    'DNI de compradores y vendedores',
    'PU / HR municipal del inmueble',
  ],
  'cartas-notariales': [
    'DNI del remitente',
    'Dirección exacta del destinatario',
    'Pruebas o contrato relacionado (si existe)',
  ],
  'aumento-reduccion-alimentos': [
    'Sentencia o acta de pensión vigente',
    'Sustento del cambio económico o gastos',
  ],
  divorcio: [
    'Partida de matrimonio (mín. 2 años para vía rápida)',
    'DNI de ambos cónyuges',
    'Actas de hijos o relación de bienes (si hay)',
  ],
  'tenencia-visitas': [
    'Partida de nacimiento del menor',
    'DNI del solicitante y datos del otro progenitor',
  ],
  'desalojo-inmobiliario': [
    'Título de propiedad o partida registral',
    'Contrato de alquiler o pruebas de ocupación',
  ],
  'defensa-penal': [
    'Citación fiscal/policial o denuncia (si existe)',
    'Relato cronológico y pruebas disponibles',
  ],
  'derecho-laboral': [
    'Boletas, contrato, recibos o pruebas de vínculo',
    'Fecha de ingreso y cese aproximado',
  ],
  'otro-caso': [
    'Solo tu DNI y una breve explicación del problema',
    'Te indicamos exactamente qué documentos conseguir',
  ],
};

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
    <section id="casos" className="bg-[#F7F6F2] py-16 lg:py-22">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#A87D16] uppercase">
              Buscador de casos y requisitos · Perú
            </span>
            <h2 className="font-serif-editorial mt-2 text-[clamp(30px,3.8vw,48px)] leading-[1.06] font-semibold text-[#061830]">
              Elige tu caso y revisa qué necesitas para empezar
            </h2>
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B596E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Filtrar: alimentos, herencia, minuta..."
              className="w-full rounded-xl border border-[#061830]/15 bg-white py-2.5 pr-4 pl-10 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CASE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-[#061830] text-white'
                    : 'border border-[#061830]/12 bg-white text-[#334155] hover:border-[#061830] hover:text-[#061830]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Cases Grid */}
        {filteredCases.length > 0 ? (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item) => {
              const isSelected = item.id === selectedCaseId;
              const reqs = CASE_REQUIREMENTS[item.id] || [];
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectCase(item)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#061830] bg-white shadow-[0_16px_38px_rgba(6,24,48,0.12)] ring-2 ring-[#C59624]/40'
                      : 'border-[#061830]/10 bg-white hover:-translate-y-0.5 hover:border-[#061830]/35 hover:shadow-[0_12px_28px_rgba(6,24,48,0.08)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-eyebrow text-[10.5px] font-semibold tracking-[0.14em] text-[#A87D16] uppercase">
                        {item.category}
                      </span>
                      {item.badge && (
                        <span className="rounded-md bg-[#061830] px-2 py-0.5 text-[10px] font-bold text-[#DEB545]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif-editorial mt-3 text-[24px] leading-snug font-semibold text-[#061830]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B596E]">
                      {item.summary}
                    </p>

                    {/* Real Requirements Checklist */}
                    {reqs.length > 0 && (
                      <div className="mt-4 rounded-xl bg-[#F7F6F2] p-3.5">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#061830]">
                          <FileCheck2 className="h-3.5 w-3.5 text-[#C59624]" />
                          Requisitos básicos:
                        </p>
                        <ul className="mt-1.5 space-y-1 text-[12px] text-[#4B596E]">
                          {reqs.map((r) => (
                            <li key={r} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C59624]" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#061830]/10 pt-4">
                    <span className="text-[11.5px] font-medium text-[#64748B]">
                      {item.estimatedTime}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#061830] group-hover:text-[#A87D16]">
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4 text-[#188F49]" />
                          Seleccionado
                        </>
                      ) : (
                        <>
                          Iniciar caso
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
          <div className="mt-7 rounded-2xl border border-dashed border-[#061830]/20 bg-white p-10 text-center">
            <p className="font-serif-editorial text-2xl font-semibold text-[#061830]">
              No encontramos ese término exacto
            </p>
            <p className="mt-2 text-sm text-[#4B596E]">
              Igual podemos ayudarte. Abre el formulario personalizado y cuéntanos por WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchQueryChange('');
                setActiveCategory('Todos');
                onSelectCase(LEGAL_CASES[LEGAL_CASES.length - 1]);
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#061830] px-5 py-3 text-xs font-bold text-white"
            >
              Abrir consulta personalizada
              <ArrowRight className="h-4 w-4 text-[#DEB545]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
