import { FIRM_CONFIG } from '../config/firm';

const STEPS = [
  {
    n: '1',
    title: 'Elige tu caso',
    text: 'Alimentos, herencia, minuta, divorcio… Mira qué documentos necesitas.',
    href: '#casos',
  },
  {
    n: '2',
    title: 'Llena tu ficha',
    text: 'Cinco datos, un minuto. Es confidencial y no te compromete a nada.',
    href: '#formulario-caso',
  },
  {
    n: '3',
    title: 'Habla con Edgard',
    text: `Se abre WhatsApp con tu caso ya escrito. Atención ${FIRM_CONFIG.schedule.split(' · ')[0].toLowerCase()}.`,
    href: '#formulario-caso',
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 border-b border-[#061830]/10 bg-white">
      <div className="mx-auto max-w-[1260px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
          <div className="lg:w-[300px] lg:shrink-0">
            <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.2em] text-[#8C6200] uppercase">
              Cómo funciona
            </span>
            <h2 className="font-serif-editorial mt-2 text-[34px] leading-[1.02] font-semibold text-[#061830]">
              Tres pasos y estás hablando con tu abogado.
            </h2>
          </div>

          <ol className="relative grid flex-1 gap-6 sm:grid-cols-3 sm:gap-5">
            {/* Línea punteada que une las estrellas */}
            <span
              aria-hidden
              className="ruta-line pointer-events-none absolute top-[19px] right-[16%] left-[16%] hidden h-[2px] sm:block"
            />
            {STEPS.map((step) => (
              <li key={step.n} className="relative">
                <a href={step.href} className="group flex gap-4 sm:flex-col sm:items-center sm:text-center">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                    <span className="ruta-star absolute inset-0 bg-[#E5A910] transition-transform duration-300 group-hover:rotate-[36deg]" />
                    <span className="relative mt-0.5 text-[13px] font-extrabold text-[#061830]">
                      {step.n}
                    </span>
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-[#061830]">{step.title}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-[#4A586D]">
                      {step.text}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
