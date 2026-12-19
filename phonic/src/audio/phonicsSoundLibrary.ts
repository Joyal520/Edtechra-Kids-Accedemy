export interface CanonicalPhonicsSound {
  id: string;
  ipa: string;
  category:
    | 'short-vowel'
    | 'long-vowel'
    | 'vowel-short'
    | 'r-controlled'
    | 'diphthong'
    | 'schwa'
    | 'consonant-stop'
    | 'consonant-continuant'
    | 'consonant-glide'
    | 'digraph'
    | 'blend';
  url: string;
  graphemes: string[];
}

/**
 * Central deduplicated 44-sound English phonics audio library (+ supplemental x / qu blends).
 * Every grapheme & alternative spelling resolves to one unique canonical MP3 under /audio/phonics/sounds/.
 */
export const PHONICS_44_SOUNDS: CanonicalPhonicsSound[] = [
  // 5 Short Vowels
  { id: 'a-short', ipa: '/æ/', category: 'short-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/a-short.mp3', graphemes: ['a'] },
  { id: 'e-short', ipa: '/e/', category: 'short-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/e-short.mp3', graphemes: ['e'] },
  { id: 'i-short', ipa: '/ɪ/', category: 'short-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/i-short.mp3', graphemes: ['i'] },
  { id: 'o-short', ipa: '/ɒ/', category: 'short-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/o-short.mp3', graphemes: ['o'] },
  { id: 'u-short', ipa: '/ʌ/', category: 'short-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/u-short.mp3', graphemes: ['u'] },

  // 15 Long Vowels, Diphthongs, R-Controlled Vowels & Schwa
  { id: 'ai', ipa: '/eɪ/', category: 'long-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ai.mp3', graphemes: ['ai', 'ay', 'a-e', 'a_e', 'eigh'] },
  { id: 'ee', ipa: '/iː/', category: 'long-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ee.mp3', graphemes: ['ee', 'ea', 'e-e', 'e_e', 'ey'] },
  { id: 'igh', ipa: '/aɪ/', category: 'long-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/igh.mp3', graphemes: ['igh', 'ie', 'i-e', 'i_e'] },
  { id: 'oa', ipa: '/əʊ/', category: 'long-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/oa.mp3', graphemes: ['oa', 'oe', 'o-e', 'o_e'] },
  { id: 'oo-long', ipa: '/uː/', category: 'long-vowel', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/oo-long.mp3', graphemes: ['oo', 'oo-long', 'oo_long', 'ue', 'ew', 'ui', 'u-e', 'u_e'] },
  { id: 'oo-short', ipa: '/ʊ/', category: 'vowel-short', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/oo-short.mp3', graphemes: ['oo-short', 'oo_short', 'oul'] },
  { id: 'ar', ipa: '/ɑː/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ar.mp3', graphemes: ['ar'] },
  { id: 'or', ipa: '/ɔː/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/or.mp3', graphemes: ['or', 'ore', 'oar', 'aw', 'au', 'augh', 'al'] },
  { id: 'ur', ipa: '/ɜː/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ur.mp3', graphemes: ['ur', 'er', 'ir'] },
  { id: 'ow', ipa: '/aʊ/', category: 'diphthong', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ow.mp3', graphemes: ['ow', 'ou'] },
  { id: 'oi', ipa: '/ɔɪ/', category: 'diphthong', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/oi.mp3', graphemes: ['oi', 'oy'] },
  { id: 'ear', ipa: '/ɪə/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ear.mp3', graphemes: ['ear', 'eer', 'ere'] },
  { id: 'air', ipa: '/ɛə/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/air.mp3', graphemes: ['air', 'are'] },
  { id: 'ure', ipa: '/ʊə/', category: 'r-controlled', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ure.mp3', graphemes: ['ure'] },
  { id: 'schwa', ipa: '/ə/', category: 'schwa', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/schwa.mp3', graphemes: ['schwa'] },

  // 24 Consonants & Consonant Digraphs
  { id: 'b', ipa: '/b/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/b.mp3', graphemes: ['b'] },
  { id: 'k', ipa: '/k/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/k.mp3', graphemes: ['c', 'k', 'ck'] },
  { id: 'd', ipa: '/d/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/d.mp3', graphemes: ['d'] },
  { id: 'f', ipa: '/f/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/f.mp3', graphemes: ['f', 'ff', 'ph'] },
  { id: 'g', ipa: '/ɡ/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/g.mp3', graphemes: ['g'] },
  { id: 'h', ipa: '/h/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/h.mp3', graphemes: ['h'] },
  { id: 'j', ipa: '/dʒ/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/j.mp3', graphemes: ['j', 'dge'] },
  { id: 'l', ipa: '/l/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/l.mp3', graphemes: ['l', 'll'] },
  { id: 'm', ipa: '/m/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/m.mp3', graphemes: ['m', 'mb', 'mm'] },
  { id: 'n', ipa: '/n/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/n.mp3', graphemes: ['n', 'kn', 'gn', 'nn'] },
  { id: 'p', ipa: '/p/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/p.mp3', graphemes: ['p'] },
  { id: 'r', ipa: '/r/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/r.mp3', graphemes: ['r', 'wr', 'rh', 'rr'] },
  { id: 's', ipa: '/s/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/s.mp3', graphemes: ['s', 'ss'] },
  { id: 't', ipa: '/t/', category: 'consonant-stop', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/t.mp3', graphemes: ['t'] },
  { id: 'v', ipa: '/v/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/v.mp3', graphemes: ['v'] },
  { id: 'w', ipa: '/w/', category: 'consonant-glide', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/w.mp3', graphemes: ['w', 'wh'] },
  { id: 'y', ipa: '/j/', category: 'consonant-glide', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/y.mp3', graphemes: ['y'] },
  { id: 'z', ipa: '/z/', category: 'consonant-continuant', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/z.mp3', graphemes: ['z', 'zz'] },
  { id: 'ch', ipa: '/tʃ/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ch.mp3', graphemes: ['ch', 'tch'] },
  { id: 'sh', ipa: '/ʃ/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/sh.mp3', graphemes: ['sh'] },
  { id: 'th-unvoiced', ipa: '/θ/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/th-unvoiced.mp3', graphemes: ['th', 'th-unvoiced', 'th_unvoiced'] },
  { id: 'th-voiced', ipa: '/ð/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/th-voiced.mp3', graphemes: ['th-voiced', 'th_voiced'] },
  { id: 'ng', ipa: '/ŋ/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/ng.mp3', graphemes: ['ng'] },
  { id: 'zh', ipa: '/ʒ/', category: 'digraph', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/zh.mp3', graphemes: ['zh'] },

  // Supplemental curriculum consonant blends
  { id: 'x', ipa: '/ks/', category: 'blend', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/x.mp3', graphemes: ['x'] },
  { id: 'qu', ipa: '/kw/', category: 'blend', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/qu.mp3', graphemes: ['qu'] },
];

export const PHONICS_44_BY_ID: Record<string, CanonicalPhonicsSound> = Object.fromEntries(
  PHONICS_44_SOUNDS.map((s) => [s.id, s])
);

export const GRAPHEME_TO_SOUND_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const sound of PHONICS_44_SOUNDS) {
    map[sound.id] = sound.id;
    for (const g of sound.graphemes) {
      map[g.toLowerCase()] = sound.id;
    }
  }
  return map;
})();

/**
 * Resolves any grapheme, spelling variant, or canonical sound ID to its single
 * central phonics audio asset (/audio/phonics/sounds/<id>.mp3).
 */
export function resolveCanonicalPhonicsSound(graphemeOrId: string): CanonicalPhonicsSound | null {
  const clean = graphemeOrId.trim().toLowerCase().replace(/^\//, '').replace(/\/$/, '');
  if (!clean) return null;
  if (PHONICS_44_BY_ID[clean]) return PHONICS_44_BY_ID[clean];
  const directId = GRAPHEME_TO_SOUND_ID[clean];
  if (directId) return PHONICS_44_BY_ID[directId] ?? null;

  const normalized = clean.replace(/^-/, '').split(/[\s(/]/)[0];
  const mappedId = GRAPHEME_TO_SOUND_ID[normalized];
  if (mappedId) return PHONICS_44_BY_ID[mappedId] ?? null;
  return null;
}
