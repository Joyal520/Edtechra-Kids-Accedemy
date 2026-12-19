import type { AvatarConfig } from '../components/characters/AvatarRenderer';

export interface BadgeDef {
  id: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export const BADGES: BadgeDef[] = [
  { id: 'first-listener', name: 'First Sound Explorer', emoji: '🐣', description: 'Complete Unit 1 Listening Games!', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  { id: 'letter-master', name: 'Letter Master', emoji: '🔤', description: 'Complete 3 units of letter sounds and writing.', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  { id: 'word-builder', name: 'Word Builder', emoji: '🧩', description: 'Master 10 units of blending and spelling!', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { id: 'story-reader', name: 'Story Reader', emoji: '📚', description: 'Read stories across 5 different units.', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  { id: 'stage-1-champ', name: 'Stage 1 Champion', emoji: '🌳', description: 'Pass Stage 1: Ready to Listen!', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  { id: 'stage-2-champ', name: 'Stage 2 Champion', emoji: '🏡', description: 'Pass Stage 2: First Sounds!', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  { id: 'stage-3-champ', name: 'Stage 3 Champion', emoji: '⛰️', description: 'Pass Stage 3: Sound Explorers!', color: 'bg-violet-100 text-violet-800 border-violet-300' },
  { id: 'stage-4-champ', name: 'Stage 4 Champion', emoji: '🏝️', description: 'Pass Stage 4: Word Builders!', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { id: 'stage-5-champ', name: 'Stage 5 Champion', emoji: '🏰', description: 'Pass Stage 5: Super Spellers!', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { id: 'stage-6-champ', name: 'Stage 6 Champion', emoji: '🚀', description: 'Pass Stage 6: Fluent Readers!', color: 'bg-teal-100 text-teal-800 border-teal-300' },
  { id: 'streak-hero', name: 'Streak Hero', emoji: '🔥', description: 'Keep learning across 3+ days!', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { id: 'perfect-star', name: 'Three-Star Starlight', emoji: '⭐', description: 'Earn 3 stars on 5 different units!', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  { id: 'reading-superstar', name: 'Reading Superstar', emoji: '🌟', description: 'Complete the Final Phonics Proficiency Assessment!', color: 'bg-amber-100 text-amber-900 border-amber-400' },
];

export type RankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export function getRankTier(xp: number): { tier: RankTier; nextXp: number; progressPct: number } {
  if (xp >= 2500) return { tier: 'Diamond', nextXp: 2500, progressPct: 100 };
  if (xp >= 1500) return { tier: 'Platinum', nextXp: 2500, progressPct: Math.round(((xp - 1500) / 1000) * 100) };
  if (xp >= 750) return { tier: 'Gold', nextXp: 1500, progressPct: Math.round(((xp - 750) / 750) * 100) };
  if (xp >= 250) return { tier: 'Silver', nextXp: 750, progressPct: Math.round(((xp - 250) / 500) * 100) };
  return { tier: 'Bronze', nextXp: 250, progressPct: Math.round((xp / 250) * 100) };
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'hat' | 'glasses' | 'accessory';
  value: string;
  price: number;
  emoji: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'hat-cap', name: 'Adventure Cap', category: 'hat', value: 'cap', price: 30, emoji: '🧢' },
  { id: 'hat-bow', name: 'Sparkle Bow', category: 'hat', value: 'bow', price: 35, emoji: '🎀' },
  { id: 'hat-wizard', name: 'Phonics Wizard Hat', category: 'hat', value: 'wizard', price: 60, emoji: '🧙' },
  { id: 'hat-crown', name: 'Reading Crown', category: 'hat', value: 'crown', price: 100, emoji: '👑' },
  { id: 'gl-round', name: 'Smart Glasses', category: 'glasses', value: 'round', price: 25, emoji: '👓' },
  { id: 'gl-star', name: 'Pink Star Frames', category: 'glasses', value: 'star', price: 40, emoji: '🌸' },
  { id: 'gl-cool', name: 'Cool Shades', category: 'glasses', value: 'cool', price: 45, emoji: '🕶️' },
  { id: 'acc-scarf', name: 'Cozy Scarf', category: 'accessory', value: 'scarf', price: 30, emoji: '🧣' },
  { id: 'acc-medal', name: 'Gold #1 Medal', category: 'accessory', value: 'medal', price: 50, emoji: '🏅' },
  { id: 'acc-book', name: 'Story Explorer Book', category: 'accessory', value: 'book', price: 55, emoji: '📘' },
];

export interface LeaderboardCompanion {
  id: string;
  name: string;
  coins: number;
  xp: number;
  delta: number;
  avatar: AvatarConfig;
}

export const FRIENDLY_COMPANIONS: LeaderboardCompanion[] = [
  {
    id: 'comp-1',
    name: 'Mia the Fox',
    coins: 420,
    xp: 980,
    delta: 14,
    avatar: { base: 'fox', bgColor: '#FED7AA', hat: 'bow', glasses: 'none', accessory: 'scarf' },
  },
  {
    id: 'comp-2',
    name: 'Leo the Bear',
    coins: 310,
    xp: 720,
    delta: 8,
    avatar: { base: 'bear', bgColor: '#FDE68A', hat: 'cap', glasses: 'round', accessory: 'none' },
  },
  {
    id: 'comp-3',
    name: 'Pip the Penguin',
    coins: 195,
    xp: 440,
    delta: 12,
    avatar: { base: 'penguin', bgColor: '#BAE6FD', hat: 'none', glasses: 'cool', accessory: 'book' },
  },
  {
    id: 'comp-4',
    name: 'Ruby the Rabbit',
    coins: 120,
    xp: 260,
    delta: 5,
    avatar: { base: 'rabbit', bgColor: '#FECDD3', hat: 'none', glasses: 'star', accessory: 'none' },
  },
  {
    id: 'comp-5',
    name: 'Milo the Cat',
    coins: 75,
    xp: 150,
    delta: 9,
    avatar: { base: 'cat', bgColor: '#DDD6FE', hat: 'none', glasses: 'none', accessory: 'medal' },
  },
];
