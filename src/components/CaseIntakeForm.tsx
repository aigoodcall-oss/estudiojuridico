import { Check, Copy, ExternalLink, Lock, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { buildWhatsAppUrl, FIRM_CONFIG, PERU_REGIONS } from '../config/firm';
import { LEGAL_CASES, LegalCase } from '../data/cases';

interface CaseIntakeFormProps {
  selectedCase: LegalCase;
  onSelectCaseById: (id: string) => void;
  prefillDetails?: string;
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
  prefillDetails,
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
    if (prefillDetails) {
      setDetails(prefillDetails);
    }
  }, [prefillDetails]);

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
      className="scroll-mt-20 bg-[#061830] py-16 text-white lg:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Selected Case + Edgard Avatar + Live Message Preview */}
          <div className="lg:col-span-5">
            <span className="font-mono-eyebrow text-[11px] font-semibold tracking-[0.18em] text-[#DEB545] uppercase">
              Envío directo a WhatsApp · {FIRM_CONFIG.whatsappDisplay}
            </span>

            <h2 className="font-serif-editorial mt-2.5 text-[clamp(30px,3.6vw,46px)] leading-[1.06] font-semibold text-white">
              Completa tu ficha y conversemos hoy mismo.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Al presionar enviar, se abrirá WhatsApp directo con{' '}
              <strong className="text-white">{FIRM_CONFIG.brandName}</strong> y tu caso ya redactado
              para orientarte sin demoras.
            </p>

            {/* Case Summary Box with Edgard photo */}
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/15 bg-[#0C2342] p-4">
              <img
                src="/images/edgard-familias-felices.jpg"
                alt="Edgard Cuyubamba"
                className="h-16 w-16 shrink-0 rounded-xl object-cover object-top"
              />
              <div className="min-w-0">
                <span className="font-mono-eyebrow text-[10px] tracking-[0.16em] text-[#DEB545] uppercase">
                  {selectedCase.category}
                </span>
                <p className="truncate font-serif-editorial text-xl font-semibold text-white">
                  {selectedCase.shortTitle}
                </p>
                <p className="mt-0.5 text-xs text-white/70">{selectedCase.legalNote}</p>
              </div>
            </div>

            {/* Clean Message Preview */}
            <div className="mt-5 rounded-2xl border border-white/15 bg-[#091D38] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Mensaje que se enviará a WhatsApp
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-white/75 hover:text-[#DEB545]"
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
              <pre className="mt-3 max-h-52 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-white/85">
                {formattedMessage}
              </pre>
            </div>
          </div>

          {/* Right: Crisp White Form Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 text-[#061830] shadow-2xl sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4">
              {/* Case Selector */}
              <div>
                <label
                  htmlFor="case-select"
                  className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase"
                >
                  Caso o trámite legal *
                </label>
                <select
                  id="case-select"
                  value={selectedCase.id}
                  onChange={(e) => onSelectCaseById(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#061830]/20 bg-[#F7F6F2] px-4 py-3 text-sm font-bold text-[#061830] focus:border-[#061830] focus:bg-white focus:outline-none"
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
                <div className="grid gap-3.5 rounded-xl border border-[#061830]/10 bg-[#F7F6F2] p-4 sm:grid-cols-2">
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
                          className="mt-1.5 w-full rounded-lg border border-[#061830]/15 bg-white px-3 py-2.5 text-sm text-[#061830] focus:border-[#061830] focus:outline-none"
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
                          className="mt-1.5 w-full rounded-lg border border-[#061830]/15 bg-white px-3 py-2.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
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
                    className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase"
                  >
                    Tu nombre completo *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej: María Pérez Quispe"
                    className="mt-1.5 w-full rounded-xl border border-[#061830]/20 bg-white px-4 py-2.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="region-select"
                    className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase"
                  >
                    Ciudad / Región *
                  </label>
                  <select
                    id="region-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#061830]/20 bg-white px-4 py-2.5 text-sm text-[#061830] focus:border-[#061830] focus:outline-none"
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
                    className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase"
                  >
                    Celular (opcional)
                  </label>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 987 654 321"
                    className="mt-1.5 w-full rounded-xl border border-[#061830]/20 bg-white px-4 py-2.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase">
                    Nivel de urgencia
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {URGENCY_OPTIONS.map((opt) => {
                      const active = urgency === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setUrgency(opt)}
                          className={`cursor-pointer rounded-lg border px-2 py-2.5 text-center text-xs font-bold transition-colors ${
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

              {/* Brief */}
              <div>
                <label
                  htmlFor="case-details"
                  className="block text-xs font-bold tracking-wider text-[#4B596E] uppercase"
                >
                  Cuéntanos brevemente tu caso
                </label>
                <textarea
                  id="case-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe brevemente qué ocurrió o qué documentos tienes..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#061830]/20 bg-white px-4 py-2.5 text-sm text-[#061830] placeholder:text-[#7A879A] focus:border-[#061830] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#188F49] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition-colors hover:bg-[#13743B]"
              >
                <Send className="h-4 w-4" />
                Enviar consulta al WhatsApp {FIRM_CONFIG.whatsappDisplay}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-[#64748B]">
                <Lock className="h-3.5 w-3.5 text-[#A87D16]" />
                100% confidencial · {FIRM_CONFIG.schedule}
              </p>

              {submittedUrl && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                  <p className="font-bold">Se abrió WhatsApp con tu consulta lista.</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#188F49] px-4 py-2 text-xs font-bold text-white"
                    >
                      Abrir WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-bold text-emerald-950"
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
