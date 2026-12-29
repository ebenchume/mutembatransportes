import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/mtslData';
import type { TranslationContent } from '../data/translations';
import { EquipmentArtwork } from './EquipmentArtwork';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onRequestQuoteFor: (itemTitle: string) => void;
  labels: TranslationContent['lightbox'];
  quoteLabel: string;
  categoryLabelMap?: Record<string, string>;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onRequestQuoteFor,
  labels,
  quoteLabel,
  categoryLabelMap,
}: LightboxProps) {
  const item = currentIndex !== null ? items[currentIndex] : null;

  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || !item) return null;

  const displayCategory = categoryLabelMap?.[item.category] ?? item.category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08172E]/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/95 text-[#0F2D59] shadow hover:bg-white transition-colors dark:bg-slate-900/90 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
          aria-label={labels.close}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-slate-900">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              style={{ objectPosition: item.imagePosition ?? 'center center' }}
              className="h-full w-full object-cover"
            />
          ) : (
            <EquipmentArtwork kind={item.artwork ?? 'excavator'} title={item.title} />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/90 text-[#0F2D59] shadow hover:bg-white transition-colors dark:bg-slate-900/90 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                aria-label={labels.prev}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/90 text-[#0F2D59] shadow hover:bg-white transition-colors dark:bg-slate-900/90 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A85]"
                aria-label={labels.next}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0B7A85] dark:text-[#66DCE8]">
              {displayCategory}
              <span aria-hidden="true"> · </span>
              {item.subtitle}
            </p>
            <h3
              id="lightbox-title"
              className="mt-1 text-xl font-bold text-[#0F2D59] dark:text-white sm:text-2xl"
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuoteFor(item.title);
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C81E2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A51621] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] focus-visible:ring-offset-2"
          >
            {quoteLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
