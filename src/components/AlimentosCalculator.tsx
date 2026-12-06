import { MessageCircle, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG } from '../config/firm';

interface AlimentosCalculatorProps {
  onClose: () => void;
}

function Choice<T>({
  options,
  value,
  onChange,
}: {
  options: { label: string; val: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="mt-2 flex gap-1.5">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          onClick={() => onChange(o.val)}
          className={`flex-1 cursor-pointer rounded-lg border py-2.5 text-sm font-bold transition-colors ${
            value === o.val
              ? 'border-[var(--ink)] bg-[var(--ink)] text-white'
              : 'border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)]'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function AlimentosCalculator({ onClose }: AlimentosCalculatorProps) {
  const [income, setIncome] = useState(2800);
  const [children, setChildren] = useState(1);
  const [otherKids, setOtherKids] = useState(false);
  const [informal, setInformal] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const calc = useMemo(() => {
    // Art. 648 CPC: hasta 60% de los ingresos
    const base: Record<number, number> = { 1: 0.4, 2: 0.52, 3: 0.6 };
    let pct = base[children] ?? 0.6;
    if (otherKids && children === 1) pct = 0.35;
    else if (otherKids && children === 2) pct = 0.48;
    const monthly = Math.round((income * pct) / 10) * 10;
    return { pct: Math.round(pct * 100), monthly, yearly: monthly * (informal ? 12 : 14) };
  }, [income, children, otherKids, informal]);

  const wa = buildWhatsAppUrl(
    `Hola ${FIRM_CONFIG.brandName}, calculé mi pensión de alimentos en la web:\n` +
      `• Ingreso aprox. del padre/madre: S/ ${income.toLocaleString('es-PE')} (${informal ? 'informal' : 'en planilla'})\n` +
      `• Hijos: ${children}${children === 3 ? '+' : ''}\n` +
      `• Otros hijos: ${otherKids ? 'Sí' : 'No'}\n` +
      `• Monto estimado: hasta S/ ${calc.monthly.toLocaleString('es-PE')} al mes\n\n` +
      `Quiero iniciar mi demanda de alimentos.`
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#061830]/45 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="calc-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl bg-[var(--paper)] p-5 shadow-2xl sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="calc-title" className="font-serif-editorial text-[28px] leading-tight font-semibold text-[var(--ink)]">
              ¿Cuánto te corresponde de pensión?
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-2)]">Cálculo orientativo según el Art. 648 del CPC.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="cursor-pointer rounded-full p-2 text-[var(--ink)] hover:bg-[var(--mist)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between">
            <label htmlFor="income" className="text-sm font-semibold text-[var(--ink)]">
              Ingreso mensual del padre/madre
            </label>
            <span className="font-serif-editorial text-2xl font-bold text-[var(--ink)]">
              S/ {income.toLocaleString('es-PE')}
            </span>
          </div>
          <input
            id="income"
            type="range"
            min={1230}
            max={10000}
            step={70}
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="legal-slider mt-3"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-[var(--muted)]">
            <span>S/ 1,230 (mínimo)</span>
            <span>S/ 10,000+</span>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <span className="text-sm font-semibold text-[var(--ink)]">Hijos</span>
            <Choice options={[{ label: '1', val: 1 }, { label: '2', val: 2 }, { label: '3+', val: 3 }]} value={children} onChange={setChildren} />
          </div>
          <div>
            <span className="text-sm font-semibold text-[var(--ink)]">¿Tiene otros hijos?</span>
            <Choice options={[{ label: 'No', val: false }, { label: 'Sí', val: true }]} value={otherKids} onChange={setOtherKids} />
          </div>
          <div>
            <span className="text-sm font-semibold text-[var(--ink)]">Trabajo</span>
            <Choice options={[{ label: 'Planilla', val: false }, { label: 'Informal', val: true }]} value={informal} onChange={setInformal} />
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-[var(--mist)] p-5 text-center">
          <p className="text-sm text-[var(--ink-2)]">Podrías pedir hasta</p>
          <p className="font-serif-editorial mt-1 text-[44px] leading-none font-bold text-[var(--ink)]">
            S/ {calc.monthly.toLocaleString('es-PE')}
            <span className="ml-1 text-lg font-semibold text-[var(--ink-2)]">/ mes</span>
          </p>
          <p className="mt-2 text-sm text-[var(--ink-2)]">
            {calc.pct}% del ingreso · aprox. S/ {calc.yearly.toLocaleString('es-PE')} al año
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {informal
              ? 'No necesitas boletas: pedimos asignación anticipada. Sin tasas judiciales.'
              : 'Se descuenta por planilla, con gratificaciones. Sin tasas judiciales.'}
          </p>
        </div>

        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full px-6 py-4 text-[15px]">
          <MessageCircle className="h-5 w-5" />
          Iniciar mi demanda por WhatsApp
        </a>
      </div>
    </div>
  );
}
