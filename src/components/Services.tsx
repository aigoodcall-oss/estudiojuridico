import {
  ArrowRight,
  Baby,
  Briefcase,
  Calculator,
  CircleHelp,
  FileText,
  Gavel,
  HeartCrack,
  KeyRound,
  Landmark,
  LucideIcon,
  Mail,
  Scale,
  TriangleAlert,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface ServicesProps {
  onOpenCalculator: () => void;
}

/** Ícono + una sola línea clara por servicio. */
const META: Record<string, { icon: LucideIcon; line: string }> = {
  'demanda-alimentos': { icon: Baby, line: 'Aunque el padre no esté en planilla. Sin tasas judiciales.' },
  'incumplimiento-redam': { icon: TriangleAlert, line: 'Si ya no paga la pensión: REDAM y denuncia.' },
  'sucesion-intestada': { icon: Landmark, line: 'Herencia sin testamento, por notaría o juzgado.' },
  'minuta-compraventa': { icon: FileText, line: 'Compra o venta de casa, terreno o vehículo.' },
  'cartas-notariales': { icon: Mail, line: 'Cobros, desalojos y avisos con valor legal.' },
  'aumento-reduccion-alimentos': { icon: Scale, line: 'Subir, bajar o dejar de pagar una pensión.' },
  divorcio: { icon: HeartCrack, line: 'Rápido por mutuo acuerdo o por causal.' },
  'tenencia-visitas': { icon: Users, line: 'Custodia de tus hijos y régimen de visitas.' },
  'desalojo-inmobiliario': { icon: KeyRound, line: 'Recupera tu casa o local de inquilinos.' },
  'defensa-penal': { icon: Gavel, line: 'Te citaron o te denunciaron: te defendemos.' },
  'derecho-laboral': { icon: Briefcase, line: 'Despido, beneficios sociales y CTS impagos.' },
  'otro-caso': { icon: CircleHelp, line: '¿No está tu caso? Cuéntanos y te orientamos.' },
};

function waFor(c: LegalCase) {
  return buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, quiero consultar sobre: ${c.title}.\n\nMi nombre es: \nSoy de (ciudad): \nMi caso: `
  );
}

export function Services({ onOpenCalculator }: ServicesProps) {
  return (
    <section id="servicios" className="scroll-mt-20 bg-[var(--section)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="reveal-up max-w-[640px]">
          <h2 className="font-serif-editorial text-[clamp(34px,4.4vw,52px)] leading-[1.02] font-semibold text-[var(--ink)]">
            ¿En qué te ayudamos?
          </h2>
          <p className="mt-3 text-[16px] text-[var(--ink-2)]">
            Toca tu caso y se abre WhatsApp con tu consulta lista para enviar.
          </p>
        </div>

        <ul className="stagger mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {LEGAL_CASES.map((c, i) => {
            const meta = META[c.id] ?? { icon: CircleHelp, line: c.summary };
            const Icon = meta.icon;
            const isAlimentos = c.id === 'demanda-alimentos';
            return (
              <li key={c.id} className="flex flex-col" style={{ ['--i' as string]: i }}>
                <a
                  href={waFor(c)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-1 items-center gap-4 bg-white p-4 shadow-[0_2px_6px_rgba(6,24,48,0.06)] ring-1 ring-[var(--line)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(6,24,48,0.12)] hover:ring-[var(--accent)] sm:p-5 ${
                    isAlimentos ? 'rounded-t-2xl' : 'rounded-2xl'
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--icon-bg)] text-[var(--icon-fg)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16.5px] font-bold text-[var(--ink)]">{c.shortTitle}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-[var(--ink-2)]">
                      {meta.line}
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
                {isAlimentos && (
                  <button
                    type="button"
                    onClick={onOpenCalculator}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-b-2xl bg-[var(--accent)] px-4 py-2.5 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
                  >
                    <Calculator className="h-4 w-4" />
                    Calcula cuánto te corresponde
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
