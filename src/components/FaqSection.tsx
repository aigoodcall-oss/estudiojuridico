import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/cases';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="preguntas" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <div className="text-center">
          <span className="font-mono-label text-xs font-bold tracking-[0.18em] text-[#B57C05] uppercase">
            Dudas frecuentes · Derecho Peruano
          </span>
          <h2 className="font-display mt-3 text-[clamp(30px,4vw,52px)] leading-[1] font-extrabold tracking-[-0.03em] text-[#061830]">
            Lo que más nos preguntan antes de iniciar
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E2E8F0] rounded-[26px] border border-[#DDE4EF] bg-[#F4F6FA]/60 px-6 sm:px-9">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-[15px] font-bold text-[#061830] sm:text-[16.5px]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#061830] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B57C05]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-[14.5px] leading-relaxed text-[#52627A]">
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
