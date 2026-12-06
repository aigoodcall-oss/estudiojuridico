import { ArrowRight, Calculator, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

interface AlimentosCalculatorProps {
  onStartDemandWithCalc: (summaryText: string) => void;
}

const COVERAGE_ITEMS = [
  'Alimentación',
  'Educación y colegio',
  'Salud y medicinas',
  'Vivienda',
  'Vestimenta y recreación',
];

export function AlimentosCalculator({
  onStartDemandWithCalc,
}: AlimentosCalculatorProps) {
  const [income, setIncome] = useState(2800);
  const [childrenCount, setChildrenCount] = useState(1);
  const [hasOtherChildren, setHasOtherChildren] = useState(false);
  const [isInformal, setIsInformal] = useState(false);

  const calc = useMemo(() => {
    // Escala legal real con enfoque en el máximo alcanzable por ley peruana (Art. 648 CPC: hasta 60%)
    const maxRates: Record<number, number> = {
      1: 0.40,
      2: 0.52,
      3: 0.60,
    };
    let targetPct = maxRates[childrenCount] || 0.60;
    if (hasOtherChildren && childrenCount === 1) {
      targetPct = 0.35;
    } else if (hasOtherChildren && childrenCount === 2) {
      targetPct = 0.48;
    }

    const monthlyPotential = Math.round((income * targetPct) / 10) * 10;
    // Con gratificaciones de julio y diciembre (14 sueldos al año)
    const annualPotential = monthlyPotential * (isInformal ? 12 : 14);
    const legalCap = Math.round((income * 0.6) / 10) * 10;

    return {
      targetPct: Math.round(targetPct * 100),
      monthlyPotential,
      annualPotential,
      legalCap,
    };
  }, [income, childrenCount, hasOtherChildren, isInformal]);

  const calcSummary = `Simulación de pensión de alimentos: Ingreso aprox. S/ ${income.toLocaleString('es-PE')} (${
    isInformal ? 'independiente / sin planilla' : 'en planilla'
  }), ${childrenCount} hijo(s). Potencial legal estimado: hasta S/ ${calc.monthlyPotential.toLocaleString('es-PE')}/mes (aprox. S/ ${calc.annualPotential.toLocaleString('es-PE')}/año).`;

  const directWaUrl = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, calculé mi pensión de alimentos en la web:\n\n` +
      `• Ingreso estimado del obligado: S/ ${income.toLocaleString('es-PE')} (${
        isInformal ? 'sin planilla / independiente' : 'en planilla'
      })\n` +
      `• Hijos a demandar: ${childrenCount}\n` +
      `• Otras cargas familiares: ${hasOtherChildren ? 'Sí' : 'No'}\n` +
      `• Monto objetivo según ley: hasta S/ ${calc.monthlyPotential.toLocaleString('es-PE')} / mes\n\n` +
      `Quiero iniciar mi demanda de alimentos con ustedes.`
  );

  const barPercent = Math.min(100, Math.round((calc.targetPct / 60) * 100));

  return (
    <section
      id="calculadora"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#E5A910]" />
              <span className="font-mono-eyebrow inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#061830] uppercase">
                <Calculator className="h-3.5 w-3.5 text-[#E5A910]" />
                Simulador Legal · Art. 648 CPC (Perú)
              </span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-[clamp(32px,3.8vw,50px)] leading-[1.05] font-semibold text-[#061830]">
              Descubre cuánto puedes exigir de pensión de alimentos
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            La ley peruana te respalda con fuerza: hasta el{' '}
            <strong className="font-bold text-[#061830]">60% de todos sus ingresos</strong>, con
            asignación anticipada rápida y <strong className="font-bold text-[#061830]">S/ 0 en tasas judiciales</strong>.
          </p>
        </div>

        {/* Main Card */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(6,24,48,0.08)] lg:grid-cols-12">
          {/* Left: Controls */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
            <div className="space-y-7">
              {/* Income Slider (RMV = S/ 1,230) */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="income-range"
                    className="font-mono-eyebrow text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase"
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
                    min={1230}
                    max={10000}
                    step={70}
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="legal-slider"
                  />
                </div>
                <div className="mt-2.5 flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>S/ 1,230 (Sueldo mínimo)</span>
                  <span>S/ 5,000</span>
                  <span>S/ 10,000+</span>
                </div>
              </div>

              {/* 3 Controls */}
              <div className="grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-bold tracking-[0.14em] text-slate-500 uppercase">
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
                            ? 'border-[#061830] bg-[#061830] text-[#F5C531]'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {n === 3 ? '3+' : n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-bold tracking-[0.14em] text-slate-500 uppercase">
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
                            ? 'border-[#061830] bg-[#061830] text-[#F5C531]'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-eyebrow block text-[10.5px] font-bold tracking-[0.14em] text-slate-500 uppercase">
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
                            ? 'border-[#061830] bg-[#061830] text-[#F5C531]'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#061830] hover:border-[#061830]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage Badges */}
            <div className="mt-7 border-t border-slate-200 pt-5">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                La pensión protege integralmente a tu hijo en:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {COVERAGE_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#061830]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#E5A910]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Empowering Midnight Navy Result Card */}
          <div className="flex flex-col justify-between bg-[#061830] p-6 text-white sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-eyebrow inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.18em] text-[#F5C531] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Respaldo Legal en Perú
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-slate-300">
                  Puedes exigir judicialmente hasta:
                </p>
                <p className="font-serif-editorial mt-1 text-5xl font-bold tracking-tight text-white">
                  S/ {calc.monthlyPotential.toLocaleString('es-PE')}
                  <span className="ml-1.5 text-xl font-normal text-[#F5C531]">/ mes</span>
                </p>
                <p className="mt-2 text-xs font-semibold text-emerald-400">
                  Equivalente a ~S/ {calc.annualPotential.toLocaleString('es-PE')} al año{' '}
                  {!isInformal ? '(incluye gratificaciones de julio y diciembre)' : ''}
                </p>
              </div>

              {/* Legal Cap Bar */}
              <div className="mt-6 rounded-xl border border-white/12 bg-white/[0.05] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">
                    Objetivo legal: <strong className="text-white">hasta {calc.targetPct}%</strong>
                  </span>
                  <span className="font-mono-eyebrow text-[11px] font-bold text-[#F5C531]">
                    Tope ley 60%: S/ {calc.legalCap.toLocaleString('es-PE')}
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E5A910] to-[#FDE047] transition-all duration-300"
                    style={{ width: `${barPercent}%` }}
                  />
                </div>
                <p className="mt-3 flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-300">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C531]" />
                  <span>
                    {isInformal
                      ? 'No necesitas boletas ni planilla: solicitamos asignación anticipada rápida y el trámite es exonerado de tasas judiciales.'
                      : 'Descuento directo por planilla + gratificaciones y utilidades. Si incumple, procede REDAM y denuncia penal (Art. 149 CP).'}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 transition-all hover:bg-[#047857]"
              >
                Iniciar mi demanda por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onStartDemandWithCalc(calcSummary)}
                className="w-full cursor-pointer rounded-xl border border-white/20 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#F5C531] hover:text-[#F5C531]"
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
