export interface AvatarOption {
  id: string;
  label: string;
  category: 'characters' | 'animals' | 'learning';
  url: string;
}

const R2_BASE = 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images';

export const DEFAULT_AVATAR_URL = `${R2_BASE}/characters/girl_waving.png`;

export const AVATAR_CATALOG: AvatarOption[] = [
  // Characters
  {
    id: 'girl-waving',
    label: 'Aria',
    category: 'characters',
    url: `${R2_BASE}/characters/girl_waving.png`,
  },
  {
    id: 'girl-books',
    label: 'Maya',
    category: 'characters',
    url: `${R2_BASE}/characters/hero_girl_books.png`,
  },
  {
    id: 'family-boy',
    label: 'Leo',
    category: 'characters',
    url: `${R2_BASE}/vocabulary/level-1/people-places-experiences/family-members/brother.png`,
  },
  {
    id: 'family-girl',
    label: 'Zoe',
    category: 'characters',
    url: `${R2_BASE}/vocabulary/level-1/people-places-experiences/family-members/sister.png`,
  },
  // Cute Animals
  {
    id: 'animal-lion',
    label: 'Lion',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/animals/lion.png`,
  },
  {
    id: 'animal-elephant',
    label: 'Elephant',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/animals/elephant.png`,
  },
  {
    id: 'animal-rabbit',
    label: 'Rabbit',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/animals/rabbit.png`,
  },
  {
    id: 'animal-panda',
    label: 'Panda',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/animals/panda.png`,
  },
  {
    id: 'bird-owl',
    label: 'Owl',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/owl.png`,
  },
  {
    id: 'bird-parrot',
    label: 'Parrot',
    category: 'animals',
    url: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/parrot.png`,
  },
  // Friendly Learning Characters & Objects
  {
    id: 'learn-english',
    label: 'Storybook',
    category: 'learning',
    url: `${R2_BASE}/subjects/english.png`,
  },
  {
    id: 'learn-math',
    label: 'Blocks',
    category: 'learning',
    url: `${R2_BASE}/subjects/mathematics.png`,
  },
  {
    id: 'learn-science',
    label: 'Explorer',
    category: 'learning',
    url: `${R2_BASE}/subjects/science.png`,
  },
  {
    id: 'learn-digital',
    label: 'Robot',
    category: 'learning',
    url: `${R2_BASE}/subjects/digital_world.png`,
  },
];

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const MAX_AVATAR_FILE_BYTES = 2 * 1024 * 1024; // 2 MB raw file limit

export function isCustomPhotoAvatar(url?: string | null): boolean {
  return Boolean(url && url.startsWith('data:image/'));
}
