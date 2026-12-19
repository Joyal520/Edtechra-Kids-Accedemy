import type { PhonicsSong, SongCategoryMeta } from './songsTypes';

export const SONG_CATEGORIES: SongCategoryMeta[] = [
  {
    id: 'short-a',
    label: 'Short A',
    badgeText: 'a',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-300',
    accentText: 'text-rose-800',
    pillBg: 'bg-rose-100',
  },
  {
    id: 'short-e',
    label: 'Short E',
    badgeText: 'e',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
    accentText: 'text-amber-800',
    pillBg: 'bg-amber-100',
  },
  {
    id: 'short-i',
    label: 'Short I',
    badgeText: 'i',
    accentBg: 'bg-pink-50',
    accentBorder: 'border-pink-300',
    accentText: 'text-pink-800',
    pillBg: 'bg-pink-100',
  },
  {
    id: 'short-o',
    label: 'Short O',
    badgeText: 'o',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-300',
    accentText: 'text-sky-800',
    pillBg: 'bg-sky-100',
  },
  {
    id: 'short-u',
    label: 'Short U',
    badgeText: 'u',
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-300',
    accentText: 'text-violet-800',
    pillBg: 'bg-violet-100',
  },
  {
    id: 'other',
    label: 'Other Phonics Songs',
    badgeText: 'Teams & Vowels',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-300',
    accentText: 'text-teal-800',
    pillBg: 'bg-teal-100',
  },
];

