import { ArrowRight, Calculator, ClipboardList } from 'lucide-react';
import { CSSProperties, useState } from 'react';
import { LEGAL_CASES, LegalCase } from '../data/cases';
import { FALLBACK_STYLE, SERVICE_STYLE } from '../data/serviceStyle';
import { ServiceSurvey } from './ServiceSurvey';

interface ServicesProps {
  onOpenCalculator: () => void;
}

export function Services({ onOpenCalculator }: ServicesProps) {
  const [active, setActive] = useState<LegalCase | null>(null);

  return (
    <section id="servicios" className="scroll-mt-20 bg-[var(--section)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="reveal-up max-w-[680px]">
          <h2 className="font-serif-editorial text-[clamp(34px,4.4vw,52px)] leading-[1.02] font-semibold text-[var(--ink)]">
            ¿En qué te ayudamos?
          </h2>
          <p className="mt-3 text-[16px] text-[var(--ink-2)]">
            Elige tu caso, responde 3 preguntas rápidas y te llevamos a WhatsApp con todo listo. Así
            el abogado te responde más rápido.
          </p>
        </div>

        <ul className="stagger mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {LEGAL_CASES.map((c, i) => {
            const s = SERVICE_STYLE[c.id] ?? FALLBACK_STYLE;
            const Icon = s.icon;
            const isAlimentos = c.id === 'demanda-alimentos';
            return (
              <li
                key={c.id}
                style={{ ['--i' as string]: i, ['--svc' as string]: s.color } as CSSProperties}
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(0,0,0,0.14)]"
              >
                <button
                  type="button"
                  onClick={() => setActive(c)}
                  className="flex flex-1 cursor-pointer flex-col text-left"
                  aria-label={`Consultar sobre ${c.shortTitle}`}
                >
                  {/* Foto con el color del servicio */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={s.photo}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ objectPosition: s.focus ?? '50% 50%' }}
                    />
                    <div
                      className="absolute inset-0 opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-35"
                      style={{ background: `linear-gradient(180deg, transparent 30%, ${s.color})` }}
                    />
                    <span
                      className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      style={{ background: s.color }}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.9} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[18px] font-bold text-[var(--ink)]">{c.shortTitle}</h3>
                    <p className="mt-1 text-[14px] leading-snug text-[var(--ink-2)]">{s.line}</p>

                    <span
                      className="mt-4 inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-[13px] font-bold text-white transition-all duration-300 group-hover:gap-3"
                      style={{ background: s.color }}
                    >
                      <ClipboardList className="h-4 w-4" />
                      Responder y consultar
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {isAlimentos && (
                  <button
                    type="button"
                    onClick={onOpenCalculator}
                    className="flex cursor-pointer items-center justify-center gap-2 border-t border-black/5 px-4 py-3 text-[13px] font-bold transition-colors hover:bg-black/[0.03]"
                    style={{ color: s.color }}
                  >
                    <Calculator className="h-4 w-4" />
                    Calcula cuánto te corresponde
                  </button>
                )}

                {/* Franja de color del servicio */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: s.color }} />
              </li>
            );
          })}
        </ul>
      </div>

      {active && <ServiceSurvey legalCase={active} onClose={() => setActive(null)} />}
    </section>
  );
}
