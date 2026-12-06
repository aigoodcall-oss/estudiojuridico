import { ArrowDown, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

export function Hero() {
  const wa = buildWhatsAppUrl(`Hola ${FIRM_CONFIG.brandName}, quiero hacer una consulta legal.`);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[var(--navy)] text-white"
      style={{
        backgroundImage:
          'radial-gradient(900px 500px at 85% 20%, rgba(60, 100, 160, 0.35), transparent 60%), radial-gradient(700px 400px at 0% 100%, rgba(18, 51, 97, 0.6), transparent 60%)',
      }}
    >
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_400px] lg:gap-14 lg:pt-16 lg:pb-20">
        <div>
          {/* En móvil, la cara de Edgard va aquí en pequeño */}
          <div className="flex items-center gap-3 lg:hidden">
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-white/30"
            />
            <div className="text-sm leading-tight">
              <p className="font-bold">Abog. Edgard Cuyubamba</p>
              <p className="text-white/65">Responde hoy por WhatsApp</p>
            </div>
          </div>

          <h1 className="font-serif-editorial mt-6 text-[clamp(40px,6.2vw,70px)] leading-[1.0] font-semibold tracking-[-0.01em] lg:mt-0">
            ¿Tienes un problema legal?
            <span className="block text-white/60">Te ayudamos hoy.</span>
          </h1>

          <p className="mt-5 max-w-[540px] text-[16.5px] leading-relaxed text-white/80 sm:text-[18px]">
            Alimentos, herencias, divorcios, minutas, cartas notariales y más. Escríbenos tu caso y un
            abogado te orienta el mismo día.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa btn-sheen px-8 py-4 text-[16px]"
            >
              <MessageCircle className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-[0.85rem] border border-white/30 px-7 py-4 text-[16px] font-bold text-white transition-colors hover:border-white hover:bg-white/5"
            >
              Ver servicios
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 grid gap-2.5 text-sm text-white/75 sm:flex sm:flex-wrap sm:gap-x-7">
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-white/50" />
              {FIRM_CONFIG.schedule}
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-white/50" />
              Lima y las 25 regiones
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white/50" />
              Consulta confidencial
            </li>
          </ul>
        </div>

        <figure className="relative hidden lg:block">
          <div className="overflow-hidden rounded-[24px] shadow-[0_40px_90px_rgba(0,0,0,0.5)] ring-1 ring-white/15">
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="absolute -bottom-5 left-6 right-6 flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 text-[var(--ink)] shadow-xl">
            <div>
              <p className="text-sm font-bold">Abog. Edgard Cuyubamba</p>
              <p className="text-xs text-[var(--muted)]">Fundador · Cuyubamba Legal</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--wa-dark)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--wa)]" />
              Atiende hoy
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
