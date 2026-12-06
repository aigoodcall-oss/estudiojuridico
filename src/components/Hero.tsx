import { ArrowDown, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

export function Hero() {
  const wa = buildWhatsAppUrl(`Hola ${FIRM_CONFIG.brandName}, quiero hacer una consulta legal.`);

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[var(--hero-bg)] text-[var(--hero-fg)]"
    >
      {/* Foto de fondo (solo en la propuesta A) con zoom lento */}
      <div
        aria-hidden
        className="anim-kenburns absolute inset-0 -z-20 bg-cover bg-[position:70%_25%]"
        style={{ backgroundImage: 'var(--hero-photo)' }}
      />
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: 'var(--hero-veil)' }} />

      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-16 lg:grid-cols-[1fr_400px] lg:gap-14 lg:pt-20 lg:pb-24">
        <div>
          <div className="anim-rise flex items-center gap-3 lg:hidden" style={{ ['--d' as string]: 0 }}>
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-[var(--hero-line)]"
            />
            <div className="text-sm leading-tight">
              <p className="font-bold">Abog. Edgard Cuyubamba</p>
              <p className="text-[var(--hero-muted)]">Responde hoy por WhatsApp</p>
            </div>
          </div>

          <h1 className="font-serif-editorial mt-6 text-[clamp(42px,6.4vw,76px)] leading-[0.98] font-semibold tracking-[-0.015em] lg:mt-0">
            <span className="anim-rise block" style={{ ['--d' as string]: 1 }}>
              ¿Tienes un problema legal?
            </span>
            <span className="anim-rise block italic opacity-80" style={{ ['--d' as string]: 2 }}>
              Te ayudamos hoy.
            </span>
          </h1>

          <p
            className="anim-rise mt-5 max-w-[540px] text-[16.5px] leading-relaxed text-[var(--hero-muted)] sm:text-[18px]"
            style={{ ['--d' as string]: 3 }}
          >
            Alimentos, herencias, divorcios, minutas, cartas notariales y más. Escríbenos tu caso y un
            abogado te orienta el mismo día.
          </p>

          <div
            className="anim-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ ['--d' as string]: 4 }}
          >
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa btn-sheen px-8 py-4 text-[16px]">
              <MessageCircle className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="group inline-flex items-center justify-center gap-2 rounded-[0.85rem] border border-[var(--hero-line)] px-7 py-4 text-[16px] font-bold transition-colors hover:border-[var(--hero-fg)]"
            >
              Ver servicios
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <ul
            className="anim-rise mt-8 grid gap-2.5 text-sm text-[var(--hero-muted)] sm:flex sm:flex-wrap sm:gap-x-7"
            style={{ ['--d' as string]: 5 }}
          >
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 opacity-70" />
              {FIRM_CONFIG.schedule}
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 opacity-70" />
              Lima y las 25 regiones
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 opacity-70" />
              Consulta confidencial
            </li>
          </ul>
        </div>

        <figure className="hero-portrait relative hidden">
          <div className="anim-portrait overflow-hidden rounded-[24px] shadow-[0_40px_90px_rgba(0,0,0,0.35)]">
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption
            className="anim-rise absolute right-6 -bottom-5 left-6 flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 text-[#16181c] shadow-xl"
            style={{ ['--d' as string]: 7 }}
          >
            <div>
              <p className="text-sm font-bold">Abog. Edgard Cuyubamba</p>
              <p className="text-xs text-[#7a7f88]">Fundador · Cuyubamba Legal</p>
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
