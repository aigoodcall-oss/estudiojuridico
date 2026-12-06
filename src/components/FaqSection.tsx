import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';
import { FAQ_ITEMS } from '../data/cases';

export function FaqSection() {
  const wa = buildWhatsAppUrl(`Hola ${FIRM_CONFIG.brandName}, tengo una duda legal: `);

  return (
    <section id="preguntas" className="scroll-mt-24 border-t border-[var(--line)] py-12 sm:py-16">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <h2 className="font-serif-editorial text-[clamp(30px,4vw,44px)] leading-[1.05] font-semibold text-[var(--ink)]">
          Preguntas frecuentes
        </h2>

        <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15.5px] font-semibold text-[var(--ink)]">
                {item.q}
                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 pr-6 text-[14.5px] leading-relaxed text-[var(--ink-2)]">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl bg-[var(--mist)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] font-semibold text-[var(--ink)]">¿No está tu duda? Pregúntanos directo.</p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full px-5 py-3 text-sm sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
