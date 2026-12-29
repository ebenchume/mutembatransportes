import { useEffect, useState } from 'react';
import { CheckCircle2, Download, Monitor, Smartphone, X } from 'lucide-react';
import type { DetectedPlatform } from '../hooks/usePWAInstall';
import type { TranslationContent } from '../data/translations';

interface InstallAppModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent['install'];
  isInstallable: boolean;
  isInstalled: boolean;
  detectedPlatform: DetectedPlatform;
  onInstall: () => Promise<boolean>;
}

export function InstallAppModal({
  open,
  onClose,
  t,
  isInstallable,
  isInstalled,
  detectedPlatform,
  onInstall,
}: InstallAppModalProps) {
  const [tab, setTab] = useState<DetectedPlatform>(detectedPlatform);

  useEffect(() => {
    setTab(detectedPlatform);
  }, [detectedPlatform, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const steps =
    tab === 'android'
      ? t.androidSteps
      : tab === 'ios'
      ? t.iosSteps
      : t.windowsSteps;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08172E]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 dark:border-slate-800">
          <div className="flex items-center gap-3.5">
            <img
              src={`${import.meta.env.BASE_URL}pwa-192x192.png`}
              alt="MTSL App"
              className="h-12 w-12 rounded-lg border border-slate-200 bg-white object-contain p-1 dark:border-slate-700"
            />
            <div>
              <h3
                id="install-app-title"
                className="text-lg font-bold text-[#0F2D59] dark:text-white"
              >
                {t.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{t.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          {isInstalled ? (
            <div className="flex items-center gap-3 rounded-md border border-[#0B7A85]/30 bg-[#0B7A85]/10 p-4 text-sm text-[#085E67] dark:text-[#66DCE8]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>{t.alreadyInstalled}</span>
            </div>
          ) : (
            <>
              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await onInstall();
                    if (accepted) onClose();
                  }}
                  className="mb-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#C81E2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A51621]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.installNowBtn}
                </button>
              )}

              {/* Platform tabs */}
              <div
                role="tablist"
                aria-label="Platform"
                className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800"
              >
                {(
                  [
                    { key: 'android', label: t.tabs.android, Icon: Smartphone },
                    { key: 'ios', label: 'iOS', Icon: Smartphone },
                    { key: 'windows', label: t.tabs.windows, Icon: Monitor },
                  ] as const
                ).map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={tab === key}
                    onClick={() => setTab(key)}
                    className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      tab === key
                        ? 'bg-[#0F2D59] text-white dark:bg-[#0B7A85]'
                        : 'text-slate-600 hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>

              <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0F2D59] tabular-nums dark:bg-slate-800 dark:text-[#66DCE8]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-6 flex min-h-[42px] w-full items-center justify-center rounded-md border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
