import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/cases';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="preguntas"
      className="border-t border-[#061830]/10 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#E5A910]" />
          <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#B47B00] uppercase">
            Preguntas frecuentes
          </span>
        </div>
        <h2 className="font-serif-editorial mt-3 text-[clamp(32px,4vw,50px)] leading-[1.06] font-medium text-[#061830]">
          Consultas habituales sobre trámites legales en el Perú
        </h2>

        <div className="mt-10 divide-y divide-[#061830]/12 border-t border-b border-[#061830]/12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-[15.5px] font-semibold text-[#061830]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#B47B00] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4B596E]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
