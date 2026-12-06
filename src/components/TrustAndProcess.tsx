const STEPS = [
  {
    num: '01',
    title: 'Busca tu caso',
    desc: 'Escribe con tus palabras o elige una de nuestras 12 categorías de derecho peruano.',
  },
  {
    num: '02',
    title: 'Ficha en 60 segundos',
    desc: 'Responde solo 2 o 3 datos clave específicos de tu situación, sin formularios eternos.',
  },
  {
    num: '03',
    title: 'Directo a WhatsApp',
    desc: 'Tu mensaje se redacta solo y se abre en nuestro WhatsApp oficial para atención inmediata.',
  },
  {
    num: '04',
    title: 'Estrategia clara',
    desc: 'Te decimos pasos, requisitos reales y costos con transparencia antes de iniciar.',
  },
];

export function TrustAndProcess() {
  return (
    <section
      id="como-funciona"
      className="bg-[#061830] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-label text-xs font-bold tracking-[0.18em] text-[#F2C230] uppercase">
              Cómo trabajamos
            </span>
            <h2 className="font-display mt-3 text-[clamp(32px,4.2vw,58px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-white">
              Sin burocracia.
              <br />
              <span className="text-[#9BB3D4]">Defensa real en todo el Perú.</span>
            </h2>
          </div>
          <p className="max-w-[420px] text-[16px] leading-relaxed text-[#9BB3D4]">
            Operamos con Mesa de Partes Electrónica del Poder Judicial, notarías y SUNARP para
            atenderte en Lima o en cualquiera de las 25 regiones del país.
          </p>
        </div>

        {/* 4-Column Horizontal Rule Strip (Psyches AI .raya style) */}
        <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.num}>
              <span className="font-mono-label text-xs font-bold text-[#F2C230]">
                {step.num}
              </span>
              <h3 className="font-display mt-2.5 text-xl font-extrabold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BB3D4]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
