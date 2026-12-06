import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

const POINTS = [
  { t: 'Te decimos la verdad', d: 'Si tu caso procede, qué pruebas necesitas y cuánto tarda, antes de empezar.' },
  { t: 'Todo el Perú', d: 'Demandas electrónicas, cartas notariales y SUNARP en las 25 regiones.' },
  { t: 'Trato directo', d: 'Hablas con el abogado por WhatsApp en cada avance de tu expediente.' },
];

export function TrustAndProcess() {
  const wa = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.founder}, vi la web de ${FIRM_CONFIG.brandName} y quiero consultar mi caso.`
  );

  return (
    <section id="edgard" className="scroll-mt-24 border-t border-[var(--line)] py-12 sm:py-16">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
        <img
          src="/images/edgard-familias-felices.jpg"
          alt="Edgard Cuyubamba con familias que atendió"
          className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_20%] md:aspect-[4/5]"
        />

        <div>
          <h2 className="font-serif-editorial text-[clamp(30px,4vw,44px)] leading-[1.05] font-semibold text-[var(--ink)]">
            Quién te va a atender
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink-2)]">
            <strong className="text-[var(--ink)]">{FIRM_CONFIG.founder}</strong> dirige Cuyubamba
            Legal con una regla simple: hablar claro, cobrar justo y defender cada caso como si fuera
            de su propia familia.
          </p>

          <ul className="mt-6 space-y-4">
            {POINTS.map((p) => (
              <li key={p.t} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--ink)]" />
                <div>
                  <p className="font-bold text-[var(--ink)]">{p.t}</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-2)]">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7 w-full px-6 py-3.5 text-sm sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Hablar con Edgard
          </a>
        </div>
      </div>
    </section>
  );
}
