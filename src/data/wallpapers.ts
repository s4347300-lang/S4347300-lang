export type WallpaperCategory = 'all' | 'nature' | 'space' | 'cars' | 'abstract';

export interface WallpaperItem {
  id: string;
  title: string;
  category: Exclude<WallpaperCategory, 'all'>;
  categoryLabel: string;
  url: string;
  downloadName: string;
  resolution: string;
  aspectLabel: string;
  description: string;
  palette: string[];
  tags: string[];
}

export const CATEGORIES: { id: WallpaperCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'nature', label: 'Nature' },
  { id: 'space', label: 'Space' },
  { id: 'cars', label: 'Cars' },
  { id: 'abstract', label: 'Abstract' },
];

export const WALLPAPERS: WallpaperItem[] = [
  {
    id: 'mountain-night',
    title: 'Mountain Night',
    category: 'nature',
    categoryLabel: 'Nature',
    url: '/src/assets/images/mountain_night_wallpaper_1798087196033.jpg',
    downloadName: 'mountain-night-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Jagged alpine granite peaks mirrored in still glacier water beneath the Milky Way.',
    palette: ['#0B111C', '#24344D', '#8DA5C4', '#D7C4B4'],
    tags: ['alpine', 'milky way', 'stars', 'lake', 'snow', 'night'],
  },
  {
    id: 'galaxy-stars',
    title: 'Galaxy Stars',
    category: 'space',
    categoryLabel: 'Space',
    url: '/src/assets/images/galaxy_stars_wallpaper_1798087195231.jpg',
    downloadName: 'galaxy-stars-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Spiral galaxy arms sweeping outward with warm golden dust lanes across deep black space.',
    palette: ['#04060A', '#2B3E69', '#9BA9CC', '#C9A479'],
    tags: ['galaxy', 'nebula', 'cosmos', 'spiral', 'astronomy', 'stars'],
  },
  {
    id: 'sports-car',
    title: 'Sports Car',
    category: 'cars',
    categoryLabel: 'Cars',
    url: '/src/assets/images/sports_car_wallpaper_1798087195700.jpg',
    downloadName: 'sports-car-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Matte charcoal mid-engine coupe resting on rain-darkened asphalt against brutalist concrete.',
    palette: ['#0C1014', '#2F3842', '#6C7A89', '#DC2626'],
    tags: ['car', 'automotive', 'coupe', 'rain', 'dusk', 'matte'],
  },
  {
    id: 'neon-abstract',
    title: 'Neon Abstract',
    category: 'abstract',
    categoryLabel: 'Abstract',
    url: '/src/assets/images/abstract_fluid_wallpaper_1798087195943.jpg',
    downloadName: 'neon-abstract-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Sculpted translucent glass ribbons woven with matte cobalt silk suspended over obsidian.',
    palette: ['#0A0E12', '#1F4270', '#5BA8C9', '#CBEAF5'],
    tags: ['glass', 'fluid', 'minimal', 'blue', 'silk', 'abstract'],
  },
  {
    id: 'forest-fog',
    title: 'Forest Fog',
    category: 'nature',
    categoryLabel: 'Nature',
    url: '/src/assets/images/forest_fog_wallpaper_1798087194936.jpg',
    downloadName: 'forest-fog-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Layered evergreen ridges emerging through cool dawn valley mist under soft overcast light.',
    palette: ['#101818', '#2C3F3C', '#69787A', '#C8CDD1'],
    tags: ['forest', 'mist', 'pine', 'nordic', 'fog', 'morning'],
  },
  {
    id: 'planet-earth',
    title: 'Planet Earth',
    category: 'space',
    categoryLabel: 'Space',
    url: '/src/assets/images/planet_earth_wallpaper_1798087196617.jpg',
    downloadName: 'planet-earth-4k.jpg',
    resolution: '2160 × 3840',
    aspectLabel: '9:16',
    description:
      'Low-orbit horizon glowing ice blue over illuminated continental coastlines and cloud bands.',
    palette: ['#020408', '#132B47', '#38BDF8', '#F2BA5B'],
    tags: ['earth', 'orbit', 'planet', 'horizon', 'city lights', 'space'],
  },
];
