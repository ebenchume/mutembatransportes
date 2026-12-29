import { useEffect, useState } from 'react';
import { Download, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { LANGUAGE_LABELS, type Language, type TranslationContent } from '../data/translations';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  t: TranslationContent;
  lang: Language;
  onChangeLang: (next: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onRequestQuote: () => void;
  onOpenInstall: () => void;
  showInstallAction: boolean;
}

export function Header({
  t,
  lang,
  onChangeLang,
  isDark,
  onToggleTheme,
  onRequestQuote,
  onOpenInstall,
  showInstallAction,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 border-b ${
        scrolled || menuOpen
          ? 'border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95'
          : 'border-slate-200/70 bg-white/95 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-950/95'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="flex items-center whitespace-nowrap shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] focus-visible:ring-offset-2"
          aria-label={`MTSL – ${t.nav[0]?.label ?? 'Início'}`}
        >
          <BrandMark />
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-700 dark:text-slate-200"
          aria-label="Navegação principal"
        >
          {t.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0B7A85] hover:text-[#0F2D59] dark:hover:text-[#66DCE8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language, Theme, Primary CTA & Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language selector */}
          <label className="relative inline-flex items-center">
            <span className="sr-only">{t.langSelectLabel}</span>
            <Globe
              className="pointer-events-none absolute left-2 h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <select
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as Language)}
              aria-label={t.langSelectLabel}
              className="min-h-[38px] cursor-pointer appearance-none rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-7 pr-3 text-xs font-semibold text-[#0F2D59] transition-colors hover:border-[#0B7A85] focus:border-[#0B7A85] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map((key) => (
                <option key={key} value={key}>
                  {LANGUAGE_LABELS[key].code}
                </option>
              ))}
            </select>
          </label>

          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            title={isDark ? t.themeToLight : t.themeToDark}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[#0F2D59] transition-colors hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#66DCE8] dark:hover:text-[#66DCE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary quote CTA */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C81E2B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] focus-visible:ring-offset-2 min-h-[38px]"
          >
            {t.ctaQuote}
          </button>

          {/* Mobile/tablet hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex xl:hidden items-center justify-center rounded-md border border-slate-200 p-2 text-[#0F2D59] hover:bg-slate-50 transition-colors min-h-[42px] min-w-[42px] dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
            aria-expanded={menuOpen}
            aria-controls="menu-movel"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {menuOpen && (
        <nav
          id="menu-movel"
          aria-label="Navegação móvel"
          className="xl:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg dark:border-slate-800 dark:bg-slate-950"
        >
          <ul className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/80">
            {t.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center py-3 text-base font-medium text-slate-800 hover:text-[#0B7A85] dark:text-slate-100 dark:hover:text-[#66DCE8] min-h-[44px]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onRequestQuote();
              }}
              className="flex w-full items-center justify-center rounded-md bg-[#C81E2B] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A51621] min-h-[44px]"
            >
              {t.ctaQuote}
            </button>

            {showInstallAction && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenInstall();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-[#0F2D59] hover:border-[#0B7A85] hover:text-[#0B7A85] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 min-h-[44px]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.ctaInstall}
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
