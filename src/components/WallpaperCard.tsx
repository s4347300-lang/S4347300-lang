import { useState } from 'react';
import { Heart, ImageOff } from 'lucide-react';
import type { WallpaperItem } from '../data/wallpapers';

interface WallpaperCardProps {
  wallpaper: WallpaperItem;
  isSaved: boolean;
  frameMode: 'portrait' | 'landscape';
  onOpen: (wallpaper: WallpaperItem) => void;
  onToggleSave: (id: string) => void;
}

export function WallpaperCard({
  wallpaper,
  isSaved,
  frameMode,
  onOpen,
  onToggleSave,
}: WallpaperCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={`group relative overflow-hidden rounded-xl bg-[#12161C] border border-white/[0.06] ${
        frameMode === 'portrait' ? 'aspect-[9/16]' : 'aspect-[16/10]'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(wallpaper)}
        aria-label={`Preview ${wallpaper.title} wallpaper`}
        className="block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00D2FF]"
      >
        {imageError ? (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
            style={{
              background: `linear-gradient(155deg, ${wallpaper.palette[0]} 0%, ${wallpaper.palette[1]} 100%)`,
            }}
          >
            <ImageOff className="h-8 w-8 text-[#94A3B8]" aria-hidden="true" />
            <div>
              <p className="font-display text-base font-semibold text-white">
                {wallpaper.title}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                {wallpaper.categoryLabel}
              </p>
            </div>
          </div>
        ) : (
          <img
            src={wallpaper.url}
            alt={`${wallpaper.title} — ${wallpaper.categoryLabel.toLowerCase()} wallpaper`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
          <div className="min-w-0">
            <h2 className="font-display truncate text-lg font-semibold tracking-tight text-white">
              {wallpaper.title}
            </h2>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-[#CBD5E1]">
              <span>{wallpaper.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{wallpaper.resolution}</span>
            </p>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(wallpaper.id);
        }}
        aria-label={
          isSaved
            ? `Remove ${wallpaper.title} from saved wallpapers`
            : `Save ${wallpaper.title} to favorites`
        }
        aria-pressed={isSaved}
        className={`absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
          isSaved
            ? 'bg-[#00D2FF] text-[#051015]'
            : 'bg-black/45 text-white hover:bg-black/70'
        }`}
      >
        <Heart
          className="h-4 w-4"
          fill={isSaved ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      </button>
    </article>
  );
}
