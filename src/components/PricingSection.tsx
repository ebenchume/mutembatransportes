import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface PricingSectionProps {
  t: TranslationContent['pricing'];
  onSelectVehicleForQuote: (vehicleOption: string, periodLabel: string) => void;
}

type BillingTab = 'diario' | 'mensal';

export function PricingSection({ t, onSelectVehicleForQuote }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<BillingTab>('diario');

  return (
    <section
      id="precos"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">{t.kicker}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{t.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.tabGroupLabel}
            className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start md:self-auto dark:border-slate-700 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'diario'}
              onClick={() => setActiveTab('diario')}
              className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] ${
                activeTab === 'diario'
                  ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                  : 'text-slate-600 hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t.tabDaily}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'mensal'}
              onClick={() => setActiveTab('mensal')}
              className={`min-h-[40px] rounded-md px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] ${
                activeTab === 'mensal'
                  ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                  : 'text-slate-600 hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t.tabMonthly}
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {activeTab === 'diario' ? (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                      <th className="px-6 py-4">{t.colVehicle}</th>
                      <th className="px-6 py-4 text-right">{t.colBase}</th>
                      <th className="px-6 py-4 text-right">{t.colLogistics}</th>
                      <th className="px-6 py-4 text-right">{t.colTotalDaily}</th>
                      <th className="px-6 py-4 text-right">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
                    {t.daily.map((row) => (
                      <tr
                        key={row.vehicle}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="px-6 py-5 font-semibold text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                          {row.base}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                          + {row.logistics}
                        </td>
                        <td className="px-6 py-5 text-right text-base font-bold text-[#0F2D59] dark:text-white tabular-nums">
                          {row.total} MT
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectVehicleForQuote(row.quoteOption, t.periodDailyLabel)
                            }
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E2B] hover:text-[#A51621] dark:text-[#F87171] dark:hover:text-[#FCA5A5] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded px-1 py-0.5"
                          >
                            {t.btnQuote}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 md:hidden">
                {t.daily.map((row) => (
                  <div key={row.vehicle} className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                          {t.mobileBasePrefix} {row.base} MT · {t.mobileLogisticsPrefix}{' '}
                          {row.logistics} MT
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#0F2D59] dark:text-white tabular-nums whitespace-nowrap shrink-0">
                        {row.total} MT
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectVehicleForQuote(row.quoteOption, t.periodDailyLabel)
                      }
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:text-slate-100 dark:hover:border-[#66DCE8] dark:hover:text-[#66DCE8] transition-colors"
                    >
                      {t.btnQuoteDaily}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                      <th className="px-6 py-4">{t.colVehicle}</th>
                      <th className="px-6 py-4 text-right">{t.colBase}</th>
                      <th className="px-6 py-4 text-right">{t.colLogistics}</th>
                      <th className="px-6 py-4 text-right">{t.colTotalMonthly}</th>
                      <th className="px-6 py-4 text-right">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
                    {t.monthly.map((row) => (
                      <tr
                        key={row.vehicle}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="px-6 py-5 font-semibold text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                          {row.base}
                        </td>
                        <td className="px-6 py-5 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                          {row.logistics ? `+ ${row.logistics}` : '—'}
                        </td>
                        <td className="px-6 py-5 text-right text-base font-bold text-[#0F2D59] dark:text-white tabular-nums">
                          {row.total} MT
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectVehicleForQuote(row.quoteOption, t.periodMonthlyLabel)
                            }
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E2B] hover:text-[#A51621] dark:text-[#F87171] dark:hover:text-[#FCA5A5] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded px-1 py-0.5"
                          >
                            {t.btnQuote}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 md:hidden">
                {t.monthly.map((row) => (
                  <div key={row.vehicle} className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-bold text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                          {row.logistics
                            ? `${t.mobileBasePrefix} ${row.base} MT · ${t.mobileLogisticsPrefix} ${row.logistics} MT`
                            : t.mobileMonthlyNote}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#0F2D59] dark:text-white tabular-nums whitespace-nowrap shrink-0">
                        {row.total} MT
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectVehicleForQuote(row.quoteOption, t.periodMonthlyLabel)
                      }
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-200 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:text-slate-100 dark:hover:border-[#66DCE8] dark:hover:text-[#66DCE8] transition-colors"
                    >
                      {t.btnQuoteMonthly}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          {t.noteLabel}{' '}
          <strong className="font-semibold text-slate-800 dark:text-slate-100">
            {t.noteText}
          </strong>
        </p>
      </div>
    </section>
  );
}
