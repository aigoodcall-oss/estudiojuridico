import { ArrowRight, MapPin, MessageCircle, Scale, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

const GALLERY = [
  {
    src: '/images/edgard-familias-felices.jpg',
    alt: 'Edgard Cuyubamba junto a madres y familias peruanas',
    label: 'Derecho de Familia',
    caption: 'Acompañamiento real junto a madres y familias peruanas.',
    position: 'object-[50%_18%]',
  },
  {
    src: '/images/edgard-calle.jpg',
    alt: 'Edgard Cuyubamba explicando documentos legales en el barrio',
    label: 'Orientación Clara',
    caption: 'Explicamos tus derechos sin tecnicismos ni rodeos.',
    position: 'object-[50%_20%]',
  },
  {
    src: '/images/edgard-pareja.jpg',
    alt: 'Edgard Cuyubamba revisando expedientes con vecinos',
    label: 'Trato Directo',
    caption: 'Revisión personal de documentos y estrategia legal.',
    position: 'object-[50%_28%]',
  },
];

interface TrustAndProcessProps {
  onStart: () => void;
}

export function TrustAndProcess({ onStart }: TrustAndProcessProps) {
  const directWa = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.founder}, vi la web de ${FIRM_CONFIG.brandName} y quiero consultar mi caso.`
  );

  return (
    <section id="edgard" className="border-t border-[#061830]/10 bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Editorial Intro Row */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E5A910]" />
              <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.2em] text-[#8C6200] uppercase">
                Conoce al equipo · Con Cuyubamba, todos ganan
              </span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,4vw,52px)] leading-[1.04] font-semibold text-[#061830]">
              Abogados en la calle, cerca de la gente y presentes en todo el Perú.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#4A586D]">
              <strong className="font-semibold text-[#061830]">{FIRM_CONFIG.founder}</strong> lidera{' '}
              <strong className="font-semibold text-[#061830]">Cuyubamba Legal</strong> con una
              regla simple: hablar claro, cobrar justo y defender cada expediente como si fuera de
              nuestra propia familia.
            </p>
          </div>
        </div>

        {/* Properly Framed 3-Column Portrait Magazine Spread (Zero Cropped Faces!) */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {GALLERY.map((photo) => (
            <figure
              key={photo.src}
              className="group relative overflow-hidden rounded-2xl bg-[#061830] shadow-[0_18px_45px_rgba(6,24,48,0.12)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`editorial-photo h-full w-full object-cover ${photo.position}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/90 via-[#061830]/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="font-mono-eyebrow text-[10px] font-semibold tracking-[0.18em] text-[#E5A910] uppercase">
                  {photo.label}
                </span>
                <p className="mt-1 text-sm leading-snug font-medium text-white/95">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 3 Concrete Pillars + Direct WhatsApp CTA */}
        <div className="mt-10 grid gap-5 border-t border-[#061830]/10 pt-8 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#8C6200]">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#061830]">Diagnóstico honesto</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4A586D]">
                Te decimos si tu caso procede, qué pruebas necesitas y cuánto tarda realmente antes
                de iniciar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#8C6200]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#061830]">25 regiones vía SINOE</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4A586D]">
                Presentamos demandas electrónicas, cartas notariales y trámites en SUNARP en todo
                el Perú.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#8C6200]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#061830]">Seguimiento directo</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4A586D]">
                Comunicación directa por WhatsApp ({FIRM_CONFIG.whatsappDisplay}) en cada avance de
                tu expediente.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={onStart}
            className="btn-gold btn-sheen cursor-pointer px-6 py-3.5 text-sm"
          >
            Contarle mi caso a Edgard
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#061830] underline decoration-[#E5A910] decoration-2 underline-offset-4 hover:text-[#8C6200]"
          >
            <MessageCircle className="h-4 w-4 text-[#8C6200]" />
            o escríbele directo al {FIRM_CONFIG.whatsappDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
