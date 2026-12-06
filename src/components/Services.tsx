import { Calculator, ChevronDown, Clock, MessageCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';
import { CASE_CATEGORIES, CaseCategory, LEGAL_CASES, LegalCase } from '../data/cases';

interface ServicesProps {
  onOpenCalculator: () => void;
}

const REQUIREMENTS: Record<string, string[]> = {
  'demanda-alimentos': [
    'Partida de nacimiento del menor',
    'Copia de tu DNI',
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
    'Copia literal del inmueble (si aplica)',
  ],
  'minuta-compraventa': [
    'Copia literal actualizada de SUNARP',
    'DNI de compradores y vendedores',
    'PU / HR municipal del inmueble',
  ],
  'cartas-notariales': [
    'DNI del remitente',
    'Dirección exacta del destinatario',
    'Contrato o pruebas relacionadas (si existen)',
  ],
  'aumento-reduccion-alimentos': [
    'Sentencia o acta de pensión vigente',
    'Sustento del cambio económico o de gastos',
  ],
  divorcio: [
    'Partida de matrimonio',
    'DNI de ambos cónyuges',
    'Actas de hijos o relación de bienes (si hay)',
  ],
  'tenencia-visitas': ['Partida de nacimiento del menor', 'Tu DNI y datos del otro progenitor'],
  'desalojo-inmobiliario': [
    'Título de propiedad o partida registral',
    'Contrato de alquiler o pruebas de ocupación',
  ],
  'defensa-penal': [
    'Citación fiscal/policial o denuncia (si existe)',
    'Relato de los hechos y pruebas',
  ],
  'derecho-laboral': [
    'Boletas, contrato o pruebas de vínculo',
    'Fecha de ingreso y de cese',
  ],
  'otro-caso': ['Solo tu DNI y una breve explicación', 'Te decimos qué documentos conseguir'],
};

function waFor(c: LegalCase) {
  return buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, quiero consultar sobre: ${c.title}.\n\nMi nombre es: \nSoy de (ciudad): \nMi caso: `
  );
}

export function Services({ onOpenCalculator }: ServicesProps) {
  const [cat, setCat] = useState<'Todos' | CaseCategory>('Todos');

  const list = useMemo(
    () => LEGAL_CASES.filter((c) => cat === 'Todos' || c.category === cat),
    [cat]
  );

  return (
    <section id="servicios" className="scroll-mt-24 border-t border-[var(--line)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif-editorial text-[clamp(30px,4vw,46px)] leading-[1.05] font-semibold text-[var(--ink)]">
            ¿En qué te ayudamos?
          </h2>
          <p className="text-sm text-[var(--ink-2)]">
            Elige tu caso y escríbenos. Te respondemos hoy.
          </p>
        </div>

        {/* Filtro por tema: fila deslizable en móvil */}
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {CASE_CATEGORIES.map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
                    : 'border-[var(--line-strong)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => {
            const reqs = REQUIREMENTS[c.id] || [];
            const isAlimentos = c.id === 'demanda-alimentos';
            return (
              <li
                key={c.id}
                className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 transition-shadow hover:shadow-[0_14px_36px_rgba(6,24,48,0.08)] sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--muted)]">{c.category}</span>
                  {c.badge && (
                    <span className="rounded-full bg-[var(--mist)] px-2.5 py-0.5 font-semibold text-[var(--ink-2)]">
                      {c.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-editorial mt-2 text-[24px] leading-tight font-semibold text-[var(--ink)]">
                  {c.shortTitle}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-2)]">{c.summary}</p>

                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-2)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--muted)]" />
                  {c.estimatedTime}
                </p>

                {reqs.length > 0 && (
                  <details className="group mt-4 border-t border-[var(--line)] pt-3 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-[var(--ink)]">
                      ¿Qué documentos necesito?
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-2.5 space-y-1.5">
                      {reqs.map((r) => (
                        <li key={r} className="flex gap-2 text-[13px] text-[var(--ink-2)]">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href={waFor(c)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full px-5 py-3 text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Consultar este caso
                  </a>
                  {isAlimentos && (
                    <button
                      type="button"
                      onClick={onOpenCalculator}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[0.85rem] border border-[var(--line-strong)] px-5 py-2.5 text-[13px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                    >
                      <Calculator className="h-4 w-4" />
                      Calcular cuánto me corresponde
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
