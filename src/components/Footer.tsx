import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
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
      {/* Strong Closing Human CTA Banner */}
      <section className="bg-[#F7F6F2] py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#061830] text-white shadow-xl">
            <img
              src="/images/palacio-panoramica.jpg"
              alt="Palacio de Justicia del Perú"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#DEB545] uppercase">
                  Atención hoy en todo el Perú
                </span>
                <h2 className="font-serif-editorial mt-2 text-3xl font-semibold sm:text-4xl">
                  ¿Necesitas resolver tu caso legal esta semana?
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-white/80">
                  Escríbenos directamente al WhatsApp oficial de {FIRM_CONFIG.brandName} (
                  {FIRM_CONFIG.whatsappDisplay}) y recibe orientación clara sobre tus siguientes
                  pasos.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#188F49] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#13743B]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Escribir al WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean, Balanced Footer */}
      <footer className="bg-[#061830] pt-14 pb-24 text-white/75 sm:pb-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand */}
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
                  <p className="font-serif-editorial text-2xl font-bold text-white">
                    {FIRM_CONFIG.brandName}
                  </p>
                  <p className="font-mono-eyebrow text-[10px] tracking-[0.2em] text-[#DEB545] uppercase">
                    {FIRM_CONFIG.subtitle} · {FIRM_CONFIG.founder}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                Defensa jurídica clara y cercana en derecho de familia, sucesiones intestadas,
                minutas de compraventa, cartas notariales y litigios en todo el Perú.
              </p>
            </div>

            {/* Trámites */}
            <div className="md:col-span-4">
              <h4 className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#DEB545] uppercase">
                Trámites frecuentes
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 md:grid-cols-1">
                {LEGAL_CASES.slice(0, 5).map((item) => (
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

            {/* Contacto */}
            <div className="md:col-span-3">
              <h4 className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#DEB545] uppercase">
                Contacto directo
              </h4>
              <div className="mt-4 space-y-2.5 text-sm text-white/80">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-white hover:text-[#DEB545]"
                >
                  <Phone className="h-4 w-4 text-[#DEB545]" />
                  {FIRM_CONFIG.whatsappDisplay}
                </a>
                <p className="flex items-start gap-2 text-xs text-white/65">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DEB545]" />
                  {FIRM_CONFIG.location}
                </p>
                <p className="flex items-start gap-2 text-xs text-white/65">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#DEB545]" />
                  {FIRM_CONFIG.schedule}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:pr-44">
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
        aria-label="WhatsApp Cuyubamba Legal"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#188F49] px-4 py-3 text-xs font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#13743B]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
