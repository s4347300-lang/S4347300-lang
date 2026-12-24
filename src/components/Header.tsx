import { Heart } from 'lucide-react';
import { CATEGORIES, type WallpaperCategory } from '../data/wallpapers';

interface HeaderProps {
  activeCategory: WallpaperCategory;
  showingSavedOnly: boolean;
  savedCount: number;
  onSelectCategory: (category: WallpaperCategory) => void;
  onToggleSavedView: () => void;
  onResetHome: () => void;
}

export function Header({
  activeCategory,
  showingSavedOnly,
  savedCount,
  onSelectCategory,
  onToggleSavedView,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
          className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B0E] rounded-sm"
        >
          4K Wallpaper Hub
        </a>

        <nav
          aria-label="Wallpaper categories"
          className="hidden md:flex items-center gap-7"
        >
          {CATEGORIES.map((category) => {
            const isActive = !showingSavedOnly && activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090B0E] rounded-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {category.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#00D2FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleSavedView}
          aria-pressed={showingSavedOnly}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B0E] ${
            showingSavedOnly
              ? 'bg-[#00D2FF] text-[#051015] hover:bg-[#38BDF8]'
              : 'bg-[#151A22] text-[#F1F5F9] hover:bg-[#1E2530]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={showingSavedOnly || savedCount > 0 ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>Saved</span>
          <span className="tabular-nums opacity-80">{savedCount}</span>
        </button>
      </div>
    </header>
  );
}
