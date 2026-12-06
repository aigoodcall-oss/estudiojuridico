import { ArrowDown, Clock, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

export function Hero() {
  const wa = buildWhatsAppUrl(`Hola ${FIRM_CONFIG.brandName}, quiero hacer una consulta legal.`);

  return (
    <section id="inicio" className="mx-auto max-w-[1200px] px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:pt-14 lg:pb-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div>
          {/* En móvil, la cara de Edgard va aquí en pequeño */}
          <div className="flex items-center gap-3 lg:hidden">
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="h-12 w-12 rounded-full object-cover object-top"
            />
            <div className="text-sm leading-tight">
              <p className="font-bold text-[var(--ink)]">Abog. Edgard Cuyubamba</p>
              <p className="text-[var(--muted)]">Responde hoy por WhatsApp</p>
            </div>
          </div>

          <h1 className="font-serif-editorial mt-5 text-[clamp(36px,6vw,64px)] leading-[1.02] font-semibold tracking-[-0.01em] text-[var(--ink)] lg:mt-0">
            ¿Tienes un problema legal? Te ayudamos hoy.
          </h1>

          <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-[var(--ink-2)] sm:text-[17px]">
            Alimentos, herencias, divorcios, minutas, cartas notariales y más. Escríbenos tu caso y
            un abogado te orienta el mismo día.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-sheen px-7 py-4 text-[15px]"
            >
              <MessageCircle className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-[0.85rem] border border-[var(--line-strong)] px-6 py-4 text-[15px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              Ver servicios
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-7 flex flex-col gap-2 text-sm text-[var(--ink-2)] sm:flex-row sm:flex-wrap sm:gap-x-6">
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[var(--muted)]" />
              {FIRM_CONFIG.schedule}
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--muted)]" />
              Lima y las 25 regiones
            </li>
          </ul>
        </div>

        <figure className="relative hidden lg:block">
          <div className="overflow-hidden rounded-[22px] bg-[var(--paper)] shadow-[0_24px_60px_rgba(6,24,48,0.14)]">
            <img
              src="/images/edgard-estudio-retrato.jpg"
              alt="Abogado Edgard Cuyubamba"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">Abog. Edgard Cuyubamba</p>
                <p className="text-xs text-[var(--muted)]">Fundador</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
                <span className="gold-dot-pulse h-2 w-2 rounded-full bg-[var(--ink)]" />
                Atiende hoy
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
