import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/mtslData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onRequestQuote: () => void;
}

export function Header({ onRequestQuote }: HeaderProps) {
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
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-slate-200 bg-white/95 backdrop-blur-md'
          : 'border-b border-slate-200/70 bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85] focus-visible:ring-offset-2 rounded"
          aria-label="MTSL – Início"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0B7A85] hover:text-[#0F2D59] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C81E2B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] focus-visible:ring-offset-2 min-h-[40px]"
          >
            Pedir Cotação
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-md border border-slate-200 p-2.5 text-[#0F2D59] hover:bg-slate-50 transition-colors min-h-[44px] min-w-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
            aria-expanded={menuOpen}
            aria-controls="menu-movel"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="menu-movel"
          aria-label="Navegação móvel"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg"
        >
          <ul className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center py-3 text-base font-medium text-slate-800 hover:text-[#0B7A85] min-h-[44px]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onRequestQuote();
            }}
            className="mt-4 flex w-full items-center justify-center rounded-md bg-[#C81E2B] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A51621] min-h-[44px]"
          >
            Pedir Cotação
          </button>
        </nav>
      )}
    </header>
  );
}
