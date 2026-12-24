import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  ImageOff,
  Smartphone,
  X,
} from 'lucide-react';
import type { WallpaperItem } from '../data/wallpapers';

interface PreviewModalProps {
  wallpaper: WallpaperItem;
  currentIndex: number;
  totalCount: number;
  isSaved: boolean;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onToggleSave: (id: string) => void;
}

function formatPreviewClock(date: Date) {
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const dateString = date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  return { time: `${displayHour}:${minutes}`, dateString };
}

export function PreviewModal({
  wallpaper,
  currentIndex,
  totalCount,
  isSaved,
  onClose,
  onNavigate,
  onToggleSave,
}: PreviewModalProps) {
  const [showLockScreen, setShowLockScreen] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [imageError, setImageError] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setImageError(false);
    setDownloadState('idle');
  }, [wallpaper.id]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate, totalCount]);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Fallback ignores clipboard restrictions cleanly
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1500);
  };

  const handleDownload = async () => {
    setDownloadState('downloading');
    try {
      const response = await fetch(wallpaper.url);
      if (!response.ok) {
        throw new Error('Download failed');
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = wallpaper.downloadName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(objectUrl);
      setDownloadState('done');
    } catch {
      const anchor = document.createElement('a');
      anchor.href = wallpaper.url;
      anchor.download = wallpaper.downloadName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      setDownloadState('done');
    }
    window.setTimeout(() => setDownloadState('idle'), 2000);
  };

  const { time, dateString } = formatPreviewClock(now);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-wallpaper-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10141A] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex flex-1 items-center justify-center bg-[#07090C] p-4 sm:p-6">
          {totalCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                aria-label="Previous wallpaper"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                aria-label="Next wallpaper"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className={`relative aspect-[9/16] max-h-[60vh] lg:max-h-[82vh] w-auto overflow-hidden transition-transform duration-200 ${
              showLockScreen
                ? 'rounded-[32px] border-[6px] border-[#1E242E] shadow-2xl'
                : 'rounded-xl'
            }`}
          >
            {imageError ? (
              <div
                className="flex h-full min-w-[260px] flex-col items-center justify-center gap-3 p-8 text-center"
                style={{
                  background: `linear-gradient(155deg, ${wallpaper.palette[0]} 0%, ${wallpaper.palette[1]} 100%)`,
                }}
              >
                <ImageOff className="h-10 w-10 text-[#94A3B8]" aria-hidden="true" />
                <p className="font-display text-base font-semibold text-white">
                  {wallpaper.title}
                </p>
              </div>
            ) : (
              <img
                src={wallpaper.url}
                alt={`${wallpaper.title} full resolution preview`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            )}

            {showLockScreen && (
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 text-white">
                <div className="flex flex-col items-center pt-5 text-center">
                  <div
                    aria-hidden="true"
                    className="mb-4 h-4 w-16 rounded-full bg-black/80"
                  />
                  <p className="text-xs font-medium tracking-wide text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                    {dateString}
                  </p>
                  <p className="font-display mt-0.5 text-5xl font-semibold tracking-tight tabular-nums text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                    {time}
                  </p>
                </div>

                <div className="flex justify-center pb-1">
                  <span
                    aria-hidden="true"
                    className="h-1 w-24 rounded-full bg-white/80 drop-shadow"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="flex w-full flex-col justify-between gap-6 border-t border-white/[0.07] p-6 lg:w-[340px] lg:shrink-0 lg:border-t-0 lg:border-l">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#94A3B8] tabular-nums">
                  {wallpaper.categoryLabel}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {currentIndex + 1} of {totalCount}
                </p>
                <h2
                  id="preview-wallpaper-title"
                  className="font-display mt-1 text-2xl font-semibold tracking-tight text-white"
                >
                  {wallpaper.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#181E27] text-[#CBD5E1] transition-colors hover:bg-[#232B38] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {wallpaper.description}
            </p>

            <dl className="grid grid-cols-2 gap-4 border-y border-white/[0.07] py-4 text-sm">
              <div>
                <dt className="text-xs text-[#94A3B8]">Resolution</dt>
                <dd className="mt-1 font-medium text-white tabular-nums">
                  {wallpaper.resolution}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Aspect ratio</dt>
                <dd className="mt-1 font-medium text-white tabular-nums">
                  {wallpaper.aspectLabel} Portrait
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-xs text-[#94A3B8]">Color palette</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {wallpaper.palette.map((hex) => {
                  const isCopied = copiedHex === hex;
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleCopyHex(hex)}
                      title={`Copy ${hex}`}
                      className="group flex flex-col items-center gap-1.5 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] rounded-md"
                    >
                      <span
                        className="h-9 w-full rounded-md border border-white/10 transition-transform group-hover:scale-[1.03]"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="text-[11px] font-medium tabular-nums text-[#94A3B8] group-hover:text-white">
                        {isCopied ? 'Copied' : hex}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowLockScreen((prev) => !prev)}
              aria-pressed={showLockScreen}
              className={`flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                showLockScreen
                  ? 'border-[#00D2FF] bg-[#00D2FF]/12 text-[#38BDF8]'
                  : 'border-white/10 bg-[#151A22] text-[#E2E8F0] hover:bg-[#1D2430]'
              }`}
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              <span>
                {showLockScreen ? 'Hide lock screen' : 'Preview on lock screen'}
              </span>
            </button>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadState === 'downloading'}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00D2FF] px-4 py-3 text-sm font-semibold text-[#041016] transition-colors hover:bg-[#38BDF8] disabled:opacity-70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141A]"
            >
              {downloadState === 'done' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {downloadState === 'downloading'
                      ? 'Preparing file...'
                      : 'Download 4K'}
                  </span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(wallpaper.id)}
                aria-pressed={isSaved}
                className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                  isSaved
                    ? 'border-[#00D2FF]/50 bg-[#00D2FF]/10 text-[#38BDF8]'
                    : 'border-white/10 bg-[#151A22] text-[#E2E8F0] hover:bg-[#1D2430]'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center rounded-lg border border-white/10 bg-[#151A22] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-[#1D2430] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
              >
                Close
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
