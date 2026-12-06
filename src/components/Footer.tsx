import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface FooterProps {
  onSelectCase: (legalCase: LegalCase) => void;
}

export function Footer({ onSelectCase }: FooterProps) {
  const directWhatsapp = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName} Estudio Jurídico, deseo realizar una consulta legal.`
  );

  return (
    <>
      <footer className="border-t border-white/10 bg-[#061830] pt-16 pb-24 text-white/70 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Official Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#C59624]/50 bg-white p-1">
                  <img
                    src="/images/logo-cuyubamba.jpg"
                    alt="Cuyubamba Legal"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif-editorial text-2xl font-semibold text-white">
                    {FIRM_CONFIG.brandName}
                  </p>
                  <p className="font-mono-eyebrow text-[10px] tracking-[0.22em] text-[#DEB545] uppercase">
                    {FIRM_CONFIG.subtitle} · Perú
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
                Estudio jurídico independiente especializado en derecho de familia, sucesiones,
                contratos, cartas notariales y litigios civiles y penales en todo el Perú.
              </p>
              <div className="mt-5 space-y-2 text-xs text-white/65">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#DEB545]" />
                  {FIRM_CONFIG.location}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#DEB545]" />
                  {FIRM_CONFIG.schedule}
                </p>
              </div>
            </div>

            {/* Quick Cases */}
            <div className="md:col-span-4">
              <h4 className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#DEB545] uppercase">
                Trámites principales
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LEGAL_CASES.slice(0, 6).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCase(item)}
                      className="cursor-pointer text-left text-white/80 transition-colors hover:text-[#DEB545]"
                    >
                      {item.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-3">
              <h4 className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#DEB545] uppercase">
                Contacto directo
              </h4>
              <p className="mt-4 text-sm text-white/65">
                ¿Prefieres escribirnos directamente sin llenar el formulario?
              </p>
              <a
                href={directWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#188F49] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#13743B]"
              >
                <MessageCircle className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:pr-44">
            <p>
              © {new Date().getFullYear()} {FIRM_CONFIG.brandName} — {FIRM_CONFIG.subtitle}. Todos
              los derechos reservados.
            </p>
            <p>Información orientativa sujeta a evaluación jurídica particular de cada caso.</p>
          </div>
        </div>
      </footer>

      {/* Discreet Floating WhatsApp Action */}
      <a
        href={directWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Cuyubamba Legal"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 border border-white/15 bg-[#188F49] px-4 py-3 text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-[0_14px_34px_rgba(6,24,48,0.35)] transition-colors hover:bg-[#13743B]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
