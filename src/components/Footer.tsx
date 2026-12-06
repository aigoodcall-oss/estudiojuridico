import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface FooterProps {
  onSelectCase: (legalCase: LegalCase) => void;
}

export function Footer({ onSelectCase }: FooterProps) {
  const directWhatsapp = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, deseo realizar una consulta legal.`
  );

  return (
    <>
      <footer className="border-t border-white/10 bg-[#061830] pt-14 pb-24 text-[#9BB3D4] sm:pb-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Official Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white p-1 shadow-md">
                  <img
                    src="/images/logo-cuyubamba.jpg"
                    alt="Cuyubamba Legal"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-white">
                    {FIRM_CONFIG.brandName}
                  </p>
                  <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#F2C230] uppercase">
                    {FIRM_CONFIG.subtitle} · {FIRM_CONFIG.shortBrand}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9BB3D4]">
                Asesoría y patrocinio jurídico claro, ágil y estratégico en todo el Perú. Selecciona
                tu caso y conversa directo con nuestro equipo por WhatsApp.
              </p>
              <div className="mt-5 space-y-2 text-xs text-[#9BB3D4]">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#F2C230]" />
                  {FIRM_CONFIG.location}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#F2C230]" />
                  {FIRM_CONFIG.schedule}
                </p>
              </div>
            </div>

            {/* Quick Cases */}
            <div className="md:col-span-4">
              <h4 className="font-mono-label text-xs font-bold tracking-[0.18em] text-[#F2C230] uppercase">
                Trámites principales
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LEGAL_CASES.slice(0, 6).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCase(item)}
                      className="cursor-pointer text-left text-white/85 transition-colors hover:text-[#F2C230]"
                    >
                      {item.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct WhatsApp */}
            <div className="md:col-span-3">
              <h4 className="font-mono-label text-xs font-bold tracking-[0.18em] text-[#F2C230] uppercase">
                Atención inmediata
              </h4>
              <p className="mt-4 text-sm text-[#9BB3D4]">
                ¿Prefieres escribirnos directamente por WhatsApp sin llenar el formulario?
              </p>
              <a
                href={directWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                Ir al WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6E86A8] sm:flex-row sm:pr-44">
            <p>
              © {new Date().getFullYear()} {FIRM_CONFIG.brandName} — {FIRM_CONFIG.subtitle}. Todos
              los derechos reservados.
            </p>
            <p>Información orientativa sujeta a evaluación particular de cada caso.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Pill */}
      <a
        href={directWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Cuyubamba Legal"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_34px_rgba(6,24,48,0.3)] transition-transform hover:scale-105 hover:bg-[#15803D]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Legal</span>
      </a>
    </>
  );
}
