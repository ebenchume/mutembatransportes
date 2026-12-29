import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Download, Maximize2, MessageCircle, WifiOff } from 'lucide-react';
import {
  CATALOG_PDF_URL,
  MEDIA_ASSETS,
  MTSL_CONTACT,
  type FleetCategory,
  type GalleryItem,
} from './data/mtslData';
import {
  LANGUAGE_LABELS,
  TRANSLATIONS,
  type Language,
} from './data/translations';
import { usePWAInstall } from './hooks/usePWAInstall';
import { BrandMark } from './components/BrandMark';
import { CatalogReaderModal } from './components/CatalogReaderModal';
import { CatalogSection } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { EquipmentArtwork } from './components/EquipmentArtwork';
import { Header } from './components/Header';
import { HolidayBanner, HolidayGreetingModal } from './components/HolidayGreeting';
import { InstallAppModal } from './components/InstallAppModal';
import { Lightbox } from './components/Lightbox';
import { PricingSection } from './components/PricingSection';
import { QuoteFormSection, type QuotePrefill } from './components/QuoteFormSection';
import { WeatherSection } from './components/WeatherSection';

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem('mtsl_lang');
    if (saved === 'pt' || saved === 'en' || saved === 'fr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

function getInitialDark(): boolean {
  try {
    return localStorage.getItem('mtsl_theme') === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [fleetFilter, setFleetFilter] = useState<FleetCategory>('Todos');
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number;
    categoryMap?: Record<string, string>;
  } | null>(null);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);
  const [holidayModalOpen, setHolidayModalOpen] = useState(false);
  const [holidayBannerDismissed, setHolidayBannerDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('mtsl_holiday_2027_dismissed') === '1';
    } catch {
      return false;
    }
  });
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const pwa = usePWAInstall();
  const t = TRANSLATIONS[lang];

  // Sync language preference with <html lang>, <title>, and localStorage
  useEffect(() => {
    document.documentElement.lang = LANGUAGE_LABELS[lang].htmlLang;
    document.title = t.metaTitle;
    try {
      localStorage.setItem('mtsl_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.metaTitle]);

  // Sync dark mode class on <html> and localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('mtsl_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Monitor real browser connectivity for offline banner
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fleetCategoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of t.fleet.categories) {
      map[c.key] = c.label;
    }
    return map;
  }, [t.fleet.categories]);

  const filteredFleet = useMemo(() => {
    if (fleetFilter === 'Todos') return t.fleet.items;
    return t.fleet.items.filter((item) => item.category === fleetFilter);
  }, [fleetFilter, t.fleet.items]);

  const scrollToQuote = (prefill?: Partial<QuotePrefill>) => {
    if (prefill) {
      setQuotePrefill({ ...prefill, timestamp: Date.now() });
    }
    const target = document.getElementById('cotacao');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappDirectUrl = `https://wa.me/${MTSL_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(
    t.hero.whatsappGreeting
  )}`;

  const handleSelectPriceVehicle = (vehicleOption: string, periodLabel: string) => {
    scrollToQuote({
      service: t.quote.serviceOptions[t.pricing.rentalServiceOptionIndex],
      vehicle: vehicleOption,
      notes: `${t.quote.prefillPeriodPrefix} ${periodLabel}.`,
    });
  };

  const handleQuoteFromLightbox = (itemTitle: string) => {
    scrollToQuote({
      notes: `${t.quote.prefillItemPrefix} ${itemTitle}.`,
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onRequestQuote={() => scrollToQuote()}
        onOpenInstall={() => setInstallModalOpen(true)}
        showInstallAction={!pwa.isInstalled}
      />

      <main className="pt-16">
        {/* Mensagem de Boas Festas — Natal e Próspero Ano Novo 2027 */}
        {!holidayBannerDismissed && (
          <HolidayBanner
            t={t.holiday}
            onOpenModal={() => setHolidayModalOpen(true)}
            onDismiss={() => {
              setHolidayBannerDismissed(true);
              try {
                sessionStorage.setItem('mtsl_holiday_2027_dismissed', '1');
              } catch {
                // ignore storage errors
              }
            }}
          />
        )}

        {/* 2. INÍCIO (HERO) */}
        <section id="inicio" className="relative isolate overflow-hidden bg-[#0F2D59]">
          <img
            src={MEDIA_ASSETS.heroCoach}
            alt="Frota de viaturas Toyota Coaster da MTSL em Maputo"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1E3D]/92 via-[#0F2D59]/80 to-[#0B7A85]/45"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-wide text-white/85">
                {MTSL_CONTACT.companyFull}
              </p>

              <h1 className="mt-4 text-[clamp(2.1rem,4.5vw,3.6rem)] font-bold leading-[1.1] tracking-tight text-white">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                {t.hero.slogan}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToQuote()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C81E2B] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2D59]"
                >
                  {t.ctaQuote}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/60 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.hero.whatsappCta}
                </a>

                <button
                  type="button"
                  onClick={() => setCatalogModalOpen(true)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/35 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {t.catalog.readOnlineBtn}
                </button>

                {!pwa.isInstalled && (
                  <button
                    type="button"
                    onClick={() => setInstallModalOpen(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/35 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.ctaInstall}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SOBRE NÓS */}
        <section id="sobre" className="bg-white py-16 sm:py-24 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                  {t.about.kicker}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                  {t.about.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  {t.about.p1Start ? `${t.about.p1Start} ` : ''}
                  <strong className="font-semibold text-[#0F2D59] dark:text-white">
                    {MTSL_CONTACT.companyFull}
                  </strong>{' '}
                  {t.about.p1End}
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.about.p2}
                </p>
                <p className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {t.about.metaLeft}
                  <span aria-hidden="true"> · </span>
                  {t.about.metaRight}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg bg-slate-100 h-full dark:bg-slate-900">
                  <img
                    src={MEDIA_ASSETS.suvPickup}
                    alt={t.about.imageAlt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. VALORES */}
        <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.values.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-3xl">
                {t.values.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-5 dark:border-slate-800">
              {t.values.items.map((value) => (
                <div key={value.index}>
                  <p className="text-sm font-semibold text-[#C81E2B] dark:text-[#F87171] tabular-nums">
                    {value.index}.
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0F2D59] dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SERVIÇOS DE TRANSPORTE */}
        <section
          id="servicos"
          className="border-t border-slate-200 bg-white py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.transport.kicker}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                {t.transport.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                {t.transport.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.transport.items.map((service) => (
                <article
                  key={service.title}
                  className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-[#0B7A85]/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#66DCE8]/50"
                >
                  <div>
                    <p className="text-xs font-medium text-[#0B7A85] dark:text-[#66DCE8]">
                      {service.meta}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#0F2D59] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LIMPEZA E MANUTENÇÃO */}
        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                  {t.cleaning.kicker}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                  {t.cleaning.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.cleaning.subtitle}
                </p>

                <div className="mt-8 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                  <img
                    src={MEDIA_ASSETS.cleaning}
                    alt={t.cleaning.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {t.cleaning.items.map((service) => (
                  <article
                    key={service.title}
                    className="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-[#0B7A85]/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#66DCE8]/50"
                  >
                    <h3 className="text-base font-bold text-[#0F2D59] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FROTA DISPONÍVEL */}
        <section
          id="frota"
          className="border-t border-slate-200 bg-white py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                  {t.fleet.kicker}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                  {t.fleet.title}
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                  {t.fleet.subtitle}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900"
                role="tablist"
                aria-label={t.fleet.filterLabel}
              >
                {t.fleet.categories.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={fleetFilter === key}
                    onClick={() => setFleetFilter(key)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] ${
                      fleetFilter === key
                        ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                        : 'text-slate-700 hover:bg-white hover:text-[#0F2D59] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredFleet.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: filteredFleet,
                      index: idx,
                      categoryMap: fleetCategoryLabelMap,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-[#0B7A85] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#66DCE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading={idx < 8 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: item.imagePosition ?? 'center center' }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <EquipmentArtwork kind={item.artwork ?? 'sedan'} title={item.title} />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-[#0F2D59] opacity-90 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-900/90 dark:text-white"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#0B7A85] dark:text-[#66DCE8]">
                      {fleetCategoryLabelMap[item.category] ?? item.category}
                      <span aria-hidden="true"> · </span>
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#0F2D59] group-hover:text-[#0B7A85] dark:text-white dark:group-hover:text-[#66DCE8] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. MÁQUINAS DE CONSTRUÇÃO CIVIL E MINERAÇÃO */}
        <section
          id="maquinas"
          className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24 dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0B7A85] dark:text-[#66DCE8]">
                {t.machinery.kicker}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2D59] dark:text-white sm:text-4xl">
                {t.machinery.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                {t.machinery.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.machinery.items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxState({ items: t.machinery.items, index: idx })}
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-[#0B7A85] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#66DCE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F2D59]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: item.imagePosition ?? 'center center' }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <EquipmentArtwork kind={item.artwork ?? 'excavator'} title={item.title} />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-[#0F2D59] opacity-90 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-900/90 dark:text-white"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#0B7A85] dark:text-[#66DCE8]">
                      {item.category}
                      <span aria-hidden="true"> · </span>
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#0F2D59] group-hover:text-[#0B7A85] dark:text-white dark:group-hover:text-[#66DCE8] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 9. COMPROMISSO */}
        <section className="bg-[#0F2D59] py-16 text-white sm:py-20 dark:bg-[#0B2244]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#5DD3DF]">{t.commitment.kicker}</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.commitment.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                {t.commitment.pillars.map((pillar) => (
                  <div key={pillar.label}>
                    <h3 className="text-lg font-bold text-white">{pillar.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. TABELA DE PREÇOS */}
        <PricingSection t={t.pricing} onSelectVehicleForQuote={handleSelectPriceVehicle} />

        {/* 10B. CATÁLOGO PDF */}
        <CatalogSection t={t.catalog} onOpenReader={() => setCatalogModalOpen(true)} />

        {/* 11. FORMULÁRIO DE COTAÇÃO */}
        <QuoteFormSection t={t.quote} prefill={quotePrefill} />

        {/* 12. CONTACTOS E MAPA */}
        <ContactSection t={t.contact} />

        {/* 12B. SISTEMA DE METEOROLOGIA (MOÇAMBIQUE E CORREDORES) */}
        <WeatherSection t={t.weather} lang={lang} />
      </main>

      {/* 13. RODAPÉ */}
      <footer className="border-t border-slate-200 bg-[#0A1E3D] text-white dark:border-slate-800 dark:bg-[#061327]">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pb-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandMark inverted />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                {MTSL_CONTACT.companyFull}
              </p>
              <p className="mt-2 text-sm text-white/65">{t.hero.slogan}</p>

              {!pwa.isInstalled && (
                <button
                  type="button"
                  onClick={() => setInstallModalOpen(true)}
                  className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/25 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.footer.installAppLink}
                </button>
              )}
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-white">{t.footer.quickLinks}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/75">
                {t.nav.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#cotacao" className="hover:text-white transition-colors">
                    {t.ctaQuote}
                  </a>
                </li>
                <li>
                  <a
                    href={CATALOG_PDF_URL}
                    download="Catalogo-MTSL.pdf"
                    className="hover:text-white transition-colors"
                  >
                    {t.catalog.downloadPdfBtn}
                  </a>
                </li>
                <li>
                  <a href="#meteorologia" className="hover:text-white transition-colors">
                    {t.weather.kicker}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setHolidayModalOpen(true)}
                    className="text-left hover:text-white transition-colors"
                  >
                    {t.holiday.footerLink}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white">{t.footer.contacts}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-white/75 tabular-nums">
                <li>
                  <a
                    href={`tel:+${MTSL_CONTACT.phonePrimaryRaw}`}
                    className="hover:text-white transition-colors"
                  >
                    {MTSL_CONTACT.phonePrimary}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+${MTSL_CONTACT.phoneSecondaryRaw}`}
                    className="hover:text-white transition-colors"
                  >
                    {MTSL_CONTACT.phoneSecondary}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${MTSL_CONTACT.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {MTSL_CONTACT.email}
                  </a>
                </li>
                <li className="pt-1 text-white/65">{MTSL_CONTACT.address}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between sm:pr-40">
            <p>© MTSL – Mutemba Transportes e Serviços, Lda.</p>
            <p>
              {t.footer.developedBy}{' '}
              <a
                href="mailto:ebenchume@sapo.mz"
                aria-label={t.footer.devEmailAria}
                className="text-inherit no-underline hover:text-inherit focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60 rounded"
              >
                echpro, ei.
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Offline indicator */}
      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 shadow-lg dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100"
        >
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.offlineNotice}</span>
        </div>
      )}

      {/* Botão flutuante de WhatsApp (+258 84 66 89 525) */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.hero.whatsappCta}: ${MTSL_CONTACT.phonePrimary}`}
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B7A85] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#085E67] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] focus-visible:ring-offset-2 sm:h-13 sm:w-auto sm:gap-2 sm:rounded-full sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline whitespace-nowrap">WhatsApp</span>
      </a>

      {/* Lightbox para ampliação da frota e maquinaria */}
      <Lightbox
        items={lightboxState?.items ?? []}
        currentIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        onRequestQuoteFor={handleQuoteFromLightbox}
        labels={t.lightbox}
        quoteLabel={t.ctaQuote}
        categoryLabelMap={lightboxState?.categoryMap}
      />

      {/* Interactive Catalog Reader & PDF Preview Modal */}
      <CatalogReaderModal
        open={catalogModalOpen}
        onClose={() => setCatalogModalOpen(false)}
        t={t}
      />

      {/* Mensagem de Natal e Próspero Ano Novo 2027 */}
      <HolidayGreetingModal
        open={holidayModalOpen}
        onClose={() => setHolidayModalOpen(false)}
        t={t.holiday}
      />

      {/* PWA Install Modal (Android / iOS / Windows) */}
      <InstallAppModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        t={t.install}
        isInstallable={pwa.isInstallable}
        isInstalled={pwa.isInstalled}
        detectedPlatform={pwa.platform}
        onInstall={pwa.install}
      />
    </div>
  );
}
