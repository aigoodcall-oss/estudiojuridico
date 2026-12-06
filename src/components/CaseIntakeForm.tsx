import {
  Check,
  CheckCheck,
  Copy,
  ExternalLink,
  Lock,
  Send,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG, PERU_REGIONS } from '../config/firm';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface CaseIntakeFormProps {
  selectedCase: LegalCase;
  onSelectCaseById: (id: string) => void;
}

type UrgencyLevel = 'Normal' | 'Pronto (esta semana)' | 'Urgente (hoy)';

const URGENCY_OPTIONS: UrgencyLevel[] = [
  'Normal',
  'Pronto (esta semana)',
  'Urgente (hoy)',
];

export function CaseIntakeForm({
  selectedCase,
  onSelectCaseById,
}: CaseIntakeFormProps) {
  const [fullName, setFullName] = useState('');
  const [region, setRegion] = useState('Lima');
  const [phone, setPhone] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Pronto (esta semana)');
  const [details, setDetails] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const initial: Record<string, string> = {};
    selectedCase.questions.forEach((q) => {
      if (q.type === 'select' && q.options && q.options.length > 0) {
        initial[q.id] = q.options[0];
      } else {
        initial[q.id] = '';
      }
    });
    setAnswers(initial);
    setSubmittedUrl(null);
  }, [selectedCase]);

  const formattedMessage = useMemo(() => {
    const lines: string[] = [
      `Hola ${FIRM_CONFIG.brandName}, solicito orientación legal:`,
      '',
      `⚖️ *Caso:* ${selectedCase.title}`,
      `👤 *Nombre:* ${fullName.trim() || '(Por completar)'}`,
      `📍 *Ciudad:* ${region}`,
      `⏱️ *Urgencia:* ${urgency}`,
    ];

    if (phone.trim()) {
      lines.push(`📱 *Teléfono:* ${phone.trim()}`);
    }

    const answeredQuestions = selectedCase.questions
      .map((q) => ({ label: q.label, val: (answers[q.id] || '').trim() }))
      .filter((item) => item.val.length > 0);

    if (answeredQuestions.length > 0) {
      lines.push('', '📋 *Datos del caso:*');
      answeredQuestions.forEach((item) => {
        lines.push(`• ${item.label} ${item.val}`);
      });
    }

    if (details.trim()) {
      lines.push('', `📝 *Resumen:* ${details.trim()}`);
    }

    return lines.join('\n');
  }, [selectedCase, fullName, region, urgency, phone, answers, details]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(formattedMessage);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="formulario-caso"
      className="scroll-mt-20 border-t border-[#DDE4EF] bg-[#F4F6FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE4EF] bg-white px-3.5 py-1.5 text-xs font-bold text-[#061830] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            Paso 2 · Formulario directo a WhatsApp
          </div>
          <h2 className="font-display mt-4 text-[clamp(32px,4.2vw,56px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-[#061830]">
            Completa tu ficha y conversa ahora con un abogado.
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#52627A]">
            Mira en el teléfono de la derecha cómo se arma tu mensaje en tiempo real. Al enviar, se
            abre WhatsApp listo para mandar.
          </p>
        </div>

        {/* Main Split Layout: Form + Live Phone Mockup */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Clean Architectural Form Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-[#DDE4EF] bg-white p-6 shadow-[0_18px_50px_rgba(6,24,48,0.07)] sm:p-9 lg:col-span-7"
          >
            <div className="space-y-5">
              {/* Selected Case Dropdown */}
              <div>
                <label
                  htmlFor="case-select"
                  className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase"
                >
                  01 · Caso o trámite seleccionado *
                </label>
                <select
                  id="case-select"
                  value={selectedCase.id}
                  onChange={(e) => onSelectCaseById(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-[#F4F6FA] px-4 py-3.5 text-sm font-bold text-[#061830] focus:border-[#061830] focus:bg-white focus:outline-none"
                >
                  {LEGAL_CASES.map((c) => (
                    <option key={c.id} value={c.id}>
                      [{c.category}] {c.title}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#52627A]">
                  <strong className="font-semibold text-[#061830]">Nota legal:</strong>{' '}
                  {selectedCase.legalNote}
                </p>
              </div>

              {/* Dynamic Case Questions */}
              {selectedCase.questions.length > 0 && (
                <div className="grid gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:grid-cols-2">
                  {selectedCase.questions.map((q) => (
                    <div
                      key={q.id}
                      className={
                        selectedCase.questions.length === 1 ? 'sm:col-span-2' : ''
                      }
                    >
                      <label
                        htmlFor={`q-${q.id}`}
                        className="block text-xs font-bold text-[#061830]"
                      >
                        {q.label}
                      </label>
                      {q.type === 'select' && q.options ? (
                        <select
                          id={`q-${q.id}`}
                          value={answers[q.id] || ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#061830] focus:border-[#061830] focus:outline-none"
                        >
                          {q.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`q-${q.id}`}
                          type="text"
                          value={answers[q.id] || ''}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder={q.placeholder || 'Escribe aquí...'}
                          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#061830] placeholder:text-[#94A3B8] focus:border-[#061830] focus:outline-none"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Name & Region */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase"
                  >
                    02 · Tu nombre completo *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej: María Pérez Quispe"
                    className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#061830] placeholder:text-[#94A3B8] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="region-select"
                    className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase"
                  >
                    03 · Ciudad / Región *
                  </label>
                  <select
                    id="region-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#061830] focus:border-[#061830] focus:outline-none"
                  >
                    {PERU_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Phone + Urgency */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone-input"
                    className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase"
                  >
                    Celular (opcional)
                  </label>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 987 654 321"
                    className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#061830] placeholder:text-[#94A3B8] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase">
                    Urgencia del caso
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {URGENCY_OPTIONS.map((opt) => {
                      const active = urgency === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setUrgency(opt)}
                          className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center text-xs font-bold transition-all ${
                            active
                              ? 'border-[#061830] bg-[#061830] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#35465E] hover:border-[#061830]'
                          }`}
                        >
                          {opt.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Brief */}
              <div>
                <label
                  htmlFor="case-details"
                  className="font-mono-label block text-[11px] font-bold tracking-[0.14em] text-[#52627A] uppercase"
                >
                  04 · Cuéntanos brevemente tu caso
                </label>
                <textarea
                  id="case-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe en pocas líneas qué pasó o qué documentos tienes..."
                  className="mt-2 w-full resize-none rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#061830] placeholder:text-[#94A3B8] focus:border-[#061830] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-4 text-[15px] font-extrabold text-white shadow-[0_14px_30px_rgba(22,163,74,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D]"
              >
                <Send className="h-5 w-5" />
                Abrir WhatsApp con mi consulta lista
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-[#64748B]">
                <Lock className="h-3.5 w-3.5 text-[#061830]" />
                Consulta 100% confidencial · {FIRM_CONFIG.schedule}
              </p>

              {/* Post-Submit Fallback */}
              {submittedUrl && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                  <p className="font-bold">
                    ¡Listo! Se abrió WhatsApp con tu consulta estructurada.
                  </p>
                  <p className="mt-1 text-xs text-emerald-800">
                    Si tu navegador bloqueó la pestaña emergente, ábrela manualmente aquí:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      Abrir WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-4 py-2 text-xs font-bold text-emerald-900"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? 'Copiado' : 'Copiar mensaje'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Right: Realistic Live WhatsApp Phone Mockup (Psyches AI style) */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="w-full max-w-[350px] rounded-[42px] border-[10px] border-[#061830] bg-[#061830] p-1.5 shadow-[0_36px_80px_rgba(6,24,48,0.22)]">
              <div className="flex h-[560px] flex-col overflow-hidden rounded-[32px] bg-[#EFEAE2]">
                {/* WhatsApp Top Bar */}
                <div className="flex items-center gap-3 bg-[#061830] px-4 py-3.5 text-white">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
                    <img
                      src="/images/logo-cuyubamba.jpg"
                      alt="Cuyubamba Legal"
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold leading-tight">
                      {FIRM_CONFIG.brandName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      En línea · Abogado de turno
                    </p>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                  {/* Firm welcome bubble */}
                  <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#061830] shadow-xs">
                    Hola 👋 Bienvenido a <strong>{FIRM_CONFIG.brandName}</strong>. Envíanos tu
                    ficha y te orientamos hoy mismo.
                  </div>

                  {/* Live User Message Bubble */}
                  <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3.5 py-3 text-[12px] leading-relaxed whitespace-pre-wrap text-[#111B21] shadow-xs">
                    {formattedMessage}
                    <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-[#667781]">
                      <span>Ahora</span>
                      <CheckCheck className="h-3.5 w-3.5 text-[#53BDEB]" />
                    </div>
                  </div>
                </div>

                {/* Bottom Mockup Bar */}
                <div className="flex items-center justify-between gap-2 border-t border-black/5 bg-[#F0F2F5] px-3.5 py-2.5">
                  <span className="text-[11px] font-medium text-[#667781]">
                    Mensaje listo para enviar
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#061830] shadow-xs hover:bg-[#061830] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
