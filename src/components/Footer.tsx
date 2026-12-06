import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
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
      {/* Editorial Split Closing Banner with Real Edgard Photo */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid overflow-hidden rounded-2xl bg-[#061830] text-white shadow-[0_28px_70px_rgba(6,24,48,0.2)] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#F5C531]" />
                <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.2em] text-[#F5C531] uppercase">
                  Atención hoy en todo el Perú
                </span>
              </div>
              <h2 className="font-serif-editorial mt-4 text-[clamp(30px,3.6vw,48px)] leading-[1.05] font-medium text-white">
                No dejes pasar más tiempo: protege hoy a tu familia y tu patrimonio.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
                Escríbenos directamente al WhatsApp oficial de{' '}
                <strong className="text-white">{FIRM_CONFIG.brandName}</strong> (
                {FIRM_CONFIG.whatsappDisplay}) y te orientamos paso a paso desde el primer mensaje.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#059669] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#047857]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Escribir al {FIRM_CONFIG.whatsappDisplay}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#calculadora"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-[#F5C531] hover:text-[#F5C531]"
                >
                  Calcular pensión
                </a>
              </div>
            </div>

            <div className="relative h-[280px] sm:h-[340px] lg:col-span-5 lg:h-auto lg:min-h-[360px]">
              <img
                src="/images/edgard-mototaxi.jpg"
                alt="Edgard Cuyubamba orientando a un trabajador peruano"
                className="absolute inset-0 h-full w-full object-cover object-[50%_28%]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#061830] via-[#061830]/25 to-transparent lg:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/60 via-transparent to-transparent lg:hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* Executive Footer */}
      <footer className="border-t border-white/10 bg-[#061830] pt-14 pb-24 text-white/75 sm:pb-14">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#E5A910]/50 bg-white p-1">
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
                  <p className="font-mono-eyebrow text-[10px] tracking-[0.2em] text-[#F5C531] uppercase">
                    {FIRM_CONFIG.subtitle} · {FIRM_CONFIG.founder}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                Estudio jurídico independiente especializado en derecho de familia, sucesiones
                intestadas, minutas de compraventa, cartas notariales y litigios en todo el Perú.
              </p>
            </div>

            {/* Trámites */}
            <div className="md:col-span-4">
              <h4 className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#F5C531] uppercase">
                Trámites principales
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LEGAL_CASES.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCase(item)}
                      className="cursor-pointer text-left text-white/80 transition-colors hover:text-[#F5C531]"
                    >
                      {item.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto */}
            <div className="md:col-span-3">
              <h4 className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#F5C531] uppercase">
                Contacto directo
              </h4>
              <div className="mt-4 space-y-2.5 text-sm text-white/80">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-white hover:text-[#F5C531]"
                >
                  <Phone className="h-4 w-4 text-[#F5C531]" />
                  {FIRM_CONFIG.whatsappDisplay}
                </a>
                <p className="flex items-start gap-2 text-xs text-white/65">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C531]" />
                  {FIRM_CONFIG.location}
                </p>
                <p className="flex items-start gap-2 text-xs text-white/65">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C531]" />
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
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#059669] px-4 py-3 text-xs font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#047857]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
