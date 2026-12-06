import { ArrowRight, CheckCircle2, Clock, FileCheck2, Scale, Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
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
  const [previewCaseId, setPreviewCaseId] = useState<string>(selectedCaseId);
  const dossierRef = useRef<HTMLElement>(null);

  const previewCase = (id: string) => {
    setPreviewCaseId(id);
    // En móvil la ficha queda debajo de la lista: llevamos al usuario hasta ella
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  };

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

  const activePreviewCase = useMemo(() => {
    return (
      filteredCases.find((c) => c.id === previewCaseId) ||
      filteredCases[0] ||
      LEGAL_CASES[0]
    );
  }, [filteredCases, previewCaseId]);

  const activeReqs = CASE_REQUIREMENTS[activePreviewCase.id] || [];

  return (
    <section
      id="casos"
      className="border-t border-[#061830]/10 bg-[#F8FAFC] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E5A910]" />
              <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#8C6200] uppercase">
                Paso 1 · Elige tu caso
              </span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,3.8vw,50px)] leading-[1.05] font-semibold text-[#061830]">
              ¿Qué necesitas resolver? Toca tu caso y mira qué documentos llevar.
            </h2>
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#4A586D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Filtrar: alimentos, herencia, minuta..."
              className="w-full rounded-xl border border-[#061830]/15 bg-white py-3 pr-4 pl-11 text-sm font-medium text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
            />
          </div>
        </div>

        {/* Clean Underline Category Tabs */}
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#061830]/12">
          {CASE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer border-b-2 pb-3 text-[13px] font-bold transition-colors ${
                  isActive
                    ? 'border-[#E5A910] text-[#061830]'
                    : 'border-transparent text-[#64748B] hover:text-[#061830]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Master-Detail Split Explorer */}
        {filteredCases.length > 0 ? (
          <div className="mt-8 grid items-start gap-7 lg:grid-cols-12">
            {/* Left: Crisp Compact Case Selector List */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {filteredCases.map((item) => {
                const isPreview = item.id === activePreviewCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => previewCase(item.id)}
                    className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-4.5 text-left transition-all duration-200 ${
                      isPreview
                        ? 'border-[#061830] bg-[#061830] text-white shadow-[0_14px_32px_rgba(6,24,48,0.18)]'
                        : 'border-[#061830]/10 bg-white text-[#061830] hover:border-[#E5A910] hover:shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-eyebrow text-[10px] font-semibold tracking-[0.14em] uppercase ${
                            isPreview ? 'text-[#E5A910]' : 'text-[#8C6200]'
                          }`}
                        >
                          {item.category}
                        </span>
                        {item.badge && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase ${
                              isPreview
                                ? 'bg-[#E5A910]/20 text-[#E5A910]'
                                : 'bg-[#F8FAFC] text-[#061830]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3
                        className={`font-serif-editorial mt-1.5 text-[21px] leading-snug font-semibold ${
                          isPreview ? 'text-white' : 'text-[#061830]'
                        }`}
                      >
                        {item.shortTitle}
                      </h3>
                    </div>

                    <div
                      className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] ${
                        isPreview
                          ? 'border-white/12 text-white/75'
                          : 'border-[#061830]/8 text-[#64748B]'
                      }`}
                    >
                      <span>{item.estimatedTime}</span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 ${
                          isPreview ? 'text-[#E5A910]' : 'text-[#061830]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Live Legal Case Dossier */}
            <aside ref={dossierRef} className="scroll-mt-24 rounded-2xl border border-[#061830]/12 bg-white p-6 shadow-[0_22px_55px_rgba(6,24,48,0.09)] sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-eyebrow text-[10.5px] font-semibold tracking-[0.16em] text-[#8C6200] uppercase">
                  Ficha del trámite · {activePreviewCase.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#061830]">
                  <Clock className="h-3 w-3 text-[#E5A910]" />
                  {activePreviewCase.estimatedTime}
                </span>
              </div>

              <h3 className="font-serif-editorial mt-3 text-3xl leading-tight font-semibold text-[#061830]">
                {activePreviewCase.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4A586D]">
                {activePreviewCase.summary}
              </p>

              {/* Legal Basis */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E5A910]/30 bg-[#F8FAFC] p-3.5">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6200]" />
                <p className="text-xs leading-relaxed font-medium text-[#061830]">
                  {activePreviewCase.legalNote}
                </p>
              </div>

              {/* Requirements Checklist */}
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#061830] uppercase">
                  <FileCheck2 className="h-4 w-4 text-[#E5A910]" />
                  Requisitos básicos en el Perú
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeReqs.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6200]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA */}
              <button
                type="button"
                onClick={() => onSelectCase(activePreviewCase)}
                className="btn-gold mt-7 w-full cursor-pointer px-6 py-4 text-sm"
              >
                Continuar con este caso · Paso 2
                <ArrowRight className="h-4 w-4" />
              </button>
            </aside>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#061830]/20 bg-white p-10 text-center">
            <p className="font-serif-editorial text-2xl font-semibold text-[#061830]">
              No encontramos ese término exacto
            </p>
            <p className="mt-2 text-sm text-[#4A586D]">
              Igual podemos ayudarte. Abre el formulario personalizado y cuéntanos tu caso.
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
              <ArrowRight className="h-4 w-4 text-[#E5A910]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
