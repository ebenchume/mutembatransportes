import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { MTSL_CONTACT } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';

export interface QuotePrefill {
  vehicle?: string;
  service?: string;
  notes?: string;
  timestamp: number;
}

interface QuoteFormSectionProps {
  t: TranslationContent['quote'];
  prefill: QuotePrefill | null;
}

interface FormState {
  nome: string;
  empresa: string;
  telefone: string;
  servico: string;
  viatura: string;
  dataInicio: string;
  dataFim: string;
  partida: string;
  destino: string;
  observacoes: string;
}

export function QuoteFormSection({ t, prefill }: QuoteFormSectionProps) {
  const [form, setForm] = useState<FormState>({
    nome: '',
    empresa: '',
    telefone: '',
    servico: t.serviceOptions[0],
    viatura: t.vehicleOptions[0],
    dataInicio: '',
    dataFim: '',
    partida: '',
    destino: '',
    observacoes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  // Sync select options cleanly when language changes
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      servico: t.serviceOptions.includes(prev.servico) ? prev.servico : t.serviceOptions[0],
      viatura: t.vehicleOptions.includes(prev.viatura) ? prev.viatura : t.vehicleOptions[0],
    }));
  }, [t]);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      ...(prefill.service ? { servico: prefill.service } : {}),
      ...(prefill.vehicle ? { viatura: prefill.vehicle } : {}),
      ...(prefill.notes ? { observacoes: prefill.notes } : {}),
    }));
    setSubmittedUrl(null);
  }, [prefill]);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
    if (submittedUrl) setSubmittedUrl(null);
  };

  const buildWhatsAppMessage = (data: FormState) => {
    const linhas = [
      t.waHeader,
      '',
      `*${t.waName}:* ${data.nome.trim()}`,
      data.empresa.trim() ? `*${t.waCompany}:* ${data.empresa.trim()}` : null,
      `*${t.waPhone}:* ${data.telefone.trim()}`,
      `*${t.waService}:* ${data.servico}`,
      `*${t.waVehicle}:* ${data.viatura}`,
      data.dataInicio || data.dataFim
        ? `*${t.waDates}:* ${data.dataInicio || t.waToConfirm}${
            data.dataFim ? ` ${t.waUntil} ${data.dataFim}` : ''
          }`
        : null,
      data.partida.trim() ? `*${t.waPickup}:* ${data.partida.trim()}` : null,
      data.destino.trim() ? `*${t.waDestination}:* ${data.destino.trim()}` : null,
      data.observacoes.trim() ? `*${t.waNotes}:* ${data.observacoes.trim()}` : null,
    ].filter(Boolean);

    return linhas.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.nome.trim()) {
      setError(t.errName);
      return;
    }

    const phoneDigits = form.telefone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError(t.errPhone);
      return;
    }

    if (form.dataInicio && form.dataFim && form.dataFim < form.dataInicio) {
      setError(t.errDates);
      return;
    }

    const message = buildWhatsAppMessage(form);
    const url = `https://wa.me/${MTSL_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(message)}`;
    setSubmittedUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const inputClass =
    'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B7A85] focus:outline-none focus:ring-2 focus:ring-[#0B7A85]/20 min-h-[44px] dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500';

  return (
    <section
      id="cotacao"
      className="border-t border-slate-200 bg-white py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">{t.kicker}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.subtitle}
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">{t.directWhatsapp}</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] dark:text-white tabular-nums">
                  {MTSL_CONTACT.phonePrimary}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">{t.altPhone}</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] dark:text-white tabular-nums">
                  {MTSL_CONTACT.phoneSecondary}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">{t.email}</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] dark:text-white break-all">
                  {MTSL_CONTACT.email}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="q-nome"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelName} <span className="text-[#C81E2B] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="q-nome"
                    type="text"
                    required
                    value={form.nome}
                    onChange={(e) => updateField('nome', e.target.value)}
                    placeholder={t.placeholderName}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-empresa"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelCompany}
                  </label>
                  <input
                    id="q-empresa"
                    type="text"
                    value={form.empresa}
                    onChange={(e) => updateField('empresa', e.target.value)}
                    placeholder={t.placeholderCompany}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-telefone"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelPhone} <span className="text-[#C81E2B] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="q-telefone"
                    type="tel"
                    required
                    value={form.telefone}
                    onChange={(e) => updateField('telefone', e.target.value)}
                    placeholder="+258 84 000 0000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-servico"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelService}
                  </label>
                  <select
                    id="q-servico"
                    value={form.servico}
                    onChange={(e) => updateField('servico', e.target.value)}
                    className={inputClass}
                  >
                    {t.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="q-viatura"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelVehicle}
                  </label>
                  <select
                    id="q-viatura"
                    value={form.viatura}
                    onChange={(e) => updateField('viatura', e.target.value)}
                    className={inputClass}
                  >
                    {t.vehicleOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-data-inicio"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelStartDate}
                  </label>
                  <input
                    id="q-data-inicio"
                    type="date"
                    value={form.dataInicio}
                    onChange={(e) => updateField('dataInicio', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-data-fim"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelEndDate}
                  </label>
                  <input
                    id="q-data-fim"
                    type="date"
                    value={form.dataFim}
                    onChange={(e) => updateField('dataFim', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-partida"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelPickup}
                  </label>
                  <input
                    id="q-partida"
                    type="text"
                    value={form.partida}
                    onChange={(e) => updateField('partida', e.target.value)}
                    placeholder={t.placeholderPickup}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="q-destino"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelDestination}
                  </label>
                  <input
                    id="q-destino"
                    type="text"
                    value={form.destino}
                    onChange={(e) => updateField('destino', e.target.value)}
                    placeholder={t.placeholderDestination}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="q-observacoes"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    {t.labelNotes}
                  </label>
                  <textarea
                    id="q-observacoes"
                    rows={4}
                    value={form.observacoes}
                    onChange={(e) => updateField('observacoes', e.target.value)}
                    placeholder={t.placeholderNotes}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B7A85] focus:outline-none focus:ring-2 focus:ring-[#0B7A85]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-md border border-[#C81E2B]/30 bg-[#C81E2B]/5 px-4 py-3 text-sm font-medium text-[#A51621] dark:border-[#F87171]/40 dark:bg-[#C81E2B]/15 dark:text-[#FCA5A5]"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-3 rounded-md border border-[#0B7A85]/30 bg-[#0B7A85]/5 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#66DCE8]/40 dark:bg-[#0B7A85]/15"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]" />
                    <p className="text-sm text-slate-800 dark:text-slate-100">{t.preparedText}</p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B7A85] px-4 py-2 text-sm font-semibold text-white hover:bg-[#085E67] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t.openWhatsappBtn}
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.requiredNote}</p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.submitBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
