import { Check, MessageCircle, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG, PERU_REGIONS } from '../config/firm';
import { LegalCase } from '../data/cases';
import { FALLBACK_STYLE, SERVICE_STYLE } from '../data/serviceStyle';

interface ServiceSurveyProps {
  legalCase: LegalCase;
  onClose: () => void;
}

const URGENCY = ['Hoy mismo', 'Esta semana', 'Solo quiero informarme'];

function Chips({
  options,
  value,
  onChange,
  color,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  color: string;
}) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={on}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition-all duration-200 active:scale-[0.97]"
            style={
              on
                ? { background: color, borderColor: color, color: '#fff' }
                : { borderColor: 'rgba(0,0,0,0.14)', color: 'var(--ink)' }
            }
          >
            {on && <Check className="h-3.5 w-3.5 shrink-0" />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function ServiceSurvey({ legalCase, onClose }: ServiceSurveyProps) {
  const s = SERVICE_STYLE[legalCase.id] ?? FALLBACK_STYLE;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [urgency, setUrgency] = useState('');
  const [detail, setDetail] = useState('');
  const [tried, setTried] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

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

  // Progreso: preguntas del caso + nombre + ciudad + urgencia
  const total = legalCase.questions.length + 3;
  const done =
    legalCase.questions.filter((q) => (answers[q.id] || '').trim()).length +
    (name.trim() ? 1 : 0) +
    (city ? 1 : 0) +
    (urgency ? 1 : 0);
  const pct = Math.round((done / total) * 100);

  const message = useMemo(() => {
    const lines = [
      `Hola ${FIRM_CONFIG.brandName}, quiero una consulta.`,
      '',
      `*Caso:* ${legalCase.title}`,
      `*Nombre:* ${name.trim() || '-'}`,
      `*Ciudad:* ${city || '-'}`,
      `*Urgencia:* ${urgency || '-'}`,
    ];
    const qa = legalCase.questions.filter((q) => (answers[q.id] || '').trim());
    if (qa.length) {
      lines.push('', '*Respuestas:*');
      qa.forEach((q) => lines.push(`• ${q.label} ${answers[q.id].trim()}`));
    }
    if (detail.trim()) lines.push('', `*Detalle:* ${detail.trim()}`);
    return lines.join('\n');
  }, [legalCase, answers, name, city, urgency, detail]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim()) {
      nameRef.current?.focus();
      return;
    }
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const Icon = s.icon;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="survey-title"
        onClick={(e) => e.stopPropagation()}
        className="survey-in flex max-h-[94vh] w-full max-w-[600px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        {/* Cabecera con foto y color del servicio */}
        <div className="relative h-36 shrink-0 sm:h-40">
          <img
            src={s.photo}
            alt=""
            className="h-full w-full object-cover"
            style={{ objectPosition: s.focus ?? '50% 50%' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(180deg, rgba(0,0,0,0.15), ${s.color} 95%)` }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-3 right-3 cursor-pointer rounded-full bg-black/35 p-2 text-white transition-colors hover:bg-black/55"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute right-5 bottom-4 left-5 flex items-center gap-3 text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 id="survey-title" className="truncate text-[20px] font-bold">
                {legalCase.shortTitle}
              </h2>
              <p className="text-[13px] text-white/85">Responde y te llevamos a WhatsApp</p>
            </div>
          </div>
        </div>

        {/* Progreso */}
        <div className="h-1.5 w-full shrink-0 bg-black/5">
          <div
            className="h-full transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%`, background: s.color }}
          />
        </div>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            {legalCase.questions.map((q, i) => (
              <fieldset key={q.id} className="survey-step" style={{ ['--i' as string]: i }}>
                <legend className="text-[15px] font-bold text-[var(--ink)]">
                  <span className="mr-1.5" style={{ color: s.color }}>
                    {i + 1}.
                  </span>
                  {q.label}
                </legend>
                {q.type === 'select' && q.options ? (
                  <Chips
                    options={q.options}
                    value={answers[q.id] || ''}
                    onChange={(v) => setAnswers((p) => ({ ...p, [q.id]: v }))}
                    color={s.color}
                  />
                ) : (
                  <input
                    type="text"
                    value={answers[q.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder={q.placeholder || 'Escribe aquí...'}
                    className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 text-[15px] focus:border-[var(--ink)] focus:outline-none"
                  />
                )}
              </fieldset>
            ))}

            <fieldset className="survey-step" style={{ ['--i' as string]: legalCase.questions.length }}>
              <legend className="text-[15px] font-bold text-[var(--ink)]">¿Qué tan urgente es?</legend>
              <Chips options={URGENCY} value={urgency} onChange={setUrgency} color={s.color} />
            </fieldset>

            <div
              className="survey-step grid gap-4 sm:grid-cols-2"
              style={{ ['--i' as string]: legalCase.questions.length + 1 }}
            >
              <label className="block">
                <span className="text-[15px] font-bold text-[var(--ink)]">Tu nombre *</span>
                <input
                  ref={nameRef}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: María Quispe"
                  autoComplete="name"
                  className={`mt-2 w-full rounded-xl border px-4 py-3 text-[15px] focus:outline-none ${
                    tried && !name.trim() ? 'border-red-500' : 'border-black/15 focus:border-[var(--ink)]'
                  }`}
                />
                {tried && !name.trim() && (
                  <span className="mt-1 block text-xs font-semibold text-red-600">Escribe tu nombre para continuar</span>
                )}
              </label>
              <label className="block">
                <span className="text-[15px] font-bold text-[var(--ink)]">Ciudad / región</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] focus:border-[var(--ink)] focus:outline-none"
                >
                  <option value="">Elige…</option>
                  {PERU_REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="survey-step block" style={{ ['--i' as string]: legalCase.questions.length + 2 }}>
              <span className="text-[15px] font-bold text-[var(--ink)]">
                Cuéntanos brevemente <span className="font-normal text-[var(--muted)]">(opcional)</span>
              </span>
              <textarea
                rows={2}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="Qué pasó, desde cuándo, qué documentos tienes…"
                className="mt-2 w-full resize-none rounded-xl border border-black/15 px-4 py-3 text-[15px] focus:border-[var(--ink)] focus:outline-none"
              />
            </label>
          </div>

          <div className="shrink-0 border-t border-black/5 bg-white px-5 py-4 sm:px-7">
            <button type="submit" className="btn-wa w-full cursor-pointer px-6 py-4 text-[16px]">
              <MessageCircle className="h-5 w-5" />
              Enviar por WhatsApp
            </button>
            <p className="mt-2 text-center text-xs text-[var(--muted)]">
              Confidencial · Te respondemos {FIRM_CONFIG.schedule.split(' · ')[0].toLowerCase()}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
