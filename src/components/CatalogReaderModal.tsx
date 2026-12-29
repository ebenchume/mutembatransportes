import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CATALOG_PDF_URL, MEDIA_ASSETS, MTSL_CONTACT, REAL_PHOTOS } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';

interface CatalogReaderModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent;
}

const TOTAL_SLIDES = 8;

export function CatalogReaderModal({ open, onClose, t }: CatalogReaderModalProps) {
  const [activeTab, setActiveTab] = useState<'visual' | 'pdf'>('visual');
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (activeTab === 'visual') {
        if (e.key === 'ArrowRight') setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
        if (e.key === 'ArrowLeft') setSlide((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, activeTab]);

  if (!open) return null;

  const c = t.catalog;
  const whatsappUrl = `https://wa.me/${MTSL_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(
    t.hero.whatsappGreeting
  )}`;

  const fleetPassengers = [
    { img: REAL_PHOTOS.autocarroInterprovincial, title: 'Autocarro 50–55', sub: 'Interprovincial' },
    { img: REAL_PHOTOS.autocarroClumber, title: 'Autocarro 60–65', sub: 'Grande capacidade' },
    { img: REAL_PHOTOS.autocarroInterior, title: 'Interior Executivo', sub: 'Poltronas reclináveis' },
    { img: REAL_PHOTOS.coasterFrota, title: 'Frota Coaster', sub: 'Diário e mensal' },
    { img: REAL_PHOTOS.quantumPrata, title: 'Toyota Quantum', sub: 'Minibus urbano' },
    { img: REAL_PHOTOS.quantumDupla, title: 'Hiace / Quantum', sub: 'Equipas e eventos' },
  ];

  const fleetExec = [
    { img: REAL_PHOTOS.suvLandCruiser300, title: 'Land Cruiser 300', sub: 'SUV Executivo' },
    { img: REAL_PHOTOS.suvPradoPreto, title: 'Land Cruiser Prado', sub: 'Direcção & protocolo' },
    { img: REAL_PHOTOS.pickupHiluxLegend, title: 'Hilux Legend 4x4', sub: 'Cabine dupla' },
    { img: REAL_PHOTOS.pickupMazdaBt50, title: 'Mazda BT-50 4x4', sub: 'Apoio operacional' },
    { img: REAL_PHOTOS.mercedesClasseE, title: 'Mercedes Classe E', sub: 'Executivo' },
    { img: REAL_PHOTOS.limousineEventos, title: 'Limousine Chrysler', sub: 'Eventos & cerimónias' },
  ];

  const machineryHighlights = [
    { img: REAL_PHOTOS.gruaLiebherr, title: 'Liebherr 30 t', sub: 'Grua móvel' },
    { img: REAL_PHOTOS.escavadorasXcmgFrente, title: 'XCMG XE215C', sub: 'Escavadoras' },
    { img: REAL_PHOTOS.cilindroXcmgSolo, title: 'XCMG XS203J', sub: 'Compactador' },
    { img: REAL_PHOTOS.retroescavadoraXcmg, title: 'XCMG XC8-S2570', sub: 'Retroescavadora' },
    { img: REAL_PHOTOS.camiaoBasculanteShacman, title: 'Shacman 4 Eixos', sub: 'Basculante' },
    { img: REAL_PHOTOS.empilhadorUtilev, title: 'UTILEV', sub: 'Empilhador' },
  ];

  const renderSlide = () => {
    switch (slide) {
      case 0:
        return (
          <div className="overflow-hidden rounded-lg bg-[#0A1E3D] text-white">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <div className="inline-flex items-center rounded bg-white px-3 py-1.5">
                    <img
                      src={`${import.meta.env.BASE_URL}logo-mtsl.png`}
                      alt="MTSL"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#66DCE8]">
                    {c.coverBadge} · Maputo
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
                    {t.hero.title}
                  </h3>
                  <div className="my-4 h-1 w-12 rounded bg-[#C81E2B]" aria-hidden="true" />
                  <p className="text-sm text-white/85">{t.hero.slogan}</p>
                </div>
                <p className="mt-6 text-xs text-white/65">{c.slideCoverNote}</p>
              </div>
              <div className="md:col-span-6">
                <img
                  src={MEDIA_ASSETS.heroCoach}
                  alt="Frota MTSL"
                  className="h-full min-h-[220px] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B7A85] dark:text-[#66DCE8]">
                {t.about.kicker}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#0F2D59] dark:text-white">
                {c.slideAboutTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.about.p1Start ? `${t.about.p1Start} ` : ''}
                <strong className="font-semibold text-[#0F2D59] dark:text-white">
                  {MTSL_CONTACT.companyFull}
                </strong>{' '}
                {t.about.p1End}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.about.p2}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {t.values.items.map((v) => (
                <div
                  key={v.index}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="text-xs font-bold text-[#C81E2B] dark:text-[#F87171] tabular-nums">
                    {v.index}.
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F2D59] dark:text-white">{v.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
                {c.slideServicesTransportTitle}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {t.transport.items.map((s) => (
                  <div
                    key={s.title}
                    className="rounded-md border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-[11px] font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                      {s.meta}
                    </p>
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-white">{s.title}</p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
                {c.slideServicesCleaningTitle}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {t.cleaning.items.map((s) => (
                  <div
                    key={s.title}
                    className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-white">{s.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
              {c.slideFleetPassengerTitle}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {fleetPassengers.map((item) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                  <figcaption className="p-2.5">
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-white">{item.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
              {c.slideFleetExecutiveTitle}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {fleetExec.map((item) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                  <figcaption className="p-2.5">
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-white">{item.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
              {c.slideMachineryTitle}
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {machineryHighlights.map((item) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                  <figcaption className="p-2.5">
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-white">{item.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-5">
            <h3 className="text-xl font-bold text-[#0F2D59] dark:text-white">
              {c.slidePricingTitle}
            </h3>

            <div>
              <p className="mb-2 text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.pricing.tabDaily} (MT)
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead className="bg-[#0F2D59] text-white">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">{t.pricing.colVehicle}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">{t.pricing.colBase}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {t.pricing.colLogistics}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {t.pricing.colTotalDaily}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                    {t.pricing.daily.map((row) => (
                      <tr key={row.vehicle}>
                        <td className="px-4 py-2.5 font-medium text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                          {row.base}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                          {row.logistics}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold tabular-nums text-[#0F2D59] dark:text-[#66DCE8]">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.pricing.tabMonthly} (MT)
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead className="bg-[#0F2D59] text-white">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">{t.pricing.colVehicle}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">{t.pricing.colBase}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {t.pricing.colLogistics}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {t.pricing.colTotalMonthly}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                    {t.pricing.monthly.map((row) => (
                      <tr key={row.vehicle}>
                        <td className="px-4 py-2.5 font-medium text-[#0F2D59] dark:text-white">
                          {row.vehicle}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                          {row.base}
                        </td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                          {row.logistics ?? '—'}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold tabular-nums text-[#0F2D59] dark:text-[#66DCE8]">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="rounded-md border border-[#0B7A85]/40 bg-[#E0F4F6] px-4 py-2.5 text-xs font-medium text-[#0F2D59] dark:border-[#0B7A85]/60 dark:bg-[#0B7A85]/20 dark:text-slate-100">
              <strong className="font-semibold">{t.pricing.noteLabel}</strong> {t.pricing.noteText}
            </p>
          </div>
        );

      default:
        return (
          <div className="rounded-xl bg-[#0A1E3D] p-6 text-white sm:p-8">
            <div className="inline-flex items-center rounded bg-white px-3 py-1.5">
              <img
                src={`${import.meta.env.BASE_URL}logo-mtsl.png`}
                alt="MTSL"
                className="h-7 w-auto object-contain"
              />
            </div>
            <h3 className="mt-5 text-2xl font-bold">{c.slideContactsTitle}</h3>
            <p className="mt-2 max-w-xl text-sm text-white/80">{t.contact.subtitle}</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-lg bg-white/10 p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#66DCE8]" aria-hidden="true" />
                <div className="text-sm tabular-nums">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#66DCE8]">
                    {t.contact.phonesLabel}
                  </p>
                  <p className="mt-1 font-semibold">{MTSL_CONTACT.phonePrimary}</p>
                  <p className="text-white/80">{MTSL_CONTACT.phoneSecondary}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg bg-white/10 p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#66DCE8]" aria-hidden="true" />
                <div className="text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#66DCE8]">
                    {t.contact.emailLabel}
                  </p>
                  <p className="mt-1 break-all font-semibold">{MTSL_CONTACT.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg bg-white/10 p-4 sm:col-span-2">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#66DCE8]" aria-hidden="true" />
                <div className="text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#66DCE8]">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 font-semibold">{MTSL_CONTACT.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B7A85] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#09646D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {c.whatsappBtn}
              </a>
              <a
                href={CATALOG_PDF_URL}
                download="Catalogo-MTSL.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2D59] transition-colors hover:bg-slate-100"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {c.downloadPdfBtn}
              </a>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="truncate text-base font-bold text-[#0F2D59] dark:text-white sm:text-lg">
              {c.title}
            </h2>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline dark:text-slate-400">
              {c.fileInfo}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CATALOG_PDF_URL}
              download="Catalogo-MTSL.pdf"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#C81E2B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#A51621]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{c.downloadPdfBtn}</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={c.closeBtn}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2 sm:px-6 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTab('visual')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'visual'
                  ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                  : 'text-slate-600 hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {c.tabVisual}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pdf')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'pdf'
                  ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                  : 'text-slate-600 hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              {c.tabPdf}
            </button>
          </div>

          <a
            href={CATALOG_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B7A85] hover:underline dark:text-[#66DCE8]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{c.openNewTabBtn}</span>
          </a>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-slate-100/70 p-4 sm:p-6 dark:bg-slate-950/70">
          {activeTab === 'visual' ? (
            <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              {renderSlide()}
            </div>
          ) : (
            <div className="flex h-full min-h-[420px] flex-col gap-3">
              <object
                data={`${CATALOG_PDF_URL}#view=FitH`}
                type="application/pdf"
                className="h-full min-h-[460px] w-full flex-1 rounded-lg border border-slate-200 bg-white dark:border-slate-800"
              >
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                  <FileText className="h-10 w-10 text-[#0B7A85]" aria-hidden="true" />
                  <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">
                    {c.pdfFallbackText}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={CATALOG_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0F2D59] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1B4B8A]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      {c.openNewTabBtn}
                    </a>
                    <a
                      href={CATALOG_PDF_URL}
                      download="Catalogo-MTSL.pdf"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 px-5 py-2 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] dark:border-slate-700 dark:text-slate-100"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {c.downloadPdfBtn}
                    </a>
                  </div>
                </div>
              </object>
            </div>
          )}
        </div>

        {/* Bottom slide controls (visual mode only) */}
        {activeTab === 'visual' && (
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              {c.prevPage}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                {c.pageLabel} {slide + 1} / {TOTAL_SLIDES}
              </span>
              <div className="hidden items-center gap-1 sm:flex">
                {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`${c.pageLabel} ${idx + 1}`}
                    onClick={() => setSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slide
                        ? 'w-5 bg-[#0B7A85] dark:bg-[#66DCE8]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1))}
              disabled={slide === TOTAL_SLIDES - 1}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#0F2D59] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B4B8A] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#0B7A85] dark:hover:bg-[#09646D]"
            >
              {c.nextPage}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
