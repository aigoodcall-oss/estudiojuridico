import { Check, Copy, ExternalLink, Lock, Send } from 'lucide-react';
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
      `Hola ${FIRM_CONFIG.brandName} Estudio Jurídico, solicito orientación legal:`,
      '',
      `Caso: ${selectedCase.title}`,
      `Nombre: ${fullName.trim() || '(Por completar)'}`,
      `Ciudad / Región: ${region}`,
      `Urgencia: ${urgency}`,
    ];

    if (phone.trim()) {
      lines.push(`Teléfono: ${phone.trim()}`);
    }

    const answeredQuestions = selectedCase.questions
      .map((q) => ({ label: q.label, val: (answers[q.id] || '').trim() }))
      .filter((item) => item.val.length > 0);

    if (answeredQuestions.length > 0) {
      lines.push('', 'Detalles del caso:');
      answeredQuestions.forEach((item) => {
        lines.push(`- ${item.label} ${item.val}`);
      });
    }

    if (details.trim()) {
      lines.push('', `Resumen: ${details.trim()}`);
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
      // ignore
    }
  };

  return (
    <section
      id="formulario-caso"
      className="scroll-mt-20 bg-[#061830] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Case Dossier & Live Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C59624]" />
              <span className="font-mono-eyebrow text-[11px] font-medium tracking-[0.2em] text-[#DEB545] uppercase">
                Paso 02 · Ficha confidencial
              </span>
            </div>

            <h2 className="font-serif-editorial mt-4 text-[clamp(34px,4vw,52px)] leading-[1.04] font-medium text-white">
              Completa tu consulta y pasa directo a WhatsApp.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
              Al enviar este formulario, se abrirá tu WhatsApp con la ficha estructurada para que
              un abogado de {FIRM_CONFIG.brandName} revise tu situación de inmediato.
            </p>

            {/* Editorial Library Frame */}
            <div className="mt-7 overflow-hidden border border-white/15">
              <img
                src="/images/editorial-library.jpg"
                alt="Biblioteca jurídica de Cuyubamba Legal"
                className="h-44 w-full object-cover object-center"
              />
              <div className="bg-[#0C2342] p-5">
                <span className="font-mono-eyebrow text-[10px] tracking-[0.18em] text-[#DEB545] uppercase">
                  Caso activo · {selectedCase.category}
                </span>
                <p className="font-serif-editorial mt-1 text-2xl font-medium text-white">
                  {selectedCase.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/70">
                  {selectedCase.legalNote}
                </p>
              </div>
            </div>

            {/* Clean Structured WhatsApp Message Preview */}
            <div className="mt-6 border border-white/15 bg-[#091D38] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono-eyebrow text-[10.5px] tracking-[0.16em] text-[#DEB545] uppercase">
                  Vista previa del mensaje a WhatsApp
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-white/75 transition-colors hover:text-[#DEB545]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 max-h-48 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-white/80">
                {formattedMessage}
              </pre>
            </div>
          </div>

          {/* Right Column: Crisp Pure White Executive Form */}
          <form
            onSubmit={handleSubmit}
            className="border border-white/10 bg-white p-7 text-[#061830] shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-10 lg:col-span-7"
          >
            <div className="border-b border-[#061830]/12 pb-5">
              <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.16em] text-[#9E7516] uppercase">
                Formulario de evaluación inicial
              </span>
              <h3 className="font-serif-editorial mt-1 text-3xl font-semibold text-[#061830]">
                Datos de tu caso
              </h3>
            </div>

            <div className="mt-6 space-y-5">
              {/* Case Selector */}
              <div>
                <label
                  htmlFor="case-select"
                  className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase"
                >
                  Tipo de caso o trámite *
                </label>
                <select
                  id="case-select"
                  value={selectedCase.id}
                  onChange={(e) => onSelectCaseById(e.target.value)}
                  className="mt-2 w-full border border-[#061830]/20 bg-[#F7F6F2] px-4 py-3.5 text-sm font-semibold text-[#061830] focus:border-[#061830] focus:bg-white focus:outline-none"
                >
                  {LEGAL_CASES.map((c) => (
                    <option key={c.id} value={c.id}>
                      [{c.category}] {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Case Questions */}
              {selectedCase.questions.length > 0 && (
                <div className="grid gap-4 border border-[#061830]/12 bg-[#F7F6F2] p-5 sm:grid-cols-2">
                  {selectedCase.questions.map((q) => (
                    <div
                      key={q.id}
                      className={
                        selectedCase.questions.length === 1 ? 'sm:col-span-2' : ''
                      }
                    >
                      <label
                        htmlFor={`q-${q.id}`}
                        className="block text-xs font-semibold text-[#061830]"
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
                          className="mt-1.5 w-full border border-[#061830]/20 bg-white px-3.5 py-2.5 text-sm text-[#061830] focus:border-[#061830] focus:outline-none"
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
                          className="mt-1.5 w-full border border-[#061830]/20 bg-white px-3.5 py-2.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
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
                    className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej: María Pérez Quispe"
                    className="mt-2 w-full border border-[#061830]/20 bg-white px-4 py-3 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="region-select"
                    className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase"
                  >
                    Ciudad / Región *
                  </label>
                  <select
                    id="region-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-2 w-full border border-[#061830]/20 bg-white px-4 py-3 text-sm text-[#061830] focus:border-[#061830] focus:outline-none"
                  >
                    {PERU_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Phone & Urgency */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone-input"
                    className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase"
                  >
                    Celular (opcional)
                  </label>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 987 654 321"
                    className="mt-2 w-full border border-[#061830]/20 bg-white px-4 py-3 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase">
                    Nivel de urgencia
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {URGENCY_OPTIONS.map((opt) => {
                      const active = urgency === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setUrgency(opt)}
                          className={`cursor-pointer border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#061830] bg-[#061830] text-white'
                              : 'border-[#061830]/20 bg-white text-[#4B596E] hover:border-[#061830]'
                          }`}
                        >
                          {opt.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Case Summary */}
              <div>
                <label
                  htmlFor="case-details"
                  className="font-mono-eyebrow block text-[11px] font-semibold tracking-[0.14em] text-[#4B596E] uppercase"
                >
                  Breve resumen de tu situación
                </label>
                <textarea
                  id="case-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe brevemente qué ocurrió, desde cuándo o qué documentos tienes..."
                  className="mt-2 w-full resize-none border border-[#061830]/20 bg-white px-4 py-3 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#188F49] px-6 py-4 text-[13px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#13743B]"
              >
                <Send className="h-4 w-4" />
                Enviar ficha por WhatsApp
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-[#64748B]">
                <Lock className="h-3.5 w-3.5 text-[#9E7516]" />
                Atención confidencial · {FIRM_CONFIG.schedule}
              </p>

              {/* Post-Submit Fallback */}
              {submittedUrl && (
                <div className="border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-950">
                  <p className="font-semibold">
                    Tu ficha se abrió en WhatsApp en una nueva pestaña.
                  </p>
                  <p className="mt-1 text-xs text-emerald-900">
                    Si tu navegador bloqueó la ventana emergente, ábrela directamente aquí:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#188F49] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#13743B]"
                    >
                      Abrir WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#061830]/20 bg-white px-4 py-2 text-xs font-semibold tracking-wider text-[#061830] uppercase"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? 'Copiado' : 'Copiar mensaje'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
