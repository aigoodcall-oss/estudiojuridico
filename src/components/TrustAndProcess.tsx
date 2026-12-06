import { CheckCircle2, MapPin, MessageCircle, Scale } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

export function TrustAndProcess() {
  const directWa = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.founder}, vi la página de ${FIRM_CONFIG.brandName} y quisiera consultar mi caso.`
  );

  return (
    <section id="edgard" className="border-t border-[#061830]/10 bg-white py-16 lg:py-22">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Editorial Photo Grid of Edgard Cuyubamba with Peruvian Families */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-6">
            <div className="space-y-3.5">
              <div className="overflow-hidden rounded-2xl bg-[#061830] shadow-md">
                <img
                  src="/images/edgard-familias-felices.jpg"
                  alt="Edgard Cuyubamba junto a madres y familias peruanas"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-2xl bg-[#061830] shadow-md">
                <img
                  src="/images/edgard-mototaxi.jpg"
                  alt="Edgard Cuyubamba orientando a un trabajador independiente en Lima"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-3.5 pt-6">
              <div className="overflow-hidden rounded-2xl bg-[#061830] shadow-md">
                <img
                  src="/images/edgard-pareja.jpg"
                  alt="Edgard Cuyubamba revisando documentos legales con una pareja"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-2xl bg-[#061830] shadow-md">
                <img
                  src="/images/edgard-calle.jpg"
                  alt="Edgard Cuyubamba explicando derechos a una familia peruana"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Human Story & Real Commitments */}
          <div className="lg:col-span-6">
            <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#A87D16] uppercase">
              Abogados cercanos · Con Cuyubamba, todos ganan
            </span>

            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,3.8vw,50px)] leading-[1.06] font-semibold text-[#061830]">
              No somos un estudio lejano: estamos del lado de las familias peruanas.
            </h2>

            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4B596E]">
              Sabemos que enfrentar una demanda de alimentos, una herencia trabada o un problema con
              una propiedad genera estrés. Por eso{' '}
              <strong className="font-semibold text-[#061830]">{FIRM_CONFIG.founder}</strong> y el
              equipo de <strong className="font-semibold text-[#061830]">Cuyubamba Legal</strong>{' '}
              te explican todo en español claro, sin letras pequeñas y con seguimiento real por
              WhatsApp.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-[#061830]/10 bg-[#F7F6F2] p-4">
                <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#C59624]" />
                <div>
                  <h3 className="text-sm font-bold text-[#061830]">
                    Te decimos la verdad desde el primer día
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B596E]">
                    Evaluamos si tu caso procede, qué documentos necesitas y cuánto tarda realmente
                    antes de que gastes un sol.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#061830]/10 bg-[#F7F6F2] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C59624]" />
                <div>
                  <h3 className="text-sm font-bold text-[#061830]">
                    Atención en Lima y las 25 regiones del Perú
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B596E]">
                    Trabajamos con Mesa de Partes Electrónica (SINOE) del Poder Judicial, notarías y
                    SUNARP para acompañarte estés donde estés.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#061830]/10 bg-[#F7F6F2] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#188F49]" />
                <div>
                  <h3 className="text-sm font-bold text-[#061830]">
                    Comunicación directa por WhatsApp ({FIRM_CONFIG.whatsappDisplay})
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B596E]">
                    Sin centralitas telefónicas ni citas perdidas. Envías tu ficha y recibes
                    orientación directa el mismo día.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#061830] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0C2342]"
              >
                <MessageCircle className="h-4 w-4 text-[#DEB545]" />
                Hablar ahora con Edgard Cuyubamba
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