export const PHONICS_SONGS: PhonicsSong[] = [
  {
    "id": "the-cat-in-the-lap",
    "title": "The Cat in the Lap",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/The_Cat_in_the_Lap.mp3",
    "durationSec": 66.09,
    "category": "short-a",
    "targetSoundLabel": "Short A (/\u00e6/)",
    "targetGrapheme": "a",
    "highlightPatterns": [
      "a"
    ],
    "theme": {
      "cardBg": "from-rose-50 via-amber-50/70 to-orange-50",
      "cardBorder": "border-rose-200",
      "badgeBg": "bg-rose-100",
      "badgeText": "text-rose-800",
      "accentHex": "#E11D48",
      "illustration": "cat"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "the-cat-in-the-lap-line-1",
        "startSec": 8.82,
        "endSec": 20.08,
        "text": "Sam had a little cat The cat",
        "words": [
          {
            "text": "Sam",
            "clean": "sam",
            "startSec": 8.82,
            "endSec": 10.22
          },
          {
            "text": "had",
            "clean": "had",
            "startSec": 10.22,
            "endSec": 11.1
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 11.1,
            "endSec": 11.76
          },
          {
            "text": "little",
            "clean": "little",
            "startSec": 11.76,
            "endSec": 13.48
          },
          {
            "text": "cat",
            "clean": "cat",
            "startSec": 13.48,
            "endSec": 15.7
          },
          {
            "text": "The",
            "clean": "the",
            "startSec": 17.84,
            "endSec": 19.24
          },
          {
            "text": "cat",
            "clean": "cat",
            "startSec": 19.24,
            "endSec": 20.08
          }
        ]
      },
      {
        "id": "the-cat-in-the-lap-line-2",
        "startSec": 20.08,
        "endSec": 30.4,
        "text": "sat on his lap Sam gave the",
        "words": [
          {
            "text": "sat",
            "clean": "sat",
            "startSec": 20.08,
            "endSec": 20.82
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 20.82,
            "endSec": 21.82
          },
          {
            "text": "his",
            "clean": "his",
            "startSec": 21.82,
            "endSec": 22.94
          },
          {
            "text": "lap",
            "clean": "lap",
            "startSec": 22.94,
            "endSec": 24.0
          },
          {
            "text": "Sam",
            "clean": "sam",
            "startSec": 27.14,
            "endSec": 28.54
          },
          {
            "text": "gave",
            "clean": "gave",
            "startSec": 28.54,
            "endSec": 29.3
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 29.3,
            "endSec": 30.4
          }
        ]
      },
      {
        "id": "the-cat-in-the-lap-line-3",
        "startSec": 30.4,
        "endSec": 41.1,
        "text": "cat a pat Then took a happy",
        "words": [
          {
            "text": "cat",
            "clean": "cat",
            "startSec": 30.4,
            "endSec": 31.02
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 31.02,
            "endSec": 32.12
          },
          {
            "text": "pat",
            "clean": "pat",
            "startSec": 32.12,
            "endSec": 33.0
          },
          {
            "text": "Then",
            "clean": "then",
            "startSec": 36.44,
            "endSec": 37.84
          },
          {
            "text": "took",
            "clean": "took",
            "startSec": 37.84,
            "endSec": 38.5
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 38.5,
            "endSec": 39.32
          },
          {
            "text": "happy",
            "clean": "happy",
            "startSec": 39.32,
            "endSec": 41.1
          }
        ]
      },
      {
        "id": "the-cat-in-the-lap-line-4",
        "startSec": 41.1,
        "endSec": 42.0,
        "text": "nap",
        "words": [
          {
            "text": "nap",
            "clean": "nap",
            "startSec": 41.1,
            "endSec": 42.0
          }
        ]
      }
    ]
  },
  {
    "id": "a-quick-trip-for-a-snack",
    "title": "A Quick Trip for a Snack",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/A_Quick_Trip_for_a_Snack.mp3",
    "durationSec": 63.14,
    "category": "short-a",
    "targetSoundLabel": "Short A & -ck (/\u00e6/)",
    "targetGrapheme": "a / ck",
    "highlightPatterns": [
      "ck",
      "a"
    ],
    "theme": {
      "cardBg": "from-orange-50 via-amber-50 to-yellow-50",
      "cardBorder": "border-orange-200",
      "badgeBg": "bg-orange-100",
      "badgeText": "text-orange-800",
      "accentHex": "#EA580C",
      "illustration": "snack"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "a-quick-trip-for-a-snack-line-1",
        "startSec": 4.28,
        "endSec": 11.38,
        "text": "A fat rat ran past a black",
        "words": [
          {
            "text": "A",
            "clean": "a",
            "startSec": 4.28,
            "endSec": 5.68
          },
          {
            "text": "fat",
            "clean": "fat",
            "startSec": 5.68,
            "endSec": 6.36
          },
          {
            "text": "rat",
            "clean": "rat",
            "startSec": 6.36,
            "endSec": 6.92
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 6.92,
            "endSec": 7.66
          },
          {
            "text": "past",
            "clean": "past",
            "startSec": 7.66,
            "endSec": 10.14
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 10.14,
            "endSec": 10.98
          },
          {
            "text": "black",
            "clean": "black",
            "startSec": 10.98,
            "endSec": 11.38
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-2",
        "startSec": 11.38,
        "endSec": 19.6,
        "text": "van It had a snack Then a",
        "words": [
          {
            "text": "van",
            "clean": "van",
            "startSec": 11.38,
            "endSec": 12.32
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 12.32,
            "endSec": 14.84
          },
          {
            "text": "had",
            "clean": "had",
            "startSec": 14.84,
            "endSec": 15.66
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 15.66,
            "endSec": 15.98
          },
          {
            "text": "snack",
            "clean": "snack",
            "startSec": 15.98,
            "endSec": 16.76
          },
          {
            "text": "Then",
            "clean": "then",
            "startSec": 18.44,
            "endSec": 19.14
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 19.14,
            "endSec": 19.6
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-3",
        "startSec": 19.6,
        "endSec": 25.58,
        "text": "ran right back Sing along the fat",
        "words": [
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 19.6,
            "endSec": 19.88
          },
          {
            "text": "right",
            "clean": "right",
            "startSec": 19.88,
            "endSec": 20.44
          },
          {
            "text": "back",
            "clean": "back",
            "startSec": 20.44,
            "endSec": 22.88
          },
          {
            "text": "Sing",
            "clean": "sing",
            "startSec": 22.88,
            "endSec": 23.68
          },
          {
            "text": "along",
            "clean": "along",
            "startSec": 23.68,
            "endSec": 24.46
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 24.46,
            "endSec": 25.08
          },
          {
            "text": "fat",
            "clean": "fat",
            "startSec": 25.08,
            "endSec": 25.58
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-4",
        "startSec": 25.58,
        "endSec": 30.64,
        "text": "rat ran Past the big and black",
        "words": [
          {
            "text": "rat",
            "clean": "rat",
            "startSec": 25.58,
            "endSec": 26.12
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 26.12,
            "endSec": 27.44
          },
          {
            "text": "Past",
            "clean": "past",
            "startSec": 27.44,
            "endSec": 28.18
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 28.18,
            "endSec": 28.56
          },
          {
            "text": "big",
            "clean": "big",
            "startSec": 28.56,
            "endSec": 29.12
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 29.12,
            "endSec": 29.72
          },
          {
            "text": "black",
            "clean": "black",
            "startSec": 29.72,
            "endSec": 30.64
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-5",
        "startSec": 30.64,
        "endSec": 34.96,
        "text": "van With a yummy little snack And",
        "words": [
          {
            "text": "van",
            "clean": "van",
            "startSec": 30.64,
            "endSec": 32.0
          },
          {
            "text": "With",
            "clean": "with",
            "startSec": 32.0,
            "endSec": 32.7
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 32.7,
            "endSec": 33.1
          },
          {
            "text": "yummy",
            "clean": "yummy",
            "startSec": 33.1,
            "endSec": 33.4
          },
          {
            "text": "little",
            "clean": "little",
            "startSec": 33.4,
            "endSec": 34.04
          },
          {
            "text": "snack",
            "clean": "snack",
            "startSec": 34.04,
            "endSec": 34.62
          },
          {
            "text": "And",
            "clean": "and",
            "startSec": 34.62,
            "endSec": 34.96
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-6",
        "startSec": 34.96,
        "endSec": 37.24,
        "text": "they ran right back Yes,",
        "words": [
          {
            "text": "they",
            "clean": "they",
            "startSec": 34.96,
            "endSec": 35.28
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 35.28,
            "endSec": 35.72
          },
          {
            "text": "right",
            "clean": "right",
            "startSec": 35.72,
            "endSec": 36.28
          },
          {
            "text": "back",
            "clean": "back",
            "startSec": 36.28,
            "endSec": 36.88
          },
          {
            "text": "Yes,",
            "clean": "yes",
            "startSec": 36.88,
            "endSec": 37.24
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-7",
        "startSec": 37.3,
        "endSec": 42.52,
        "text": "it ran right back A fat,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 37.3,
            "endSec": 37.66
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 37.66,
            "endSec": 38.52
          },
          {
            "text": "right",
            "clean": "right",
            "startSec": 38.52,
            "endSec": 39.72
          },
          {
            "text": "back",
            "clean": "back",
            "startSec": 39.72,
            "endSec": 41.24
          },
          {
            "text": "A",
            "clean": "a",
            "startSec": 41.24,
            "endSec": 41.98
          },
          {
            "text": "fat,",
            "clean": "fat",
            "startSec": 41.98,
            "endSec": 42.52
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-8",
        "startSec": 42.66,
        "endSec": 44.72,
        "text": "rat ran A fat,",
        "words": [
          {
            "text": "rat",
            "clean": "rat",
            "startSec": 42.66,
            "endSec": 43.04
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 43.12,
            "endSec": 43.78
          },
          {
            "text": "A",
            "clean": "a",
            "startSec": 43.78,
            "endSec": 44.72
          },
          {
            "text": "fat,",
            "clean": "fat",
            "startSec": 44.72,
            "endSec": 44.72
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-9",
        "startSec": 45.04,
        "endSec": 50.8,
        "text": "rat ran Past a black van It",
        "words": [
          {
            "text": "rat",
            "clean": "rat",
            "startSec": 45.04,
            "endSec": 45.3
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 45.78,
            "endSec": 45.78
          },
          {
            "text": "Past",
            "clean": "past",
            "startSec": 45.78,
            "endSec": 46.32
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 46.32,
            "endSec": 47.22
          },
          {
            "text": "black",
            "clean": "black",
            "startSec": 47.22,
            "endSec": 47.62
          },
          {
            "text": "van",
            "clean": "van",
            "startSec": 47.62,
            "endSec": 48.42
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 49.7,
            "endSec": 50.8
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-10",
        "startSec": 50.8,
        "endSec": 56.28,
        "text": "had a snack All the van ran",
        "words": [
          {
            "text": "had",
            "clean": "had",
            "startSec": 50.8,
            "endSec": 51.9
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 51.9,
            "endSec": 52.22
          },
          {
            "text": "snack",
            "clean": "snack",
            "startSec": 52.22,
            "endSec": 52.74
          },
          {
            "text": "All",
            "clean": "all",
            "startSec": 54.2,
            "endSec": 55.0
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 55.0,
            "endSec": 55.4
          },
          {
            "text": "van",
            "clean": "van",
            "startSec": 55.4,
            "endSec": 55.9
          },
          {
            "text": "ran",
            "clean": "ran",
            "startSec": 55.9,
            "endSec": 56.28
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-11",
        "startSec": 56.28,
        "endSec": 57.64,
        "text": "right back Oh,",
        "words": [
          {
            "text": "right",
            "clean": "right",
            "startSec": 56.28,
            "endSec": 56.7
          },
          {
            "text": "back",
            "clean": "back",
            "startSec": 56.7,
            "endSec": 57.26
          },
          {
            "text": "Oh,",
            "clean": "oh",
            "startSec": 57.26,
            "endSec": 57.64
          }
        ]
      },
      {
        "id": "a-quick-trip-for-a-snack-line-12",
        "startSec": 57.64,
        "endSec": 60.16,
        "text": "what fun, how do you date me?",
        "words": [
          {
            "text": "what",
            "clean": "what",
            "startSec": 57.64,
            "endSec": 57.86
          },
          {
            "text": "fun,",
            "clean": "fun",
            "startSec": 57.86,
            "endSec": 58.34
          },
          {
            "text": "how",
            "clean": "how",
            "startSec": 58.5,
            "endSec": 58.68
          },
          {
            "text": "do",
            "clean": "do",
            "startSec": 58.68,
            "endSec": 58.84
          },
          {
            "text": "you",
            "clean": "you",
            "startSec": 58.84,
            "endSec": 59.06
          },
          {
            "text": "date",
            "clean": "date",
            "startSec": 59.06,
            "endSec": 59.46
          },
          {
            "text": "me?",
            "clean": "me",
            "startSec": 59.46,
            "endSec": 60.16
          }
        ]
      }
    ]
  },
  {
    "id": "ben-and-the-hen",
    "title": "Ben and the Hen",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Ben_and_the_Hen.mp3",
    "durationSec": 60.06,
    "category": "short-e",
    "targetSoundLabel": "Short E (/\u025b/)",
    "targetGrapheme": "e",
    "highlightPatterns": [
      "e"
    ],
    "theme": {
      "cardBg": "from-amber-50 via-yellow-50/80 to-orange-50",
      "cardBorder": "border-amber-200",
      "badgeBg": "bg-amber-100",
      "badgeText": "text-amber-800",
      "accentHex": "#D97706",
      "illustration": "hen"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "ben-and-the-hen-line-1",
        "startSec": 9.72,
        "endSec": 13.88,
        "text": "Ben I met a hen,",
        "words": [
          {
            "text": "Ben",
            "clean": "ben",
            "startSec": 9.72,
            "endSec": 11.12
          },
          {
            "text": "I",
            "clean": "i",
            "startSec": 11.12,
            "endSec": 12.08
          },
          {
            "text": "met",
            "clean": "met",
            "startSec": 12.08,
            "endSec": 12.08
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 12.08,
            "endSec": 12.74
          },
          {
            "text": "hen,",
            "clean": "hen",
            "startSec": 12.74,
            "endSec": 13.88
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-2",
        "startSec": 14.34,
        "endSec": 18.42,
        "text": "ten eggs in a pen,",
        "words": [
          {
            "text": "ten",
            "clean": "ten",
            "startSec": 14.34,
            "endSec": 14.88
          },
          {
            "text": "eggs",
            "clean": "eggs",
            "startSec": 14.88,
            "endSec": 15.82
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 15.82,
            "endSec": 16.68
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 16.68,
            "endSec": 17.3
          },
          {
            "text": "pen,",
            "clean": "pen",
            "startSec": 17.3,
            "endSec": 18.42
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-3",
        "startSec": 18.84,
        "endSec": 23.18,
        "text": "a hen went too bed,",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 18.84,
            "endSec": 19.38
          },
          {
            "text": "hen",
            "clean": "hen",
            "startSec": 19.38,
            "endSec": 20.48
          },
          {
            "text": "went",
            "clean": "went",
            "startSec": 20.48,
            "endSec": 21.06
          },
          {
            "text": "too",
            "clean": "too",
            "startSec": 21.06,
            "endSec": 21.76
          },
          {
            "text": "bed,",
            "clean": "bed",
            "startSec": 21.76,
            "endSec": 23.18
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-4",
        "startSec": 24.1,
        "endSec": 27.24,
        "text": "and I fed her bread.",
        "words": [
          {
            "text": "and",
            "clean": "and",
            "startSec": 24.1,
            "endSec": 24.76
          },
          {
            "text": "I",
            "clean": "i",
            "startSec": 24.76,
            "endSec": 25.18
          },
          {
            "text": "fed",
            "clean": "fed",
            "startSec": 25.18,
            "endSec": 25.56
          },
          {
            "text": "her",
            "clean": "her",
            "startSec": 25.56,
            "endSec": 26.16
          },
          {
            "text": "bread.",
            "clean": "bread",
            "startSec": 26.16,
            "endSec": 27.24
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-5",
        "startSec": 27.24,
        "endSec": 34.8,
        "text": "Ben met our hen ten eggs in",
        "words": [
          {
            "text": "Ben",
            "clean": "ben",
            "startSec": 27.24,
            "endSec": 29.56
          },
          {
            "text": "met",
            "clean": "met",
            "startSec": 29.56,
            "endSec": 30.16
          },
          {
            "text": "our",
            "clean": "our",
            "startSec": 30.16,
            "endSec": 30.84
          },
          {
            "text": "hen",
            "clean": "hen",
            "startSec": 30.84,
            "endSec": 32.24
          },
          {
            "text": "ten",
            "clean": "ten",
            "startSec": 32.24,
            "endSec": 32.88
          },
          {
            "text": "eggs",
            "clean": "eggs",
            "startSec": 32.88,
            "endSec": 34.0
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 34.0,
            "endSec": 34.8
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-6",
        "startSec": 34.8,
        "endSec": 41.58,
        "text": "our hen The hen went to bed,",
        "words": [
          {
            "text": "our",
            "clean": "our",
            "startSec": 34.8,
            "endSec": 35.38
          },
          {
            "text": "hen",
            "clean": "hen",
            "startSec": 35.38,
            "endSec": 36.42
          },
          {
            "text": "The",
            "clean": "the",
            "startSec": 36.42,
            "endSec": 37.5
          },
          {
            "text": "hen",
            "clean": "hen",
            "startSec": 37.5,
            "endSec": 38.58
          },
          {
            "text": "went",
            "clean": "went",
            "startSec": 38.58,
            "endSec": 39.12
          },
          {
            "text": "to",
            "clean": "to",
            "startSec": 39.12,
            "endSec": 39.84
          },
          {
            "text": "bed,",
            "clean": "bed",
            "startSec": 39.84,
            "endSec": 41.58
          }
        ]
      },
      {
        "id": "ben-and-the-hen-line-7",
        "startSec": 42.2,
        "endSec": 45.24,
        "text": "then fed her bread",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 42.2,
            "endSec": 43.08
          },
          {
            "text": "fed",
            "clean": "fed",
            "startSec": 43.08,
            "endSec": 43.7
          },
          {
            "text": "her",
            "clean": "her",
            "startSec": 43.7,
            "endSec": 44.3
          },
          {
            "text": "bread",
            "clean": "bread",
            "startSec": 44.3,
            "endSec": 45.24
          }
        ]
      }
    ]
  },
  {
    "id": "the-pig-in-the-pit",
    "title": "The Pig in the Pit",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/The_Pig_in_the_Pit.mp3",
    "durationSec": 60.68,
    "category": "short-i",
    "targetSoundLabel": "Short I (/\u026a/)",
    "targetGrapheme": "i",
    "highlightPatterns": [
      "i"
    ],
    "theme": {
      "cardBg": "from-pink-50 via-rose-50/80 to-fuchsia-50",
      "cardBorder": "border-pink-200",
      "badgeBg": "bg-pink-100",
      "badgeText": "text-pink-800",
      "accentHex": "#DB2777",
      "illustration": "pig"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "the-pig-in-the-pit-line-1",
        "startSec": 8.26,
        "endSec": 14.4,
        "text": "Tim has a pig The pig is",
        "words": [
          {
            "text": "Tim",
            "clean": "tim",
            "startSec": 8.26,
            "endSec": 9.54
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 9.54,
            "endSec": 10.56
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 10.56,
            "endSec": 11.06
          },
          {
            "text": "pig",
            "clean": "pig",
            "startSec": 11.06,
            "endSec": 11.82
          },
          {
            "text": "The",
            "clean": "the",
            "startSec": 11.82,
            "endSec": 13.24
          },
          {
            "text": "pig",
            "clean": "pig",
            "startSec": 13.24,
            "endSec": 13.88
          },
          {
            "text": "is",
            "clean": "is",
            "startSec": 13.88,
            "endSec": 14.4
          }
        ]
      },
      {
        "id": "the-pig-in-the-pit-line-2",
        "startSec": 14.4,
        "endSec": 20.08,
        "text": "big It digs in the pit Then",
        "words": [
          {
            "text": "big",
            "clean": "big",
            "startSec": 14.4,
            "endSec": 15.34
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 15.34,
            "endSec": 16.5
          },
          {
            "text": "digs",
            "clean": "digs",
            "startSec": 16.5,
            "endSec": 17.22
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 17.22,
            "endSec": 17.6
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 17.6,
            "endSec": 17.94
          },
          {
            "text": "pit",
            "clean": "pit",
            "startSec": 17.94,
            "endSec": 18.58
          },
          {
            "text": "Then",
            "clean": "then",
            "startSec": 18.58,
            "endSec": 20.08
          }
        ]
      },
      {
        "id": "the-pig-in-the-pit-line-3",
        "startSec": 20.08,
        "endSec": 29.34,
        "text": "sits in the mud Tim has a",
        "words": [
          {
            "text": "sits",
            "clean": "sits",
            "startSec": 20.08,
            "endSec": 20.64
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 20.64,
            "endSec": 21.02
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 21.02,
            "endSec": 21.46
          },
          {
            "text": "mud",
            "clean": "mud",
            "startSec": 21.46,
            "endSec": 23.2
          },
          {
            "text": "Tim",
            "clean": "tim",
            "startSec": 26.92,
            "endSec": 28.08
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 28.08,
            "endSec": 28.78
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 28.78,
            "endSec": 29.34
          }
        ]
      },
      {
        "id": "the-pig-in-the-pit-line-4",
        "startSec": 29.34,
        "endSec": 33.62,
        "text": "pit, the pig is big,",
        "words": [
          {
            "text": "pit,",
            "clean": "pit",
            "startSec": 29.34,
            "endSec": 29.92
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 31.0,
            "endSec": 31.64
          },
          {
            "text": "pig",
            "clean": "pig",
            "startSec": 31.64,
            "endSec": 32.12
          },
          {
            "text": "is",
            "clean": "is",
            "startSec": 32.12,
            "endSec": 32.7
          },
          {
            "text": "big,",
            "clean": "big",
            "startSec": 32.7,
            "endSec": 33.62
          }
        ]
      },
      {
        "id": "the-pig-in-the-pit-line-5",
        "startSec": 34.62,
        "endSec": 36.6,
        "text": "it digs in the pit,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 34.62,
            "endSec": 35.08
          },
          {
            "text": "digs",
            "clean": "digs",
            "startSec": 35.08,
            "endSec": 35.5
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 35.5,
            "endSec": 35.88
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 35.88,
            "endSec": 36.22
          },
          {
            "text": "pit,",
            "clean": "pit",
            "startSec": 36.22,
            "endSec": 36.6
          }
        ]
      },
      {
        "id": "the-pig-in-the-pit-line-6",
        "startSec": 37.52,
        "endSec": 40.12,
        "text": "then sits in the mud.",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 37.52,
            "endSec": 38.36
          },
          {
            "text": "sits",
            "clean": "sits",
            "startSec": 38.36,
            "endSec": 38.96
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 38.96,
            "endSec": 39.32
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 39.32,
            "endSec": 39.74
          },
          {
            "text": "mud.",
            "clean": "mud",
            "startSec": 39.74,
            "endSec": 40.12
          }
        ]
      }
    ]
  },
  {
    "id": "the-dog-on-the-log",
    "title": "The Dog on the Log",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/The_Dog_on_the_Log.mp3",
    "durationSec": 60.06,
    "category": "short-o",
    "targetSoundLabel": "Short O (/\u0252/)",
    "targetGrapheme": "o",
    "highlightPatterns": [
      "o"
    ],
    "theme": {
      "cardBg": "from-sky-50 via-blue-50/80 to-indigo-50",
      "cardBorder": "border-sky-200",
      "badgeBg": "bg-sky-100",
      "badgeText": "text-sky-800",
      "accentHex": "#0284C7",
      "illustration": "dog"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "the-dog-on-the-log-line-1",
        "startSec": 9.83,
        "endSec": 15.68,
        "text": "Tom has a dog The dog likes",
        "words": [
          {
            "text": "Tom",
            "clean": "tom",
            "startSec": 9.83,
            "endSec": 10.48
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 10.48,
            "endSec": 11.18
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 11.18,
            "endSec": 11.56
          },
          {
            "text": "dog",
            "clean": "dog",
            "startSec": 11.56,
            "endSec": 12.21
          },
          {
            "text": "The",
            "clean": "the",
            "startSec": 13.88,
            "endSec": 14.74
          },
          {
            "text": "dog",
            "clean": "dog",
            "startSec": 14.74,
            "endSec": 15.3
          },
          {
            "text": "likes",
            "clean": "likes",
            "startSec": 15.3,
            "endSec": 15.68
          }
        ]
      },
      {
        "id": "the-dog-on-the-log-line-2",
        "startSec": 15.68,
        "endSec": 21.3,
        "text": "to jog It hops on a log",
        "words": [
          {
            "text": "to",
            "clean": "to",
            "startSec": 15.68,
            "endSec": 16.1
          },
          {
            "text": "jog",
            "clean": "jog",
            "startSec": 16.1,
            "endSec": 16.96
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 18.63,
            "endSec": 19.28
          },
          {
            "text": "hops",
            "clean": "hops",
            "startSec": 19.28,
            "endSec": 19.88
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 19.88,
            "endSec": 20.3
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 20.3,
            "endSec": 20.84
          },
          {
            "text": "log",
            "clean": "log",
            "startSec": 20.84,
            "endSec": 21.3
          }
        ]
      },
      {
        "id": "the-dog-on-the-log-line-3",
        "startSec": 22.92,
        "endSec": 29.36,
        "text": "Then sits in the fog Tom has",
        "words": [
          {
            "text": "Then",
            "clean": "then",
            "startSec": 22.92,
            "endSec": 23.84
          },
          {
            "text": "sits",
            "clean": "sits",
            "startSec": 23.84,
            "endSec": 24.22
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 24.22,
            "endSec": 24.72
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 24.72,
            "endSec": 25.16
          },
          {
            "text": "fog",
            "clean": "fog",
            "startSec": 25.16,
            "endSec": 26.04
          },
          {
            "text": "Tom",
            "clean": "tom",
            "startSec": 28.2,
            "endSec": 28.96
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 28.96,
            "endSec": 29.36
          }
        ]
      },
      {
        "id": "the-dog-on-the-log-line-4",
        "startSec": 29.36,
        "endSec": 35.38,
        "text": "a dog The dog likes to jog",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 29.36,
            "endSec": 29.7
          },
          {
            "text": "dog",
            "clean": "dog",
            "startSec": 29.7,
            "endSec": 30.28
          },
          {
            "text": "The",
            "clean": "the",
            "startSec": 31.76,
            "endSec": 32.92
          },
          {
            "text": "dog",
            "clean": "dog",
            "startSec": 32.92,
            "endSec": 33.44
          },
          {
            "text": "likes",
            "clean": "likes",
            "startSec": 33.44,
            "endSec": 33.8
          },
          {
            "text": "to",
            "clean": "to",
            "startSec": 33.8,
            "endSec": 34.28
          },
          {
            "text": "jog",
            "clean": "jog",
            "startSec": 34.28,
            "endSec": 35.38
          }
        ]
      },
      {
        "id": "the-dog-on-the-log-line-5",
        "startSec": 36.2,
        "endSec": 42.48,
        "text": "It hops on a log And sits",
        "words": [
          {
            "text": "It",
            "clean": "it",
            "startSec": 36.2,
            "endSec": 37.42
          },
          {
            "text": "hops",
            "clean": "hops",
            "startSec": 37.42,
            "endSec": 38.0
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 38.0,
            "endSec": 38.4
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 38.4,
            "endSec": 39.0
          },
          {
            "text": "log",
            "clean": "log",
            "startSec": 39.0,
            "endSec": 39.66
          },
          {
            "text": "And",
            "clean": "and",
            "startSec": 40.2,
            "endSec": 41.92
          },
          {
            "text": "sits",
            "clean": "sits",
            "startSec": 41.92,
            "endSec": 42.48
          }
        ]
      },
      {
        "id": "the-dog-on-the-log-line-6",
        "startSec": 42.48,
        "endSec": 45.22,
        "text": "in the fog",
        "words": [
          {
            "text": "in",
            "clean": "in",
            "startSec": 42.48,
            "endSec": 42.84
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 42.84,
            "endSec": 43.24
          },
          {
            "text": "fog",
            "clean": "fog",
            "startSec": 43.24,
            "endSec": 45.22
          }
        ]
      }
    ]
  },
  {
    "id": "hugs-a-brown-mug",
    "title": "Hugs a Brown Mug",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Hugs_a_Brown_Mug.mp3",
    "durationSec": 60.92,
    "category": "short-u",
    "targetSoundLabel": "Short U (/\u028c/)",
    "targetGrapheme": "u",
    "highlightPatterns": [
      "u"
    ],
    "theme": {
      "cardBg": "from-violet-50 via-purple-50/80 to-fuchsia-50",
      "cardBorder": "border-violet-200",
      "badgeBg": "bg-violet-100",
      "badgeText": "text-violet-800",
      "accentHex": "#7C3AED",
      "illustration": "mug"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "hugs-a-brown-mug-line-1",
        "startSec": 10.58,
        "endSec": 14.92,
        "text": "I'm bug in the sun,",
        "words": [
          {
            "text": "I'm",
            "clean": "i'm",
            "startSec": 10.58,
            "endSec": 11.94
          },
          {
            "text": "bug",
            "clean": "bug",
            "startSec": 11.94,
            "endSec": 12.1
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 12.1,
            "endSec": 12.78
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 12.78,
            "endSec": 13.46
          },
          {
            "text": "sun,",
            "clean": "sun",
            "startSec": 13.46,
            "endSec": 14.92
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-2",
        "startSec": 14.92,
        "endSec": 19.62,
        "text": "it runs and has fun,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 14.92,
            "endSec": 16.66
          },
          {
            "text": "runs",
            "clean": "runs",
            "startSec": 16.66,
            "endSec": 17.14
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 17.14,
            "endSec": 17.74
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 17.74,
            "endSec": 18.34
          },
          {
            "text": "fun,",
            "clean": "fun",
            "startSec": 18.34,
            "endSec": 19.62
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-3",
        "startSec": 20.26,
        "endSec": 24.02,
        "text": "it jumps on our rug,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 20.26,
            "endSec": 20.66
          },
          {
            "text": "jumps",
            "clean": "jumps",
            "startSec": 20.66,
            "endSec": 21.4
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 21.4,
            "endSec": 22.5
          },
          {
            "text": "our",
            "clean": "our",
            "startSec": 22.5,
            "endSec": 23.14
          },
          {
            "text": "rug,",
            "clean": "rug",
            "startSec": 23.14,
            "endSec": 24.02
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-4",
        "startSec": 24.74,
        "endSec": 39.36,
        "text": "then hugs up mug I'm about to",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 24.74,
            "endSec": 25.3
          },
          {
            "text": "hugs",
            "clean": "hugs",
            "startSec": 25.3,
            "endSec": 26.08
          },
          {
            "text": "up",
            "clean": "up",
            "startSec": 26.08,
            "endSec": 26.76
          },
          {
            "text": "mug",
            "clean": "mug",
            "startSec": 26.76,
            "endSec": 27.36
          },
          {
            "text": "I'm",
            "clean": "i'm",
            "startSec": 37.88,
            "endSec": 39.1
          },
          {
            "text": "about",
            "clean": "about",
            "startSec": 39.1,
            "endSec": 39.24
          },
          {
            "text": "to",
            "clean": "to",
            "startSec": 39.24,
            "endSec": 39.36
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-5",
        "startSec": 39.36,
        "endSec": 42.84,
        "text": "sit in the sun,",
        "words": [
          {
            "text": "sit",
            "clean": "sit",
            "startSec": 39.36,
            "endSec": 39.76
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 39.76,
            "endSec": 40.38
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 40.38,
            "endSec": 41.02
          },
          {
            "text": "sun,",
            "clean": "sun",
            "startSec": 41.02,
            "endSec": 42.84
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-6",
        "startSec": 43.42,
        "endSec": 46.8,
        "text": "it runs and has fun,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 43.42,
            "endSec": 43.76
          },
          {
            "text": "runs",
            "clean": "runs",
            "startSec": 43.76,
            "endSec": 44.32
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 44.32,
            "endSec": 44.9
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 44.9,
            "endSec": 45.48
          },
          {
            "text": "fun,",
            "clean": "fun",
            "startSec": 45.48,
            "endSec": 46.8
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-7",
        "startSec": 47.42,
        "endSec": 51.32,
        "text": "it jumps on our run,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 47.42,
            "endSec": 47.84
          },
          {
            "text": "jumps",
            "clean": "jumps",
            "startSec": 47.84,
            "endSec": 48.56
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 48.56,
            "endSec": 49.64
          },
          {
            "text": "our",
            "clean": "our",
            "startSec": 49.64,
            "endSec": 50.24
          },
          {
            "text": "run,",
            "clean": "run",
            "startSec": 50.24,
            "endSec": 51.32
          }
        ]
      },
      {
        "id": "hugs-a-brown-mug-line-8",
        "startSec": 51.78,
        "endSec": 53.58,
        "text": "then hugs",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 51.78,
            "endSec": 52.42
          },
          {
            "text": "hugs",
            "clean": "hugs",
            "startSec": 52.42,
            "endSec": 53.58
          }
        ]
      }
    ]
  },
  {
    "id": "banana-on-the-run",
    "title": "Banana on the Run",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Banana_on_the_Run.mp3",
    "durationSec": 60.11,
    "category": "short-u",
    "targetSoundLabel": "Short U (/\u028c/)",
    "targetGrapheme": "u",
    "highlightPatterns": [
      "u"
    ],
    "theme": {
      "cardBg": "from-yellow-50 via-lime-50/70 to-amber-50",
      "cardBorder": "border-yellow-200",
      "badgeBg": "bg-yellow-100",
      "badgeText": "text-yellow-800",
      "accentHex": "#CA8A04",
      "illustration": "banana"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "banana-on-the-run-line-1",
        "startSec": 8.94,
        "endSec": 16.04,
        "text": "A little banana was left in the",
        "words": [
          {
            "text": "A",
            "clean": "a",
            "startSec": 8.94,
            "endSec": 10.34
          },
          {
            "text": "little",
            "clean": "little",
            "startSec": 10.34,
            "endSec": 11.06
          },
          {
            "text": "banana",
            "clean": "banana",
            "startSec": 11.06,
            "endSec": 12.52
          },
          {
            "text": "was",
            "clean": "was",
            "startSec": 12.52,
            "endSec": 14.82
          },
          {
            "text": "left",
            "clean": "left",
            "startSec": 14.82,
            "endSec": 15.26
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 15.26,
            "endSec": 15.64
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 15.64,
            "endSec": 16.04
          }
        ]
      },
      {
        "id": "banana-on-the-run-line-2",
        "startSec": 16.04,
        "endSec": 24.2,
        "text": "sun It rolled away slowly And made",
        "words": [
          {
            "text": "sun",
            "clean": "sun",
            "startSec": 16.04,
            "endSec": 17.28
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 17.28,
            "endSec": 19.36
          },
          {
            "text": "rolled",
            "clean": "rolled",
            "startSec": 19.36,
            "endSec": 19.68
          },
          {
            "text": "away",
            "clean": "away",
            "startSec": 19.68,
            "endSec": 20.4
          },
          {
            "text": "slowly",
            "clean": "slowly",
            "startSec": 20.4,
            "endSec": 21.8
          },
          {
            "text": "And",
            "clean": "and",
            "startSec": 21.8,
            "endSec": 23.88
          },
          {
            "text": "made",
            "clean": "made",
            "startSec": 23.88,
            "endSec": 24.2
          }
        ]
      },
      {
        "id": "banana-on-the-run-line-3",
        "startSec": 24.2,
        "endSec": 32.94,
        "text": "a funny run A little banana Was",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 24.2,
            "endSec": 24.54
          },
          {
            "text": "funny",
            "clean": "funny",
            "startSec": 24.54,
            "endSec": 24.82
          },
          {
            "text": "run",
            "clean": "run",
            "startSec": 24.82,
            "endSec": 25.8
          },
          {
            "text": "A",
            "clean": "a",
            "startSec": 26.82,
            "endSec": 28.48
          },
          {
            "text": "little",
            "clean": "little",
            "startSec": 28.48,
            "endSec": 29.18
          },
          {
            "text": "banana",
            "clean": "banana",
            "startSec": 29.18,
            "endSec": 30.28
          },
          {
            "text": "Was",
            "clean": "was",
            "startSec": 30.8,
            "endSec": 32.94
          }
        ]
      },
      {
        "id": "banana-on-the-run-line-4",
        "startSec": 32.94,
        "endSec": 38.56,
        "text": "left in the sun It rolled away",
        "words": [
          {
            "text": "left",
            "clean": "left",
            "startSec": 32.94,
            "endSec": 33.36
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 33.36,
            "endSec": 33.78
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 33.78,
            "endSec": 34.18
          },
          {
            "text": "sun",
            "clean": "sun",
            "startSec": 34.18,
            "endSec": 35.74
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 35.74,
            "endSec": 37.52
          },
          {
            "text": "rolled",
            "clean": "rolled",
            "startSec": 37.52,
            "endSec": 37.84
          },
          {
            "text": "away",
            "clean": "away",
            "startSec": 37.84,
            "endSec": 38.56
          }
        ]
      },
      {
        "id": "banana-on-the-run-line-5",
        "startSec": 38.56,
        "endSec": 44.52,
        "text": "slowly And made a funny run",
        "words": [
          {
            "text": "slowly",
            "clean": "slowly",
            "startSec": 38.56,
            "endSec": 39.64
          },
          {
            "text": "And",
            "clean": "and",
            "startSec": 40.8,
            "endSec": 42.0
          },
          {
            "text": "made",
            "clean": "made",
            "startSec": 42.0,
            "endSec": 42.3
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 42.3,
            "endSec": 42.66
          },
          {
            "text": "funny",
            "clean": "funny",
            "startSec": 42.66,
            "endSec": 42.98
          },
          {
            "text": "run",
            "clean": "run",
            "startSec": 42.98,
            "endSec": 44.52
          }
        ]
      }
    ]
  },
  {
    "id": "clay-cake-afternoon",
    "title": "Clay Cake Afternoon",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Clay_Cake_Afternoon.mp3",
    "durationSec": 59.09,
    "category": "other",
    "targetSoundLabel": "Long A (ai / ay / a_e)",
    "targetGrapheme": "ai / ay",
    "highlightPatterns": [
      "ai",
      "ay"
    ],
    "theme": {
      "cardBg": "from-fuchsia-50 via-pink-50/70 to-rose-50",
      "cardBorder": "border-fuchsia-200",
      "badgeBg": "bg-fuchsia-100",
      "badgeText": "text-fuchsia-800",
      "accentHex": "#C026D3",
      "illustration": "cake"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "clay-cake-afternoon-line-1",
        "startSec": 8.78,
        "endSec": 11.0,
        "text": "Rain came today,",
        "words": [
          {
            "text": "Rain",
            "clean": "rain",
            "startSec": 8.78,
            "endSec": 9.62
          },
          {
            "text": "came",
            "clean": "came",
            "startSec": 9.62,
            "endSec": 10.04
          },
          {
            "text": "today,",
            "clean": "today",
            "startSec": 10.04,
            "endSec": 11.0
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-2",
        "startSec": 11.0,
        "endSec": 13.46,
        "text": "we went out to play,",
        "words": [
          {
            "text": "we",
            "clean": "we",
            "startSec": 11.0,
            "endSec": 11.76
          },
          {
            "text": "went",
            "clean": "went",
            "startSec": 11.76,
            "endSec": 12.12
          },
          {
            "text": "out",
            "clean": "out",
            "startSec": 12.12,
            "endSec": 12.38
          },
          {
            "text": "to",
            "clean": "to",
            "startSec": 12.38,
            "endSec": 12.74
          },
          {
            "text": "play,",
            "clean": "play",
            "startSec": 12.74,
            "endSec": 13.46
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-3",
        "startSec": 14.0,
        "endSec": 16.06,
        "text": "we made a clay cake,",
        "words": [
          {
            "text": "we",
            "clean": "we",
            "startSec": 14.0,
            "endSec": 14.24
          },
          {
            "text": "made",
            "clean": "made",
            "startSec": 14.24,
            "endSec": 14.74
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 14.74,
            "endSec": 15.06
          },
          {
            "text": "clay",
            "clean": "clay",
            "startSec": 15.06,
            "endSec": 15.54
          },
          {
            "text": "cake,",
            "clean": "cake",
            "startSec": 15.54,
            "endSec": 16.06
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-4",
        "startSec": 16.14,
        "endSec": 18.34,
        "text": "then danced in the rain.",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 16.14,
            "endSec": 16.42
          },
          {
            "text": "danced",
            "clean": "danced",
            "startSec": 16.42,
            "endSec": 16.72
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 16.72,
            "endSec": 17.04
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 17.04,
            "endSec": 17.36
          },
          {
            "text": "rain.",
            "clean": "rain",
            "startSec": 17.36,
            "endSec": 18.34
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-5",
        "startSec": 27.28,
        "endSec": 29.3,
        "text": "Rain came today,",
        "words": [
          {
            "text": "Rain",
            "clean": "rain",
            "startSec": 27.28,
            "endSec": 28.06
          },
          {
            "text": "came",
            "clean": "came",
            "startSec": 28.06,
            "endSec": 28.36
          },
          {
            "text": "today,",
            "clean": "today",
            "startSec": 28.36,
            "endSec": 29.3
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-6",
        "startSec": 29.86,
        "endSec": 33.02,
        "text": "we went out to play We made",
        "words": [
          {
            "text": "we",
            "clean": "we",
            "startSec": 29.86,
            "endSec": 30.1
          },
          {
            "text": "went",
            "clean": "went",
            "startSec": 30.1,
            "endSec": 30.4
          },
          {
            "text": "out",
            "clean": "out",
            "startSec": 30.4,
            "endSec": 30.7
          },
          {
            "text": "to",
            "clean": "to",
            "startSec": 30.7,
            "endSec": 31.12
          },
          {
            "text": "play",
            "clean": "play",
            "startSec": 31.12,
            "endSec": 31.72
          },
          {
            "text": "We",
            "clean": "we",
            "startSec": 31.72,
            "endSec": 32.5
          },
          {
            "text": "made",
            "clean": "made",
            "startSec": 32.5,
            "endSec": 33.02
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-7",
        "startSec": 33.02,
        "endSec": 34.34,
        "text": "a clay cake,",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 33.02,
            "endSec": 33.38
          },
          {
            "text": "clay",
            "clean": "clay",
            "startSec": 33.38,
            "endSec": 33.82
          },
          {
            "text": "cake,",
            "clean": "cake",
            "startSec": 33.82,
            "endSec": 34.34
          }
        ]
      },
      {
        "id": "clay-cake-afternoon-line-8",
        "startSec": 34.42,
        "endSec": 36.34,
        "text": "then danced in the rain",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 34.42,
            "endSec": 34.7
          },
          {
            "text": "danced",
            "clean": "danced",
            "startSec": 34.7,
            "endSec": 35.0
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 35.0,
            "endSec": 35.34
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 35.34,
            "endSec": 35.66
          },
          {
            "text": "rain",
            "clean": "rain",
            "startSec": 35.66,
            "endSec": 36.34
          }
        ]
      }
    ]
  },
  {
    "id": "little-yellow-wings",
    "title": "Little Yellow Wings",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Little_Yellow_Wings.mp3",
    "durationSec": 59.95,
    "category": "other",
    "targetSoundLabel": "Long E (ee / ea)",
    "targetGrapheme": "ee / ea",
    "highlightPatterns": [
      "ee",
      "ea"
    ],
    "theme": {
      "cardBg": "from-amber-50 via-yellow-50/70 to-lime-50",
      "cardBorder": "border-amber-200",
      "badgeBg": "bg-amber-100",
      "badgeText": "text-amber-800",
      "accentHex": "#D97706",
      "illustration": "wings"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "little-yellow-wings-line-1",
        "startSec": 8.84,
        "endSec": 15.7,
        "text": "A bee in a tree Can you",
        "words": [
          {
            "text": "A",
            "clean": "a",
            "startSec": 8.84,
            "endSec": 10.24
          },
          {
            "text": "bee",
            "clean": "bee",
            "startSec": 10.24,
            "endSec": 10.98
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 10.98,
            "endSec": 11.28
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 11.28,
            "endSec": 11.62
          },
          {
            "text": "tree",
            "clean": "tree",
            "startSec": 11.62,
            "endSec": 12.86
          },
          {
            "text": "Can",
            "clean": "can",
            "startSec": 12.86,
            "endSec": 15.34
          },
          {
            "text": "you",
            "clean": "you",
            "startSec": 15.34,
            "endSec": 15.7
          }
        ]
      },
      {
        "id": "little-yellow-wings-line-2",
        "startSec": 15.7,
        "endSec": 21.58,
        "text": "see me? It flies by a leaf",
        "words": [
          {
            "text": "see",
            "clean": "see",
            "startSec": 15.7,
            "endSec": 16.0
          },
          {
            "text": "me?",
            "clean": "me",
            "startSec": 16.0,
            "endSec": 17.12
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 17.98,
            "endSec": 19.38
          },
          {
            "text": "flies",
            "clean": "flies",
            "startSec": 19.38,
            "endSec": 19.76
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 19.76,
            "endSec": 20.46
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 20.46,
            "endSec": 20.6
          },
          {
            "text": "leaf",
            "clean": "leaf",
            "startSec": 20.6,
            "endSec": 21.58
          }
        ]
      },
      {
        "id": "little-yellow-wings-line-3",
        "startSec": 21.58,
        "endSec": 29.38,
        "text": "Then rests its feet I'll be in",
        "words": [
          {
            "text": "Then",
            "clean": "then",
            "startSec": 21.58,
            "endSec": 22.7
          },
          {
            "text": "rests",
            "clean": "rests",
            "startSec": 22.7,
            "endSec": 23.18
          },
          {
            "text": "its",
            "clean": "its",
            "startSec": 23.18,
            "endSec": 23.84
          },
          {
            "text": "feet",
            "clean": "feet",
            "startSec": 23.84,
            "endSec": 25.14
          },
          {
            "text": "I'll",
            "clean": "i'll",
            "startSec": 27.06,
            "endSec": 28.46
          },
          {
            "text": "be",
            "clean": "be",
            "startSec": 28.46,
            "endSec": 29.06
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 29.06,
            "endSec": 29.38
          }
        ]
      },
      {
        "id": "little-yellow-wings-line-4",
        "startSec": 29.38,
        "endSec": 35.98,
        "text": "a tree Can you see me?",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 29.38,
            "endSec": 29.68
          },
          {
            "text": "tree",
            "clean": "tree",
            "startSec": 29.68,
            "endSec": 31.0
          },
          {
            "text": "Can",
            "clean": "can",
            "startSec": 31.0,
            "endSec": 33.44
          },
          {
            "text": "you",
            "clean": "you",
            "startSec": 33.44,
            "endSec": 33.8
          },
          {
            "text": "see",
            "clean": "see",
            "startSec": 33.8,
            "endSec": 34.1
          },
          {
            "text": "me?",
            "clean": "me",
            "startSec": 34.1,
            "endSec": 35.98
          }
        ]
      },
      {
        "id": "little-yellow-wings-line-5",
        "startSec": 35.98,
        "endSec": 41.48,
        "text": "It flies by a leaf and rests",
        "words": [
          {
            "text": "It",
            "clean": "it",
            "startSec": 35.98,
            "endSec": 37.62
          },
          {
            "text": "flies",
            "clean": "flies",
            "startSec": 37.62,
            "endSec": 37.96
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 37.96,
            "endSec": 38.52
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 38.52,
            "endSec": 38.8
          },
          {
            "text": "leaf",
            "clean": "leaf",
            "startSec": 38.8,
            "endSec": 39.72
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 39.72,
            "endSec": 40.94
          },
          {
            "text": "rests",
            "clean": "rests",
            "startSec": 40.94,
            "endSec": 41.48
          }
        ]
      },
      {
        "id": "little-yellow-wings-line-6",
        "startSec": 41.48,
        "endSec": 42.98,
        "text": "its feet.",
        "words": [
          {
            "text": "its",
            "clean": "its",
            "startSec": 41.48,
            "endSec": 42.06
          },
          {
            "text": "feet.",
            "clean": "feet",
            "startSec": 42.06,
            "endSec": 42.98
          }
        ]
      }
    ]
  },
  {
    "id": "kite-in-the-sky",
    "title": "Kite in the Sky",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Kite_in_the_Sky.mp3",
    "durationSec": 58.25,
    "category": "other",
    "targetSoundLabel": "Long I (igh / y / i_e)",
    "targetGrapheme": "igh / y",
    "highlightPatterns": [
      "igh",
      "y"
    ],
    "theme": {
      "cardBg": "from-cyan-50 via-sky-50/80 to-blue-50",
      "cardBorder": "border-cyan-200",
      "badgeBg": "bg-cyan-100",
      "badgeText": "text-cyan-800",
      "accentHex": "#0891B2",
      "illustration": "kite"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "kite-in-the-sky-line-1",
        "startSec": 8.74,
        "endSec": 16.14,
        "text": "My kite can fly up in the",
        "words": [
          {
            "text": "My",
            "clean": "my",
            "startSec": 8.74,
            "endSec": 10.14
          },
          {
            "text": "kite",
            "clean": "kite",
            "startSec": 10.14,
            "endSec": 10.9
          },
          {
            "text": "can",
            "clean": "can",
            "startSec": 10.9,
            "endSec": 11.52
          },
          {
            "text": "fly",
            "clean": "fly",
            "startSec": 11.52,
            "endSec": 12.92
          },
          {
            "text": "up",
            "clean": "up",
            "startSec": 12.92,
            "endSec": 15.04
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 15.04,
            "endSec": 15.64
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 15.64,
            "endSec": 16.14
          }
        ]
      },
      {
        "id": "kite-in-the-sky-line-2",
        "startSec": 16.14,
        "endSec": 24.68,
        "text": "sky It dips down low And climbs",
        "words": [
          {
            "text": "sky",
            "clean": "sky",
            "startSec": 16.14,
            "endSec": 17.9
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 17.9,
            "endSec": 19.36
          },
          {
            "text": "dips",
            "clean": "dips",
            "startSec": 19.36,
            "endSec": 20.04
          },
          {
            "text": "down",
            "clean": "down",
            "startSec": 20.04,
            "endSec": 20.7
          },
          {
            "text": "low",
            "clean": "low",
            "startSec": 20.7,
            "endSec": 23.18
          },
          {
            "text": "And",
            "clean": "and",
            "startSec": 23.18,
            "endSec": 24.08
          },
          {
            "text": "climbs",
            "clean": "climbs",
            "startSec": 24.08,
            "endSec": 24.68
          }
        ]
      },
      {
        "id": "kite-in-the-sky-line-3",
        "startSec": 24.68,
        "endSec": 33.02,
        "text": "up high My kite can fly Up",
        "words": [
          {
            "text": "up",
            "clean": "up",
            "startSec": 24.68,
            "endSec": 25.42
          },
          {
            "text": "high",
            "clean": "high",
            "startSec": 25.42,
            "endSec": 26.66
          },
          {
            "text": "My",
            "clean": "my",
            "startSec": 27.22,
            "endSec": 28.32
          },
          {
            "text": "kite",
            "clean": "kite",
            "startSec": 28.32,
            "endSec": 28.96
          },
          {
            "text": "can",
            "clean": "can",
            "startSec": 28.96,
            "endSec": 29.62
          },
          {
            "text": "fly",
            "clean": "fly",
            "startSec": 29.62,
            "endSec": 31.5
          },
          {
            "text": "Up",
            "clean": "up",
            "startSec": 31.5,
            "endSec": 33.02
          }
        ]
      },
      {
        "id": "kite-in-the-sky-line-4",
        "startSec": 33.02,
        "endSec": 40.96,
        "text": "in the sky It dips down low",
        "words": [
          {
            "text": "in",
            "clean": "in",
            "startSec": 33.02,
            "endSec": 33.68
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 33.68,
            "endSec": 34.14
          },
          {
            "text": "sky",
            "clean": "sky",
            "startSec": 34.14,
            "endSec": 36.0
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 36.0,
            "endSec": 37.56
          },
          {
            "text": "dips",
            "clean": "dips",
            "startSec": 37.56,
            "endSec": 38.06
          },
          {
            "text": "down",
            "clean": "down",
            "startSec": 38.06,
            "endSec": 38.74
          },
          {
            "text": "low",
            "clean": "low",
            "startSec": 38.74,
            "endSec": 40.96
          }
        ]
      },
      {
        "id": "kite-in-the-sky-line-5",
        "startSec": 40.96,
        "endSec": 44.84,
        "text": "And climbs up high",
        "words": [
          {
            "text": "And",
            "clean": "and",
            "startSec": 40.96,
            "endSec": 42.06
          },
          {
            "text": "climbs",
            "clean": "climbs",
            "startSec": 42.06,
            "endSec": 42.68
          },
          {
            "text": "up",
            "clean": "up",
            "startSec": 42.68,
            "endSec": 43.7
          },
          {
            "text": "high",
            "clean": "high",
            "startSec": 43.7,
            "endSec": 44.84
          }
        ]
      }
    ]
  },
  {
    "id": "a-spoon-in-june",
    "title": "A Spoon in June",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/A_Spoon_in_June.mp3",
    "durationSec": 59.74,
    "category": "other",
    "targetSoundLabel": "Long OO & U_E",
    "targetGrapheme": "oo / ue",
    "highlightPatterns": [
      "oo",
      "ue"
    ],
    "theme": {
      "cardBg": "from-sky-50 via-cyan-50/70 to-teal-50",
      "cardBorder": "border-sky-200",
      "badgeBg": "bg-sky-100",
      "badgeText": "text-sky-800",
      "accentHex": "#0284C7",
      "illustration": "spoon"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "a-spoon-in-june-line-1",
        "startSec": 9.08,
        "endSec": 13.74,
        "text": "The moon is bright,",
        "words": [
          {
            "text": "The",
            "clean": "the",
            "startSec": 9.08,
            "endSec": 10.42
          },
          {
            "text": "moon",
            "clean": "moon",
            "startSec": 10.42,
            "endSec": 11.04
          },
          {
            "text": "is",
            "clean": "is",
            "startSec": 11.04,
            "endSec": 11.56
          },
          {
            "text": "bright,",
            "clean": "bright",
            "startSec": 11.56,
            "endSec": 13.74
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-2",
        "startSec": 14.3,
        "endSec": 18.24,
        "text": "the stars shine blue,",
        "words": [
          {
            "text": "the",
            "clean": "the",
            "startSec": 14.3,
            "endSec": 14.96
          },
          {
            "text": "stars",
            "clean": "stars",
            "startSec": 14.96,
            "endSec": 15.52
          },
          {
            "text": "shine",
            "clean": "shine",
            "startSec": 15.52,
            "endSec": 16.06
          },
          {
            "text": "blue,",
            "clean": "blue",
            "startSec": 16.06,
            "endSec": 18.24
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-3",
        "startSec": 19.42,
        "endSec": 22.82,
        "text": "a spoon in June,",
        "words": [
          {
            "text": "a",
            "clean": "a",
            "startSec": 19.42,
            "endSec": 19.54
          },
          {
            "text": "spoon",
            "clean": "spoon",
            "startSec": 19.54,
            "endSec": 20.26
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 20.26,
            "endSec": 20.76
          },
          {
            "text": "June,",
            "clean": "june",
            "startSec": 20.76,
            "endSec": 22.82
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-4",
        "startSec": 24.0,
        "endSec": 27.06,
        "text": "can sing a tune.",
        "words": [
          {
            "text": "can",
            "clean": "can",
            "startSec": 24.0,
            "endSec": 24.16
          },
          {
            "text": "sing",
            "clean": "sing",
            "startSec": 24.16,
            "endSec": 24.84
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 24.84,
            "endSec": 25.34
          },
          {
            "text": "tune.",
            "clean": "tune",
            "startSec": 25.34,
            "endSec": 27.06
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-5",
        "startSec": 36.6,
        "endSec": 41.18,
        "text": "The moon is bright,",
        "words": [
          {
            "text": "The",
            "clean": "the",
            "startSec": 36.6,
            "endSec": 37.84
          },
          {
            "text": "moon",
            "clean": "moon",
            "startSec": 37.84,
            "endSec": 38.42
          },
          {
            "text": "is",
            "clean": "is",
            "startSec": 38.42,
            "endSec": 39.0
          },
          {
            "text": "bright,",
            "clean": "bright",
            "startSec": 39.0,
            "endSec": 41.18
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-6",
        "startSec": 41.78,
        "endSec": 45.9,
        "text": "The star shine blue,",
        "words": [
          {
            "text": "The",
            "clean": "the",
            "startSec": 41.78,
            "endSec": 42.38
          },
          {
            "text": "star",
            "clean": "star",
            "startSec": 42.38,
            "endSec": 42.94
          },
          {
            "text": "shine",
            "clean": "shine",
            "startSec": 42.94,
            "endSec": 43.58
          },
          {
            "text": "blue,",
            "clean": "blue",
            "startSec": 43.58,
            "endSec": 45.9
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-7",
        "startSec": 46.42,
        "endSec": 48.68,
        "text": "I spoon in June,",
        "words": [
          {
            "text": "I",
            "clean": "i",
            "startSec": 46.42,
            "endSec": 46.92
          },
          {
            "text": "spoon",
            "clean": "spoon",
            "startSec": 46.92,
            "endSec": 47.56
          },
          {
            "text": "in June,",
            "clean": "injune",
            "startSec": 47.56,
            "endSec": 48.68
          }
        ]
      },
      {
        "id": "a-spoon-in-june-line-8",
        "startSec": 50.36,
        "endSec": 55.06,
        "text": "Can't see much you",
        "words": [
          {
            "text": "Can't",
            "clean": "can't",
            "startSec": 50.36,
            "endSec": 51.76
          },
          {
            "text": "see",
            "clean": "see",
            "startSec": 51.76,
            "endSec": 52.14
          },
          {
            "text": "much",
            "clean": "much",
            "startSec": 52.14,
            "endSec": 52.7
          },
          {
            "text": "you",
            "clean": "you",
            "startSec": 52.7,
            "endSec": 55.06
          }
        ]
      }
    ]
  },
  {
    "id": "the-cooks-secret-nook",
    "title": "The Cook's Secret Nook",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/The_Cook_s_Secret_Nook.mp3",
    "durationSec": 59.32,
    "category": "other",
    "targetSoundLabel": "Short OO (/\u028a/)",
    "targetGrapheme": "oo",
    "highlightPatterns": [
      "oo"
    ],
    "theme": {
      "cardBg": "from-teal-50 via-emerald-50/70 to-cyan-50",
      "cardBorder": "border-teal-200",
      "badgeBg": "bg-teal-100",
      "badgeText": "text-teal-800",
      "accentHex": "#0D9488",
      "illustration": "cook"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "the-cooks-secret-nook-line-1",
        "startSec": 7.82,
        "endSec": 14.32,
        "text": "The cook took a book and stood",
        "words": [
          {
            "text": "The",
            "clean": "the",
            "startSec": 7.82,
            "endSec": 9.22
          },
          {
            "text": "cook",
            "clean": "cook",
            "startSec": 9.22,
            "endSec": 9.94
          },
          {
            "text": "took",
            "clean": "took",
            "startSec": 9.94,
            "endSec": 10.86
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 10.86,
            "endSec": 11.6
          },
          {
            "text": "book",
            "clean": "book",
            "startSec": 11.6,
            "endSec": 13.2
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 13.2,
            "endSec": 13.82
          },
          {
            "text": "stood",
            "clean": "stood",
            "startSec": 13.82,
            "endSec": 14.32
          }
        ]
      },
      {
        "id": "the-cooks-secret-nook-line-2",
        "startSec": 14.32,
        "endSec": 17.14,
        "text": "by the brook.",
        "words": [
          {
            "text": "by",
            "clean": "by",
            "startSec": 14.32,
            "endSec": 15.62
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 15.62,
            "endSec": 16.14
          },
          {
            "text": "brook.",
            "clean": "brook",
            "startSec": 16.14,
            "endSec": 17.14
          }
        ]
      },
      {
        "id": "the-cooks-secret-nook-line-3",
        "startSec": 18.12,
        "endSec": 25.2,
        "text": "He put good food inside our wooden.",
        "words": [
          {
            "text": "He",
            "clean": "he",
            "startSec": 18.12,
            "endSec": 18.36
          },
          {
            "text": "put",
            "clean": "put",
            "startSec": 18.36,
            "endSec": 19.12
          },
          {
            "text": "good",
            "clean": "good",
            "startSec": 19.12,
            "endSec": 20.26
          },
          {
            "text": "food",
            "clean": "food",
            "startSec": 20.26,
            "endSec": 22.2
          },
          {
            "text": "inside",
            "clean": "inside",
            "startSec": 22.2,
            "endSec": 23.28
          },
          {
            "text": "our",
            "clean": "our",
            "startSec": 23.28,
            "endSec": 24.22
          },
          {
            "text": "wooden.",
            "clean": "wooden",
            "startSec": 24.22,
            "endSec": 25.2
          }
        ]
      }
    ]
  },
  {
    "id": "a-bird-in-a-tree",
    "title": "A Bird in a Tree",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/A_Bird_in_a_Tree.mp3",
    "durationSec": 60.08,
    "category": "other",
    "targetSoundLabel": "R-Controlled (ir / ur)",
    "targetGrapheme": "ir / ur",
    "highlightPatterns": [
      "ir",
      "ur"
    ],
    "theme": {
      "cardBg": "from-emerald-50 via-teal-50/70 to-green-50",
      "cardBorder": "border-emerald-200",
      "badgeBg": "bg-emerald-100",
      "badgeText": "text-emerald-800",
      "accentHex": "#059669",
      "illustration": "bird"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "a-bird-in-a-tree-line-1",
        "startSec": 10.56,
        "endSec": 14.36,
        "text": "A bird in a tree saying a",
        "words": [
          {
            "text": "A",
            "clean": "a",
            "startSec": 10.56,
            "endSec": 11.52
          },
          {
            "text": "bird",
            "clean": "bird",
            "startSec": 11.52,
            "endSec": 12.02
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 12.02,
            "endSec": 12.36
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 12.36,
            "endSec": 12.76
          },
          {
            "text": "tree",
            "clean": "tree",
            "startSec": 12.76,
            "endSec": 13.3
          },
          {
            "text": "saying",
            "clean": "saying",
            "startSec": 13.3,
            "endSec": 14.1
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 14.1,
            "endSec": 14.36
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-2",
        "startSec": 14.36,
        "endSec": 17.52,
        "text": "sweet bird, a girl took a turn",
        "words": [
          {
            "text": "sweet",
            "clean": "sweet",
            "startSec": 14.36,
            "endSec": 14.86
          },
          {
            "text": "bird,",
            "clean": "bird",
            "startSec": 14.86,
            "endSec": 15.62
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 15.72,
            "endSec": 16.06
          },
          {
            "text": "girl",
            "clean": "girl",
            "startSec": 16.06,
            "endSec": 16.52
          },
          {
            "text": "took",
            "clean": "took",
            "startSec": 16.52,
            "endSec": 16.86
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 16.86,
            "endSec": 17.2
          },
          {
            "text": "turn",
            "clean": "turn",
            "startSec": 17.2,
            "endSec": 17.52
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-3",
        "startSec": 17.52,
        "endSec": 20.2,
        "text": "and watched the bird.",
        "words": [
          {
            "text": "and",
            "clean": "and",
            "startSec": 17.52,
            "endSec": 18.26
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 18.26,
            "endSec": 18.66
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 18.66,
            "endSec": 19.4
          },
          {
            "text": "bird.",
            "clean": "bird",
            "startSec": 19.4,
            "endSec": 20.2
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-4",
        "startSec": 37.86,
        "endSec": 41.54,
        "text": "A bird in a tree sang a",
        "words": [
          {
            "text": "A",
            "clean": "a",
            "startSec": 37.86,
            "endSec": 38.72
          },
          {
            "text": "bird",
            "clean": "bird",
            "startSec": 38.72,
            "endSec": 39.26
          },
          {
            "text": "in",
            "clean": "in",
            "startSec": 39.26,
            "endSec": 39.58
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 39.58,
            "endSec": 39.96
          },
          {
            "text": "tree",
            "clean": "tree",
            "startSec": 39.96,
            "endSec": 40.56
          },
          {
            "text": "sang",
            "clean": "sang",
            "startSec": 40.56,
            "endSec": 41.34
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 41.34,
            "endSec": 41.54
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-5",
        "startSec": 41.54,
        "endSec": 44.8,
        "text": "sweet bird, A girl took a turn,",
        "words": [
          {
            "text": "sweet",
            "clean": "sweet",
            "startSec": 41.54,
            "endSec": 42.04
          },
          {
            "text": "bird,",
            "clean": "bird",
            "startSec": 42.04,
            "endSec": 42.82
          },
          {
            "text": "A",
            "clean": "a",
            "startSec": 43.26,
            "endSec": 43.28
          },
          {
            "text": "girl",
            "clean": "girl",
            "startSec": 43.28,
            "endSec": 43.7
          },
          {
            "text": "took",
            "clean": "took",
            "startSec": 43.7,
            "endSec": 44.02
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 44.02,
            "endSec": 44.4
          },
          {
            "text": "turn,",
            "clean": "turn",
            "startSec": 44.4,
            "endSec": 44.8
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-6",
        "startSec": 44.8,
        "endSec": 48.28,
        "text": "I haven't watched the bird and watched",
        "words": [
          {
            "text": "I",
            "clean": "i",
            "startSec": 44.8,
            "endSec": 45.14
          },
          {
            "text": "haven't",
            "clean": "haven't",
            "startSec": 45.14,
            "endSec": 45.78
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 45.78,
            "endSec": 45.94
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 45.94,
            "endSec": 46.62
          },
          {
            "text": "bird",
            "clean": "bird",
            "startSec": 46.62,
            "endSec": 47.12
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 47.12,
            "endSec": 47.74
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 47.74,
            "endSec": 48.28
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-7",
        "startSec": 48.28,
        "endSec": 52.24,
        "text": "it turn I've watched the bird and",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 48.28,
            "endSec": 48.78
          },
          {
            "text": "turn",
            "clean": "turn",
            "startSec": 48.78,
            "endSec": 49.22
          },
          {
            "text": "I've",
            "clean": "i've",
            "startSec": 49.22,
            "endSec": 50.0
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 50.0,
            "endSec": 50.44
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 50.44,
            "endSec": 51.04
          },
          {
            "text": "bird",
            "clean": "bird",
            "startSec": 51.04,
            "endSec": 51.82
          },
          {
            "text": "and",
            "clean": "and",
            "startSec": 51.82,
            "endSec": 52.24
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-8",
        "startSec": 52.24,
        "endSec": 55.06,
        "text": "watched it turn I haven't watched it",
        "words": [
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 52.24,
            "endSec": 52.6
          },
          {
            "text": "it",
            "clean": "it",
            "startSec": 52.6,
            "endSec": 53.06
          },
          {
            "text": "turn",
            "clean": "turn",
            "startSec": 53.06,
            "endSec": 53.94
          },
          {
            "text": "I",
            "clean": "i",
            "startSec": 53.94,
            "endSec": 53.94
          },
          {
            "text": "haven't",
            "clean": "haven't",
            "startSec": 53.94,
            "endSec": 54.3
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 54.3,
            "endSec": 54.8
          },
          {
            "text": "it",
            "clean": "it",
            "startSec": 54.8,
            "endSec": 55.06
          }
        ]
      },
      {
        "id": "a-bird-in-a-tree-line-9",
        "startSec": 55.06,
        "endSec": 56.62,
        "text": "turn I haven't watched the bird",
        "words": [
          {
            "text": "turn",
            "clean": "turn",
            "startSec": 55.06,
            "endSec": 55.2
          },
          {
            "text": "I",
            "clean": "i",
            "startSec": 55.2,
            "endSec": 55.2
          },
          {
            "text": "haven't",
            "clean": "haven't",
            "startSec": 55.2,
            "endSec": 55.2
          },
          {
            "text": "watched",
            "clean": "watched",
            "startSec": 55.2,
            "endSec": 55.2
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 55.2,
            "endSec": 55.2
          },
          {
            "text": "bird",
            "clean": "bird",
            "startSec": 55.2,
            "endSec": 56.62
          }
        ]
      }
    ]
  },
  {
    "id": "marks-drive-to-the-farm",
    "title": "Mark's Drive to the Farm",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Mark_s_Drive_to_the_Farm.mp3",
    "durationSec": 60.08,
    "category": "other",
    "targetSoundLabel": "R-Controlled (ar)",
    "targetGrapheme": "ar",
    "highlightPatterns": [
      "ar"
    ],
    "theme": {
      "cardBg": "from-lime-50 via-emerald-50/70 to-green-50",
      "cardBorder": "border-lime-200",
      "badgeBg": "bg-lime-100",
      "badgeText": "text-lime-800",
      "accentHex": "#65A30D",
      "illustration": "farm"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "marks-drive-to-the-farm-line-1",
        "startSec": 11.0,
        "endSec": 19.06,
        "text": "Mark has a car It travels far",
        "words": [
          {
            "text": "Mark",
            "clean": "mark",
            "startSec": 11.0,
            "endSec": 11.88
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 11.88,
            "endSec": 13.26
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 13.26,
            "endSec": 13.78
          },
          {
            "text": "car",
            "clean": "car",
            "startSec": 13.78,
            "endSec": 15.0
          },
          {
            "text": "It",
            "clean": "it",
            "startSec": 15.0,
            "endSec": 17.08
          },
          {
            "text": "travels",
            "clean": "travels",
            "startSec": 17.08,
            "endSec": 17.88
          },
          {
            "text": "far",
            "clean": "far",
            "startSec": 17.88,
            "endSec": 19.06
          }
        ]
      },
      {
        "id": "marks-drive-to-the-farm-line-2",
        "startSec": 19.06,
        "endSec": 26.24,
        "text": "He parks by a farm Beside a",
        "words": [
          {
            "text": "He",
            "clean": "he",
            "startSec": 19.06,
            "endSec": 20.46
          },
          {
            "text": "parks",
            "clean": "parks",
            "startSec": 20.46,
            "endSec": 21.34
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 21.34,
            "endSec": 22.3
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 22.3,
            "endSec": 22.86
          },
          {
            "text": "farm",
            "clean": "farm",
            "startSec": 22.86,
            "endSec": 23.86
          },
          {
            "text": "Beside",
            "clean": "beside",
            "startSec": 23.86,
            "endSec": 25.62
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 25.62,
            "endSec": 26.24
          }
        ]
      },
      {
        "id": "marks-drive-to-the-farm-line-3",
        "startSec": 26.24,
        "endSec": 46.6,
        "text": "farm My has a car is travels far",
        "words": [
          {
            "text": "farm",
            "clean": "farm",
            "startSec": 26.24,
            "endSec": 27.22
          },
          {
            "text": "My",
            "clean": "my",
            "startSec": 37.98,
            "endSec": 39.38
          },
          {
            "text": "has a",
            "clean": "hasa",
            "startSec": 39.38,
            "endSec": 40.46
          },
          {
            "text": "car",
            "clean": "car",
            "startSec": 40.46,
            "endSec": 42.2
          },
          {
            "text": "is",
            "clean": "is",
            "startSec": 42.2,
            "endSec": 44.26
          },
          {
            "text": "travels",
            "clean": "travels",
            "startSec": 44.26,
            "endSec": 44.94
          },
          {
            "text": "far",
            "clean": "far",
            "startSec": 44.94,
            "endSec": 46.6
          }
        ]
      },
      {
        "id": "marks-drive-to-the-farm-line-4",
        "startSec": 46.6,
        "endSec": 54.98,
        "text": "Keep hearts by afar Beside a farm",
        "words": [
          {
            "text": "Keep",
            "clean": "keep",
            "startSec": 46.6,
            "endSec": 47.66
          },
          {
            "text": "hearts",
            "clean": "hearts",
            "startSec": 47.66,
            "endSec": 48.46
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 48.46,
            "endSec": 49.46
          },
          {
            "text": "afar",
            "clean": "afar",
            "startSec": 49.46,
            "endSec": 50.72
          },
          {
            "text": "Beside",
            "clean": "beside",
            "startSec": 50.72,
            "endSec": 52.96
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 52.96,
            "endSec": 53.52
          },
          {
            "text": "farm",
            "clean": "farm",
            "startSec": 53.52,
            "endSec": 54.98
          }
        ]
      }
    ]
  },
  {
    "id": "paul-has-a-ball",
    "title": "Paul Has a Ball",
    "audioUrl": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/songs/Paul_Has_a_Ball.mp3",
    "durationSec": 60.58,
    "category": "other",
    "targetSoundLabel": "Vowel Teams (au / al / or)",
    "targetGrapheme": "au / al",
    "highlightPatterns": [
      "au",
      "al"
    ],
    "theme": {
      "cardBg": "from-indigo-50 via-blue-50/70 to-sky-50",
      "cardBorder": "border-indigo-200",
      "badgeBg": "bg-indigo-100",
      "badgeText": "text-indigo-800",
      "accentHex": "#4F46E5",
      "illustration": "ball"
    },
    "hasLyrics": true,
    "lines": [
      {
        "id": "paul-has-a-ball-line-1",
        "startSec": 4.98,
        "endSec": 8.88,
        "text": "Paul has a ball,",
        "words": [
          {
            "text": "Paul",
            "clean": "paul",
            "startSec": 4.98,
            "endSec": 6.3
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 6.3,
            "endSec": 7.34
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 7.34,
            "endSec": 7.72
          },
          {
            "text": "ball,",
            "clean": "ball",
            "startSec": 7.72,
            "endSec": 8.88
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-2",
        "startSec": 8.88,
        "endSec": 13.46,
        "text": "it rolls by the wall,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 8.88,
            "endSec": 10.92
          },
          {
            "text": "rolls",
            "clean": "rolls",
            "startSec": 10.92,
            "endSec": 11.48
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 11.48,
            "endSec": 11.84
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 11.84,
            "endSec": 12.3
          },
          {
            "text": "wall,",
            "clean": "wall",
            "startSec": 12.3,
            "endSec": 13.46
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-3",
        "startSec": 14.58,
        "endSec": 17.74,
        "text": "he kicks it out doors,",
        "words": [
          {
            "text": "he",
            "clean": "he",
            "startSec": 14.58,
            "endSec": 15.5
          },
          {
            "text": "kicks",
            "clean": "kicks",
            "startSec": 15.5,
            "endSec": 15.82
          },
          {
            "text": "it",
            "clean": "it",
            "startSec": 15.82,
            "endSec": 16.28
          },
          {
            "text": "out",
            "clean": "out",
            "startSec": 16.28,
            "endSec": 16.74
          },
          {
            "text": "doors,",
            "clean": "doors",
            "startSec": 16.74,
            "endSec": 17.74
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-4",
        "startSec": 18.94,
        "endSec": 23.46,
        "text": "then now he's on the door.",
        "words": [
          {
            "text": "then",
            "clean": "then",
            "startSec": 18.94,
            "endSec": 19.6
          },
          {
            "text": "now",
            "clean": "now",
            "startSec": 19.6,
            "endSec": 20.06
          },
          {
            "text": "he's",
            "clean": "he's",
            "startSec": 20.06,
            "endSec": 20.36
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 20.36,
            "endSec": 20.76
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 20.76,
            "endSec": 21.3
          },
          {
            "text": "door.",
            "clean": "door",
            "startSec": 21.3,
            "endSec": 23.46
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-5",
        "startSec": 28.08,
        "endSec": 32.38,
        "text": "Paul has a ball,",
        "words": [
          {
            "text": "Paul",
            "clean": "paul",
            "startSec": 28.08,
            "endSec": 29.48
          },
          {
            "text": "has",
            "clean": "has",
            "startSec": 29.48,
            "endSec": 30.18
          },
          {
            "text": "a",
            "clean": "a",
            "startSec": 30.18,
            "endSec": 30.58
          },
          {
            "text": "ball,",
            "clean": "ball",
            "startSec": 30.58,
            "endSec": 32.38
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-6",
        "startSec": 32.38,
        "endSec": 36.56,
        "text": "it rolls by the wall,",
        "words": [
          {
            "text": "it",
            "clean": "it",
            "startSec": 32.38,
            "endSec": 33.8
          },
          {
            "text": "rolls",
            "clean": "rolls",
            "startSec": 33.8,
            "endSec": 34.36
          },
          {
            "text": "by",
            "clean": "by",
            "startSec": 34.36,
            "endSec": 34.72
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 34.72,
            "endSec": 35.14
          },
          {
            "text": "wall,",
            "clean": "wall",
            "startSec": 35.14,
            "endSec": 36.56
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-7",
        "startSec": 37.42,
        "endSec": 40.92,
        "text": "he kicks it out doors,",
        "words": [
          {
            "text": "he",
            "clean": "he",
            "startSec": 37.42,
            "endSec": 37.82
          },
          {
            "text": "kicks",
            "clean": "kicks",
            "startSec": 37.82,
            "endSec": 38.68
          },
          {
            "text": "it",
            "clean": "it",
            "startSec": 38.68,
            "endSec": 39.14
          },
          {
            "text": "out",
            "clean": "out",
            "startSec": 39.14,
            "endSec": 39.64
          },
          {
            "text": "doors,",
            "clean": "doors",
            "startSec": 39.64,
            "endSec": 40.92
          }
        ]
      },
      {
        "id": "paul-has-a-ball-line-8",
        "startSec": 40.92,
        "endSec": 46.08,
        "text": "Then it knocks on the door",
        "words": [
          {
            "text": "Then",
            "clean": "then",
            "startSec": 40.92,
            "endSec": 42.18
          },
          {
            "text": "it",
            "clean": "it",
            "startSec": 42.18,
            "endSec": 42.56
          },
          {
            "text": "knocks",
            "clean": "knocks",
            "startSec": 42.56,
            "endSec": 42.88
          },
          {
            "text": "on",
            "clean": "on",
            "startSec": 42.88,
            "endSec": 43.58
          },
          {
            "text": "the",
            "clean": "the",
            "startSec": 43.58,
            "endSec": 44.24
          },
          {
            "text": "door",
            "clean": "door",
            "startSec": 44.24,
            "endSec": 46.08
          }
        ]
      }
    ]
  }
];
