import { BookOpen, Check, Download, FileText } from 'lucide-react';
import { CATALOG_PDF_URL, MEDIA_ASSETS, MTSL_CONTACT } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';

interface CatalogSectionProps {
  t: TranslationContent['catalog'];
  onOpenReader: () => void;
}

export function CatalogSection({ t, onOpenReader }: CatalogSectionProps) {
  return (
    <section
      id="catalogo"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Brochure cover preview */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#0A1E3D] p-6 text-white sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center rounded bg-white px-2.5 py-1.5">
                  <img
                    src={`${import.meta.env.BASE_URL}logo-mtsl.png`}
                    alt="MTSL"
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#66DCE8]">
                  {t.coverBadge}
                </span>
              </div>

              <div className="my-6 overflow-hidden rounded-lg border border-white/15 bg-slate-900">
                <img
                  src={MEDIA_ASSETS.heroCoach}
                  alt="Frota MTSL"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </div>

              <div>
                <div className="mb-2 h-1 w-10 rounded bg-[#C81E2B]" aria-hidden="true" />
                <p className="text-lg font-bold leading-snug text-white">
                  {MTSL_CONTACT.companyShort} — {t.coverSubtitle}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
                  <FileText className="h-3.5 w-3.5 text-[#66DCE8]" aria-hidden="true" />
                  {t.fileInfo}
                </p>
              </div>
            </div>

            {/* Copy & Actions */}
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.subtitle}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {t.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A85] dark:text-[#66DCE8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onOpenReader}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0F2D59] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B4B8A] dark:bg-[#0B7A85] dark:hover:bg-[#09646D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {t.readOnlineBtn}
                </button>

                <a
                  href={CATALOG_PDF_URL}
                  download="Catalogo-MTSL.pdf"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#0F2D59] transition-colors hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-[#66DCE8] dark:hover:text-[#66DCE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.downloadPdfBtn}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
