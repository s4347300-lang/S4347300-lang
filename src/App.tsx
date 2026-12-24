import { useEffect, useMemo, useState } from 'react';
import { Monitor, Search, Smartphone, X } from 'lucide-react';
import { Header } from './components/Header';
import { PreviewModal } from './components/PreviewModal';
import { WallpaperCard } from './components/WallpaperCard';
import {
  CATEGORIES,
  WALLPAPERS,
  type WallpaperCategory,
  type WallpaperItem,
} from './data/wallpapers';

type SortOption = 'curated' | 'title' | 'saved';
type FrameMode = 'portrait' | 'landscape';

const STORAGE_KEY = 'wallpaper-hub-saved-ids';

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<WallpaperCategory>('all');
  const [showingSavedOnly, setShowingSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');
  const [frameMode, setFrameMode] = useState<FrameMode>('portrait');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues cleanly
    }
  }, [savedIds]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const filteredWallpapers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = WALLPAPERS.filter((item) => {
      if (showingSavedOnly && !savedSet.has(item.id)) return false;
      if (!showingSavedOnly && activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });

    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'saved') {
      return [...list].sort((a, b) => Number(savedSet.has(b.id)) - Number(savedSet.has(a.id)));
    }
    return list;
  }, [activeCategory, showingSavedOnly, searchQuery, sortBy, savedSet]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredWallpapers.findIndex((item) => item.id === selectedId);
  }, [filteredWallpapers, selectedId]);

  const selectedWallpaper: WallpaperItem | null =
    selectedIndex >= 0 ? filteredWallpapers[selectedIndex] : null;

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectCategory = (category: WallpaperCategory) => {
    setShowingSavedOnly(false);
    setActiveCategory(category);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setShowingSavedOnly(false);
    setSearchQuery('');
    setSortBy('curated');
  };

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (filteredWallpapers.length <= 1 || selectedIndex < 0) return;
    const nextIndex =
      direction === 'next'
        ? (selectedIndex + 1) % filteredWallpapers.length
        : (selectedIndex - 1 + filteredWallpapers.length) % filteredWallpapers.length;
    setSelectedId(filteredWallpapers[nextIndex].id);
  };

  const headingLabel = showingSavedOnly
    ? 'Saved Wallpapers'
    : activeCategory === 'all'
      ? 'Curated 4K Wallpapers'
      : `${CATEGORIES.find((c) => c.id === activeCategory)?.label ?? ''} Wallpapers`;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#090B0E] text-[#F1F5F9]">
      <Header
        activeCategory={activeCategory}
        showingSavedOnly={showingSavedOnly}
        savedCount={savedIds.length}
        onSelectCategory={handleSelectCategory}
        onToggleSavedView={() => setShowingSavedOnly((prev) => !prev)}
        onResetHome={handleResetFilters}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        <section className="flex flex-col gap-6 pb-8 border-b border-white/[0.07]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h1
                className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {headingLabel}
              </h1>
              <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
                High-resolution vertical backgrounds photographed and rendered for crisp dark displays. Select any frame to inspect on a lock screen or download.
              </p>
            </div>

            <p className="text-sm text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0">
              Showing {filteredWallpapers.length} of {WALLPAPERS.length}
            </p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, mood, or category..."
                aria-label="Search wallpapers"
                className="h-11 w-full rounded-lg border border-white/[0.09] bg-[#12161C] pr-10 pl-10 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#00D2FF] focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12161C] p-1 md:hidden overflow-x-auto">
                {CATEGORIES.map((category) => {
                  const isActive = !showingSavedOnly && activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#00D2FF] text-[#051015]'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Preview aspect ratio"
                className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12161C] p-1"
              >
                <button
                  type="button"
                  onClick={() => setFrameMode('portrait')}
                  aria-pressed={frameMode === 'portrait'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    frameMode === 'portrait'
                      ? 'bg-[#1F2733] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>9:16</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFrameMode('landscape')}
                  aria-pressed={frameMode === 'landscape'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    frameMode === 'landscape'
                      ? 'bg-[#1F2733] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Wide</span>
                </button>
              </div>

              <label className="sr-only" htmlFor="sort-wallpapers">
                Sort wallpapers
              </label>
              <select
                id="sort-wallpapers"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-lg border border-white/[0.08] bg-[#12161C] px-3 text-xs font-medium text-[#E2E8F0] transition-colors focus:border-[#00D2FF] focus:outline-none cursor-pointer"
              >
                <option value="curated">Sort: Curated</option>
                <option value="title">Sort: Title A–Z</option>
                <option value="saved">Sort: Saved first</option>
              </select>
            </div>
          </div>
        </section>

        <section aria-label="Wallpaper gallery" className="pt-8">
          {filteredWallpapers.length > 0 ? (
            <div
              className={`grid gap-6 ${
                frameMode === 'portrait'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredWallpapers.map((wallpaper) => (
                <WallpaperCard
                  key={wallpaper.id}
                  wallpaper={wallpaper}
                  isSaved={savedSet.has(wallpaper.id)}
                  frameMode={frameMode}
                  onOpen={(item) => setSelectedId(item.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#12161C] px-6 py-20 text-center">
              <p className="font-display text-xl font-semibold text-white">
                {showingSavedOnly
                  ? 'No saved wallpapers yet'
                  : 'No wallpapers match your search'}
              </p>
              <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
                {showingSavedOnly
                  ? 'Select the heart button on any wallpaper to keep it here for quick downloads.'
                  : 'Try another keyword or clear your active filters to browse the full collection.'}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 rounded-lg bg-[#00D2FF] px-5 py-2.5 text-sm font-semibold text-[#041016] transition-colors hover:bg-[#38BDF8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
              >
                Show all wallpapers
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#64748B] sm:flex-row sm:px-6 lg:px-8">
          <p>4K Wallpaper Hub · 2160 × 3840 portrait originals</p>
          <p>Use arrow keys in preview to browse · Esc to close</p>
        </div>
      </footer>

      {selectedWallpaper && (
        <PreviewModal
          wallpaper={selectedWallpaper}
          currentIndex={selectedIndex}
          totalCount={filteredWallpapers.length}
          isSaved={savedSet.has(selectedWallpaper.id)}
          onClose={() => setSelectedId(null)}
          onNavigate={handleNavigateModal}
          onToggleSave={handleToggleSave}
        />
      )}
    </div>
  );
}
