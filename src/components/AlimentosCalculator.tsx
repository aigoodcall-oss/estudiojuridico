import { ArrowRight, Calculator, CheckCircle2, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

interface AlimentosCalculatorProps {
  onStartDemandWithCalc: (summaryText: string) => void;
}

export function AlimentosCalculator({
  onStartDemandWithCalc,
}: AlimentosCalculatorProps) {
  const [income, setIncome] = useState(2200);
  const [childrenCount, setChildrenCount] = useState(1);
  const [hasOtherChildren, setHasOtherChildren] = useState(false);
  const [isInformal, setIsInformal] = useState(false);

  const calc = useMemo(() => {
    // Orientative Peruvian judicial ranges (Art. 481 CC & Art. 648 CPC max 60%)
    const baseRates: Record<number, [number, number]> = {
      1: [0.22, 0.30],
      2: [0.35, 0.45],
      3: [0.45, 0.58],
    };
    let [minPct, maxPct] = baseRates[childrenCount] || [0.45, 0.58];
    if (hasOtherChildren) {
      minPct = Math.max(0.16, minPct - 0.05);
      maxPct = Math.max(0.24, maxPct - 0.07);
    }
    const minAmount = Math.round((income * minPct) / 10) * 10;
    const maxAmount = Math.round((income * maxPct) / 10) * 10;
    const legalCap = Math.round((income * 0.6) / 10) * 10;
    return {
      minPct: Math.round(minPct * 100),
      maxPct: Math.round(maxPct * 100),
      minAmount,
      maxAmount,
      legalCap,
    };
  }, [income, childrenCount, hasOtherChildren]);

  const calcSummary = `Cálculo orientativo de pensión: Ingreso aprox. S/ ${income.toLocaleString('es-PE')} (${
    isInformal ? 'informal / sin planilla' : 'formal / planilla'
  }), ${childrenCount} hijo(s), ${
    hasOtherChildren ? 'con otras cargas familiares' : 'sin otras cargas'
  }. Rango estimado: S/ ${calc.minAmount} – S/ ${calc.maxAmount}/mes.`;

  const directWaUrl = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, usé la calculadora de pensión de alimentos en su web:\n\n` +
      `• Ingreso estimado del obligado: S/ ${income.toLocaleString('es-PE')} (${
        isInformal ? 'sin planilla / independiente' : 'en planilla'
      })\n` +
      `• Hijos a demandar: ${childrenCount}\n` +
      `• Otras cargas familiares: ${hasOtherChildren ? 'Sí' : 'No'}\n` +
      `• Rango orientativo calculado: S/ ${calc.minAmount} – S/ ${calc.maxAmount} / mes\n\n` +
      `Quisiera orientación para iniciar o actualizar mi pensión de alimentos.`
  );

  return (
    <section
      id="calculadora"
      className="border-t border-b border-[#061830]/10 bg-white py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Controls */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#A87D16] uppercase">
                <Calculator className="h-4 w-4" />
                Herramienta gratuita · Ley Peruana
              </div>

              <h2 className="font-serif-editorial mt-2.5 text-[clamp(30px,3.6vw,46px)] leading-[1.08] font-semibold text-[#061830]">
                Calcula cuánto le corresponde de pensión de alimentos a tu hijo
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B596E] sm:text-[15px]">
                En el Perú el juez puede fijar hasta el{' '}
                <strong className="font-semibold text-[#061830]">60% de los ingresos</strong> del
                obligado (Art. 648 CPC), incluso si trabaja de manera informal o sin planilla.
              </p>
            </div>

            <div className="mt-7 space-y-6 rounded-2xl border border-[#061830]/12 bg-[#F7F6F2] p-5 sm:p-7">
              {/* Income Slider */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="income-range"
                    className="text-xs font-bold tracking-wider text-[#061830] uppercase"
                  >
                    Ingreso mensual estimado del padre / obligado
                  </label>
                  <span className="font-serif-editorial text-3xl font-bold text-[#061830]">
                    S/ {income.toLocaleString('es-PE')}
                  </span>
                </div>
                <input
                  id="income-range"
                  type="range"
                  min={1025}
                  max={10000}
                  step={75}
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#061830]"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-[#64748B]">
                  <span>S/ 1,025 (Sueldo mínimo)</span>
                  <span>S/ 3,500</span>
                  <span>S/ 6,500</span>
                  <span>S/ 10,000+</span>
                </div>
              </div>

              {/* Children + Other Dependents + Informal */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-[#4B596E] uppercase">
                    ¿Para cuántos hijos?
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setChildrenCount(n)}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold transition-colors ${
                          childrenCount === n
                            ? 'border-[#061830] bg-[#061830] text-white'
                            : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {n === 3 ? '3+' : n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-[#4B596E] uppercase">
                    ¿Tiene otros hijos?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {[
                      { label: 'No', val: false },
                      { label: 'Sí', val: true },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setHasOtherChildren(opt.val)}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold transition-colors ${
                          hasOtherChildren === opt.val
                            ? 'border-[#061830] bg-[#061830] text-white'
                            : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-[#4B596E] uppercase">
                    ¿Está en planilla?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {[
                      { label: 'Sí', val: false },
                      { label: 'No / Inf.', val: true },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setIsInformal(opt.val)}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold transition-colors ${
                          isInformal === opt.val
                            ? 'border-[#061830] bg-[#061830] text-white'
                            : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Result Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#061830] p-6 text-white shadow-[0_20px_50px_rgba(6,24,48,0.18)] sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono-eyebrow text-[11px] tracking-[0.18em] text-[#DEB545] uppercase">
                Estimación orientativa · Perú
              </span>

              <div className="mt-4 border-b border-white/12 pb-5">
                <p className="text-xs text-white/65">Rango mensual estimado por juzgado</p>
                <p className="font-serif-editorial mt-1 text-4xl font-semibold text-white sm:text-5xl">
                  S/ {calc.minAmount.toLocaleString('es-PE')}{' '}
                  <span className="text-[#DEB545]">–</span> S/{' '}
                  {calc.maxAmount.toLocaleString('es-PE')}
                </p>
                <p className="mt-2 text-xs text-[#DEB545]">
                  Aproximadamente entre el {calc.minPct}% y {calc.maxPct}% del ingreso · Tope legal
                  máximo (60%): S/ {calc.legalCap.toLocaleString('es-PE')}
                </p>
              </div>

              <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DEB545]" />
                  <span>
                    {isInformal
                      ? 'Aunque trabaje sin planilla ni boletas, el juez fija la pensión igual con la partida de nacimiento.'
                      : 'Incluye sueldo básico, gratificaciones de julio y diciembre, bonos y utilidades.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DEB545]" />
                  <span>Proceso exonerado de tasas judiciales en todo el Perú.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                  <span className="text-white/60">
                    Cálculo referencial según Art. 481 del Código Civil. El monto exacto se sustenta
                    con gastos reales del menor.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 space-y-2.5">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#188F49] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#13743B]"
              >
                Enviar este cálculo por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onStartDemandWithCalc(calcSummary)}
                className="w-full cursor-pointer rounded-xl border border-white/20 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#DEB545] hover:text-[#DEB545]"
              >
                Completar formulario con este cálculo ↓
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
