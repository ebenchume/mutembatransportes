import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import {
  MTSL_CONTACT,
  QUOTE_SERVICE_OPTIONS,
  QUOTE_VEHICLE_OPTIONS,
} from '../data/mtslData';

export interface QuotePrefill {
  vehicle?: string;
  service?: string;
  notes?: string;
  timestamp: number;
}

interface QuoteFormSectionProps {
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

const INITIAL_FORM: FormState = {
  nome: '',
  empresa: '',
  telefone: '',
  servico: QUOTE_SERVICE_OPTIONS[0],
  viatura: QUOTE_VEHICLE_OPTIONS[0],
  dataInicio: '',
  dataFim: '',
  partida: '',
  destino: '',
  observacoes: '',
};

export function QuoteFormSection({ prefill }: QuoteFormSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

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
      'Olá MTSL, gostaria de solicitar uma cotação:',
      '',
      `*Nome:* ${data.nome.trim()}`,
      data.empresa.trim() ? `*Empresa:* ${data.empresa.trim()}` : null,
      `*Telefone:* ${data.telefone.trim()}`,
      `*Serviço:* ${data.servico}`,
      `*Tipo de viatura/equipamento:* ${data.viatura}`,
      data.dataInicio || data.dataFim
        ? `*Datas:* ${data.dataInicio || 'A confirmar'}${data.dataFim ? ` até ${data.dataFim}` : ''}`
        : null,
      data.partida.trim() ? `*Local de partida:* ${data.partida.trim()}` : null,
      data.destino.trim() ? `*Destino:* ${data.destino.trim()}` : null,
      data.observacoes.trim() ? `*Observações:* ${data.observacoes.trim()}` : null,
    ].filter(Boolean);

    return linhas.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.nome.trim()) {
      setError('Por favor, indique o seu nome completo.');
      return;
    }

    const phoneDigits = form.telefone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError('Por favor, indique um número de telefone válido.');
      return;
    }

    if (form.dataInicio && form.dataFim && form.dataFim < form.dataInicio) {
      setError('A data de término não pode ser anterior à data de início.');
      return;
    }

    const message = buildWhatsAppMessage(form);
    const url = `https://wa.me/${MTSL_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(message)}`;
    setSubmittedUrl(url);

    // Open WhatsApp safely via a transient anchor (works reliably without popup-blocker issues)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const inputClass =
    'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B7A85] focus:outline-none focus:ring-2 focus:ring-[#0B7A85]/20 min-h-[44px]';

  return (
    <section id="cotacao" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column context */}
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#0B7A85]">Pedido de cotação</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] sm:text-4xl">
              Solicite uma proposta para a sua operação
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Preencha os dados do serviço pretendido. Ao enviar, a mensagem é preparada
              automaticamente para o nosso atendimento no WhatsApp.
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div>
                <dt className="text-slate-500">WhatsApp directo</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] tabular-nums">
                  {MTSL_CONTACT.phonePrimary}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Linha alternativa</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] tabular-nums">
                  {MTSL_CONTACT.phoneSecondary}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Correio electrónico</dt>
                <dd className="mt-0.5 font-semibold text-[#0F2D59] break-all">
                  {MTSL_CONTACT.email}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-nome" className="block text-sm font-medium text-slate-800">
                    Nome <span className="text-[#C81E2B]">*</span>
                  </label>
                  <input
                    id="q-nome"
                    type="text"
                    required
                    value={form.nome}
                    onChange={(e) => updateField('nome', e.target.value)}
                    placeholder="O seu nome completo"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="q-empresa" className="block text-sm font-medium text-slate-800">
                    Empresa
                  </label>
                  <input
                    id="q-empresa"
                    type="text"
                    value={form.empresa}
                    onChange={(e) => updateField('empresa', e.target.value)}
                    placeholder="Nome da empresa (opcional)"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="q-telefone" className="block text-sm font-medium text-slate-800">
                    Telefone <span className="text-[#C81E2B]">*</span>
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
                  <label htmlFor="q-servico" className="block text-sm font-medium text-slate-800">
                    Serviço
                  </label>
                  <select
                    id="q-servico"
                    value={form.servico}
                    onChange={(e) => updateField('servico', e.target.value)}
                    className={inputClass}
                  >
                    {QUOTE_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="q-viatura" className="block text-sm font-medium text-slate-800">
                    Tipo de viatura
                  </label>
                  <select
                    id="q-viatura"
                    value={form.viatura}
                    onChange={(e) => updateField('viatura', e.target.value)}
                    className={inputClass}
                  >
                    {QUOTE_VEHICLE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-data-inicio"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Data de início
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
                  <label htmlFor="q-data-fim" className="block text-sm font-medium text-slate-800">
                    Data de término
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
                  <label htmlFor="q-partida" className="block text-sm font-medium text-slate-800">
                    Local de partida
                  </label>
                  <input
                    id="q-partida"
                    type="text"
                    value={form.partida}
                    onChange={(e) => updateField('partida', e.target.value)}
                    placeholder="Ex.: Maputo"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="q-destino" className="block text-sm font-medium text-slate-800">
                    Destino
                  </label>
                  <input
                    id="q-destino"
                    type="text"
                    value={form.destino}
                    onChange={(e) => updateField('destino', e.target.value)}
                    placeholder="Ex.: Beira, Tete ou além-fronteiras"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="q-observacoes"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Observações
                  </label>
                  <textarea
                    id="q-observacoes"
                    rows={4}
                    value={form.observacoes}
                    onChange={(e) => updateField('observacoes', e.target.value)}
                    placeholder="Número de passageiros, tipo de carga, requisitos de logística ou outras informações relevantes."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0B7A85] focus:outline-none focus:ring-2 focus:ring-[#0B7A85]/20"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-md border border-[#C81E2B]/30 bg-[#C81E2B]/5 px-4 py-3 text-sm font-medium text-[#A51621]"
                >
                  {error}
                </p>
              )}

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-3 rounded-md border border-[#0B7A85]/30 bg-[#0B7A85]/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B7A85]" />
                    <p className="text-sm text-slate-800">
                      Pedido preparado. Caso o WhatsApp não abra automaticamente, utilize a
                      ligação directa ao lado.
                    </p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B7A85] px-4 py-2 text-sm font-semibold text-white hover:bg-[#085E67] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Abrir WhatsApp
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Os campos assinalados com * são obrigatórios.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enviar pedido no WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
