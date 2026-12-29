import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DAILY_PRICES, MONTHLY_PRICES } from '../data/mtslData';

interface PricingSectionProps {
  onSelectVehicleForQuote: (vehicleOption: string, periodLabel: string) => void;
}

type BillingTab = 'diario' | 'mensal';

export function PricingSection({ onSelectVehicleForQuote }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<BillingTab>('diario');

  return (
    <section id="precos" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B7A85]">Tabela indicativa</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] sm:text-4xl">
              Preços de referência em meticais (MT)
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Consulte os valores de aluguer diário e mensal para as principais categorias da
              nossa frota.
            </p>
          </div>

          {/* Interactive segmented tabs */}
          <div
            role="tablist"
            aria-label="Modalidade de preço"
            className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'diario'}
              onClick={() => setActiveTab('diario')}
              className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] ${
                activeTab === 'diario'
                  ? 'bg-[#0F2D59] text-white'
                  : 'text-slate-600 hover:text-[#0F2D59]'
              }`}
            >
              Diário
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mensal'}
              onClick={() => setActiveTab('mensal')}
              className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] ${
                activeTab === 'mensal'
                  ? 'bg-[#0F2D59] text-white'
                  : 'text-slate-600 hover:text-[#0F2D59]'
              }`}
            >
              Mensal
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {activeTab === 'diario' ? (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                      <th className="px-6 py-4">Viatura</th>
                      <th className="px-6 py-4 text-right">Viatura (MT)</th>
                      <th className="px-6 py-4 text-right">Logística (MT)</th>
                      <th className="px-6 py-4 text-right">Total diário (MT)</th>
                      <th className="px-6 py-4 text-right">Acção</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {DAILY_PRICES.map((row) => (
                      <tr key={row.vehicle} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-6 py-5 font-semibold text-[#0F2D59]">{row.vehicle}</td>
                        <td className="px-6 py-5 text-right text-slate-700 tabular-nums">
                          {row.base}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 tabular-nums">
                          + {row.logistics}
                        </td>
                        <td className="px-6 py-5 text-right text-base font-bold text-[#0F2D59] tabular-nums">
                          {row.total} MT
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectVehicleForQuote(row.quoteOption, 'Diário')}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E2B] hover:text-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded px-1 py-0.5"
                          >
                            Cotar
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <div className="divide-y divide-slate-200 md:hidden">
                {DAILY_PRICES.map((row) => (
                  <div key={row.vehicle} className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-[#0F2D59]">{row.vehicle}</h3>
                        <p className="mt-1 text-sm text-slate-600 tabular-nums">
                          Viatura: {row.base} MT · Logística: {row.logistics} MT
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#0F2D59] tabular-nums whitespace-nowrap shrink-0">
                        {row.total} MT
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectVehicleForQuote(row.quoteOption, 'Diário')}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] hover:text-[#0B7A85] transition-colors"
                    >
                      Pedir cotação diária
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                      <th className="px-6 py-4">Viatura</th>
                      <th className="px-6 py-4 text-right">Viatura (MT)</th>
                      <th className="px-6 py-4 text-right">Logística (MT)</th>
                      <th className="px-6 py-4 text-right">Total mensal (MT)</th>
                      <th className="px-6 py-4 text-right">Acção</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {MONTHLY_PRICES.map((row) => (
                      <tr key={row.vehicle} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-6 py-5 font-semibold text-[#0F2D59]">{row.vehicle}</td>
                        <td className="px-6 py-5 text-right text-slate-700 tabular-nums">
                          {row.base}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 tabular-nums">
                          {row.logistics ? `+ ${row.logistics}` : '—'}
                        </td>
                        <td className="px-6 py-5 text-right text-base font-bold text-[#0F2D59] tabular-nums">
                          {row.total} MT
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectVehicleForQuote(row.quoteOption, 'Mensal')}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E2B] hover:text-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded px-1 py-0.5"
                          >
                            Cotar
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <div className="divide-y divide-slate-200 md:hidden">
                {MONTHLY_PRICES.map((row) => (
                  <div key={row.vehicle} className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-[#0F2D59]">{row.vehicle}</h3>
                        <p className="mt-1 text-sm text-slate-600 tabular-nums">
                          {row.logistics
                            ? `Viatura: ${row.base} MT · Logística: ${row.logistics} MT`
                            : 'Valor mensal de referência'}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#0F2D59] tabular-nums whitespace-nowrap shrink-0">
                        {row.total} MT
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectVehicleForQuote(row.quoteOption, 'Mensal')}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] hover:text-[#0B7A85] transition-colors"
                    >
                      Pedir cotação mensal
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Nota: <strong className="font-semibold text-slate-800">Preços sujeitos a confirmação; condições de IVA na cotação.</strong>
        </p>
      </div>
    </section>
  );
}
