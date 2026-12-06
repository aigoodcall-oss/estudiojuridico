const STEPS = [
  {
    num: '01',
    title: 'Identifica tu caso',
    desc: 'Utiliza el buscador o selecciona directamente entre nuestras áreas de práctica en derecho peruano.',
  },
  {
    num: '02',
    title: 'Completa tu ficha',
    desc: 'Responde solo los datos esenciales de tu trámite para evitar preguntas repetitivas y acelerar el análisis.',
  },
  {
    num: '03',
    title: 'Orientación por WhatsApp',
    desc: 'Envías tu ficha directamente al WhatsApp oficial del estudio y recibes estrategia, requisitos y costos claros.',
  },
];

export function TrustAndProcess() {
  return (
    <section id="como-funciona" className="bg-[#F7F6F2] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* 3-Column Process Strip */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C59624]" />
              <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#9E7516] uppercase">
                Metodología de atención
              </span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,4vw,52px)] leading-[1.06] font-medium text-[#061830]">
              Un proceso claro desde el primer mensaje.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B596E]">
            Operamos con Mesa de Partes Electrónica del Poder Judicial, notarías y SUNARP para
            patrocinar casos en todo el territorio nacional.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-[#061830]/12 pt-10 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.num}>
              <span className="font-mono-eyebrow text-xs font-semibold text-[#C59624]">
                {step.num}
              </span>
              <h3 className="font-serif-editorial mt-2 text-[28px] font-semibold text-[#061830]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B596E]">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Real Editorial Photography Band */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <div className="relative min-h-[300px] overflow-hidden bg-[#061830] lg:col-span-7">
            <img
              src="/images/palacio-panoramica.jpg"
              alt="Palacio de Justicia de Lima, Perú"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/90 via-[#061830]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <span className="font-mono-eyebrow text-[10.5px] tracking-[0.2em] text-[#DEB545] uppercase">
                Cobertura Nacional · Perú
              </span>
              <h3 className="font-serif-editorial mt-1.5 text-3xl font-medium sm:text-4xl">
                Patrocinio en Lima y en las 25 regiones del país
              </h3>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden bg-[#061830] lg:col-span-5">
            <img
              src="/images/contract-signing.jpg"
              alt="Firma de minutas y contratos legales"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061830]/90 via-[#061830]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <span className="font-mono-eyebrow text-[10.5px] tracking-[0.2em] text-[#DEB545] uppercase">
                Trato Directo
              </span>
              <h3 className="font-serif-editorial mt-1.5 text-3xl font-medium">
                Transparencia en plazos, documentos y honorarios
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
