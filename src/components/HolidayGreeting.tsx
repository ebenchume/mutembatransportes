import { useEffect } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { MTSL_CONTACT } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';

interface HolidayBannerProps {
  t: TranslationContent['holiday'];
  onOpenModal: () => void;
  onDismiss: () => void;
}

export function HolidayBanner({ t, onOpenModal, onDismiss }: HolidayBannerProps) {
  return (
    <div
      role="region"
      aria-label={t.kicker}
      className="border-b border-[#C81E2B]/30 bg-gradient-to-r from-[#0A1E3D] via-[#0F2D59] to-[#0B7A85] text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:flex-nowrap sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 text-xs font-medium sm:text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-[#FFD166]" aria-hidden="true" />
          <span className="truncate font-semibold">{t.bannerText}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex min-h-[30px] items-center rounded bg-[#C81E2B] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap"
          >
            {t.bannerCta}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={t.dismissLabel}
            className="inline-flex h-7 w-7 items-center justify-center rounded text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface HolidayGreetingModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent['holiday'];
}

export function HolidayGreetingModal({ open, onClose, t }: HolidayGreetingModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const whatsappUrl = `https://wa.me/${MTSL_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(
    `${t.title}!`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Festive corporate header */}
        <div className="relative bg-gradient-to-br from-[#0A1E3D] via-[#0F2D59] to-[#0B7A85] px-6 pb-7 pt-6 text-white sm:px-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C81E2B] via-[#FFD166] to-[#0B7A85]"
          />

          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center rounded bg-white px-3 py-1.5">
              <img
                src={`${import.meta.env.BASE_URL}logo-mtsl.png`}
                alt="MTSL"
                className="h-7 w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFD166]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t.kicker}
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">{t.title}</h2>
        </div>

        {/* Message body */}
        <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-slate-700 sm:px-8 sm:text-[15px] dark:text-slate-200">
          <p className="font-semibold text-[#0F2D59] dark:text-white">{t.greeting}</p>
          <p>{t.p1}</p>
          <p>{t.p2}</p>
          <p>{t.p3}</p>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="font-bold text-[#0F2D59] dark:text-white">{t.signature}</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.signatureRole}</p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B7A85] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#09646D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.whatsappBtn}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
