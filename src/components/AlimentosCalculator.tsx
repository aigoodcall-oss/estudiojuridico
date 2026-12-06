import { ArrowRight, Calculator, Check, Scale } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

interface AlimentosCalculatorProps {
  onStartDemandWithCalc: (summaryText: string) => void;
}

const COVERAGE_ITEMS = [
  'Alimentación',
  'Educación y útiles',
  'Salud y medicinas',
  'Vivienda',
  'Vestimenta y recreación',
];

export function AlimentosCalculator({
  onStartDemandWithCalc,
}: AlimentosCalculatorProps) {
  const [income, setIncome] = useState(2500);
  const [childrenCount, setChildrenCount] = useState(1);
  const [hasOtherChildren, setHasOtherChildren] = useState(false);
  const [isInformal, setIsInformal] = useState(false);

  const calc = useMemo(() => {
    const baseRates: Record<number, [number, number]> = {
      1: [0.22, 0.30],
      2: [0.35, 0.45],
      3: [0.46, 0.58],
    };
    let [minPct, maxPct] = baseRates[childrenCount] || [0.46, 0.58];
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
    `Hola ${FIRM_CONFIG.brandName}, usé la calculadora de pensión de alimentos:\n\n` +
      `• Ingreso estimado del obligado: S/ ${income.toLocaleString('es-PE')} (${
        isInformal ? 'sin planilla / independiente' : 'en planilla'
      })\n` +
      `• Hijos a demandar: ${childrenCount}\n` +
      `• Otras cargas familiares: ${hasOtherChildren ? 'Sí' : 'No'}\n` +
      `• Rango orientativo: S/ ${calc.minAmount} – S/ ${calc.maxAmount} / mes\n\n` +
      `Quisiera orientación para iniciar o actualizar mi pensión de alimentos.`
  );

  // Visual gauge width relative to 60% legal maximum
  const barPercent = Math.min(100, Math.round((calc.maxPct / 60) * 100));

  return (
    <section
      id="calculadora"
      className="relative bg-white py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C9971C]" />
              <span className="font-mono-eyebrow inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#9E7516] uppercase">
                <Calculator className="h-3.5 w-3.5" />
                Simulador Gratuito · Art. 648 CPC y Art. 481 CC
              </span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,3.8vw,50px)] leading-[1.05] font-semibold text-[#061830]">
              ¿Cuánto le corresponde de pensión de alimentos a tu hijo?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A586D]">
            Ajusta los 3 criterios que evalúa un juez peruano y obtén un estimado referencial en
            Soles al instante, incluso si el padre no tiene boletas ni planilla.
          </p>
        </div>

        {/* Main Interactive Shell */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#061830]/12 bg-[#F6F4EF] shadow-[0_24px_60px_rgba(6,24,48,0.08)] lg:grid-cols-12">
          {/* Left: Precision Controls */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
            <div className="space-y-7">
              {/* Income Slider */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="income-range"
                    className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.14em] text-[#4A586D] uppercase"
                  >
                    01 · Ingreso mensual aproximado del obligado
                  </label>
                  <span className="font-serif-editorial text-4xl font-bold text-[#061830]">
                    S/ {income.toLocaleString('es-PE')}
                  </span>
                </div>
                <div className="mt-4">
                  <input
                    id="income-range"
                    type="range"
                    min={1025}
                    max={10000}
                    step={75}
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="legal-slider"
                  />
                </div>
                <div className="mt-2.5 flex justify-between text-[11px] font-medium text-[#64748B]">
                  <span>S/ 1,025 (RMV)</span>
                  <span>S/ 5,000</span>
                  <span>S/ 10,000+</span>
                </div>
              </div>

              {/* 3 Segmented Controls */}
              <div className="grid gap-5 border-t border-[#061830]/10 pt-6 sm:grid-cols-3">
                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-semibold tracking-[0.14em] text-[#4A586D] uppercase">
                    02 · Hijos a demandar
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setChildrenCount(n)}
                        className={`cursor-pointer rounded-lg border py-2.5 text-xs font-bold transition-all ${
                          childrenCount === n
                            ? 'border-[#061830] bg-[#061830] text-[#E4BA4A] shadow-sm'
                            : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {n === 3 ? '3+' : n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-semibold tracking-[0.14em] text-[#4A586D] uppercase">
                    03 · Otros hijos
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {[
                      { label: 'No', val: false },
                      { label: 'Sí', val: true },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setHasOtherChildren(opt.val)}
                        className={`cursor-pointer rounded-lg border py-2.5 text-xs font-bold transition-all ${
                          hasOtherChildren === opt.val
                            ? 'border-[#061830] bg-[#061830] text-[#E4BA4A] shadow-sm'
                            : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-semibold tracking-[0.14em] text-[#4A586D] uppercase">
                    04 · En planilla
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {[
                      { label: 'Sí', val: false },
                      { label: 'Informal', val: true },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setIsInformal(opt.val)}
                        className={`cursor-pointer rounded-lg border py-2.5 text-xs font-bold transition-all ${
                          isInformal === opt.val
                            ? 'border-[#061830] bg-[#061830] text-[#E4BA4A] shadow-sm'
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

            {/* What the pension covers */}
            <div className="mt-7 border-t border-[#061830]/10 pt-5">
              <p className="text-[11px] font-bold tracking-wider text-[#4A586D] uppercase">
                Lo que cubre la pensión según el Código de los Niños y Adolescentes:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {COVERAGE_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-full border border-[#061830]/12 bg-white px-3 py-1 text-xs font-medium text-[#061830]"
                  >
                    <Check className="h-3 w-3 text-[#C9971C]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Dark Navy Result Panel with Animated Legal Cap Bar */}
          <div className="flex flex-col justify-between bg-[#061830] p-6 text-white sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-eyebrow text-[10.5px] tracking-[0.18em] text-[#E4BA4A] uppercase">
                  Resultado Estimado
                </span>
                <Scale className="h-4 w-4 text-[#E4BA4A]" />
              </div>

              <div className="mt-5">
                <p className="text-xs text-white/60">Rango mensual orientativo</p>
                <p className="font-serif-editorial mt-1 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  S/ {calc.minAmount.toLocaleString('es-PE')}{' '}
                  <span className="text-[#E4BA4A]">–</span> S/{' '}
                  {calc.maxAmount.toLocaleString('es-PE')}
                </p>
              </div>

              {/* Animated Visual Gauge vs 60% Legal Cap */}
              <div className="mt-6 rounded-xl border border-white/12 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/75">
                    Estimado: <strong className="text-white">{calc.minPct}% – {calc.maxPct}%</strong>
                  </span>
                  <span className="font-mono-eyebrow text-[11px] text-[#E4BA4A]">
                    Tope 60%: S/ {calc.legalCap.toLocaleString('es-PE')}
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C9971C] to-[#F2D16B] transition-all duration-300"
                    style={{ width: `${barPercent}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-white/70">
                  {isInformal
                    ? 'Aunque no esté en planilla ni tenga boletas, el juez fija la pensión igual y el trámite está exonerado de tasas judiciales.'
                    : 'Aplica sobre sueldo, gratificaciones de julio/diciembre y utilidades. Exonerado de tasas judiciales.'}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#188F49] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/30 transition-all hover:bg-[#13743B]"
              >
                Enviar este cálculo por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onStartDemandWithCalc(calcSummary)}
                className="w-full cursor-pointer rounded-xl border border-white/20 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#E4BA4A] hover:text-[#E4BA4A]"
              >
                Usar este cálculo en el formulario ↓
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
