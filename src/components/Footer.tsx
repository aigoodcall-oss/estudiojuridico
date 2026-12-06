import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

export function Footer() {
  const wa = buildWhatsAppUrl(`Hola ${FIRM_CONFIG.brandName}, quiero hacer una consulta legal.`);

  return (
    <>
      <footer className="border-t border-[var(--line)] bg-[var(--mist)] pt-10 pb-24 sm:pb-10">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 text-sm text-[var(--ink-2)] sm:grid-cols-3 sm:px-6">
          <div>
            <p className="font-serif-editorial text-xl font-bold text-[var(--ink)]">{FIRM_CONFIG.brandName}</p>
            <p className="mt-1">{FIRM_CONFIG.subtitle} · {FIRM_CONFIG.founder}</p>
          </div>
          <div>
            <p className="font-semibold text-[var(--ink)]">Horario</p>
            <p className="mt-1">{FIRM_CONFIG.schedule}</p>
            <p>{FIRM_CONFIG.location}</p>
          </div>
          <div>
            <p className="font-semibold text-[var(--ink)]">WhatsApp</p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-bold text-[var(--ink)] underline decoration-[var(--ink)] decoration-2 underline-offset-4">
              {FIRM_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-[1200px] px-4 text-xs text-[var(--muted)] sm:px-6">
          © {new Date().getFullYear()} {FIRM_CONFIG.brandName}. Información orientativa, sujeta a evaluación de cada caso.
        </p>
      </footer>

      {/* Botón flotante de WhatsApp (único elemento verde) */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#059669] px-4 py-3 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#047857]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
