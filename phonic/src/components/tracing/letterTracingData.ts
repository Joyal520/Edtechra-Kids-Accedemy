export interface TracePoint {
  x: number; // 0..100 normalized canvas coordinate
  y: number; // 0..100 normalized canvas coordinate
}

export interface LetterCaseFormSpec {
  glyph: string;
  caseType: 'upper' | 'lower' | 'digraph';
  strokes: TracePoint[][];
  startPoint: TracePoint;
  strokeCount: number;
  strokeDirections: string[];
  formationCue: string;
}

export interface CompleteLetterTracingSpec {
  id: string; // lowercase key e.g. 'a'..'z' or 'ng'
  upper: string;
  lower: string;
  audio: string;
  upperForm: LetterCaseFormSpec;
  lowerForm: LetterCaseFormSpec;
}

function makeForm(
  glyph: string,
  caseType: 'upper' | 'lower' | 'digraph',
  strokes: TracePoint[][],
  strokeDirections: string[],
  formationCue: string
): LetterCaseFormSpec {
  return {
    glyph,
    caseType,
    strokes,
    startPoint: strokes[0][0],
    strokeCount: strokes.length,
    strokeDirections,
    formationCue,
  };
}

/**
 * Complete British English primary handwriting formation data for all 26 letters (A-Z, a-z)
 * plus Stage 4 digraph 'ng' and key curriculum digraphs.
 */
export const COMPLETE_LETTER_TRACING_DATA: Record<string, CompleteLetterTracingSpec> = {
  a: {
    id: 'a',
    upper: 'A',
    lower: 'a',
    audio: 'a',
    upperForm: makeForm(
      'A',
      'upper',
      [
        [{ x: 50, y: 18 }, { x: 38, y: 50 }, { x: 26, y: 82 }],
        [{ x: 50, y: 18 }, { x: 62, y: 50 }, { x: 74, y: 82 }],
        [{ x: 34, y: 58 }, { x: 50, y: 58 }, { x: 66, y: 58 }],
      ],
      ['Down left', 'Down right', 'Across'],
      'Slant down left, slant down right, across the middle'
    ),
    lowerForm: makeForm(
      'a',
      'lower',
      [
        [
          { x: 65, y: 42 },
          { x: 50, y: 34 },
          { x: 34, y: 42 },
          { x: 30, y: 60 },
          { x: 36, y: 76 },
          { x: 52, y: 80 },
          { x: 66, y: 68 },
        ],
        [{ x: 66, y: 36 }, { x: 66, y: 58 }, { x: 66, y: 82 }],
      ],
      ['Curve around left', 'Straight down'],
      'Around like a c, up, and straight down'
    ),
  },
  b: {
    id: 'b',
    upper: 'B',
    lower: 'b',
    audio: 'b',
    upperForm: makeForm(
      'B',
      'upper',
      [
        [{ x: 32, y: 18 }, { x: 32, y: 50 }, { x: 32, y: 82 }],
        [
          { x: 32, y: 18 },
          { x: 56, y: 19 },
          { x: 67, y: 30 },
          { x: 64, y: 44 },
          { x: 50, y: 49 },
          { x: 32, y: 49 },
        ],
        [
          { x: 32, y: 49 },
          { x: 58, y: 51 },
          { x: 70, y: 64 },
          { x: 66, y: 78 },
          { x: 50, y: 82 },
          { x: 32, y: 82 },
        ],
      ],
      ['Down', 'Top bump', 'Bottom bump'],
      'Straight down, bump to the middle, bump to the bottom'
    ),
    lowerForm: makeForm(
      'b',
      'lower',
      [
        [{ x: 34, y: 18 }, { x: 34, y: 50 }, { x: 34, y: 82 }],
        [
          { x: 34, y: 48 },
          { x: 48, y: 36 },
          { x: 64, y: 44 },
          { x: 66, y: 62 },
          { x: 54, y: 76 },
          { x: 34, y: 72 },
        ],
      ],
      ['Down', 'Around right'],
      'Down the bat, up and around the ball'
    ),
  },
  c: {
    id: 'c',
    upper: 'C',
    lower: 'c',
    audio: 'c',
    upperForm: makeForm(
      'C',
      'upper',
      [
        [
          { x: 72, y: 30 },
          { x: 63, y: 22.5 },
          { x: 52, y: 20 },
          { x: 35, y: 28 },
          { x: 26, y: 50 },
          { x: 35, y: 72 },
          { x: 52, y: 80 },
          { x: 63, y: 77.5 },
          { x: 72, y: 70 },
        ],
      ],
      ['Curve around left'],
      'Curl around from the top'
    ),
    lowerForm: makeForm(
      'c',
      'lower',
      [
        [
          { x: 64.5, y: 55.5 },
          { x: 58.5, y: 51 },
          { x: 50.5, y: 50 },
          { x: 39.5, y: 54 },
          { x: 34, y: 65 },
          { x: 39.5, y: 76 },
          { x: 50.5, y: 80 },
          { x: 58.5, y: 79 },
          { x: 64.5, y: 74.5 },
        ],
      ],
      ['Curl around left'],
      'Curl around the caterpillar'
    ),
  },
  d: {
    id: 'd',
    upper: 'D',
    lower: 'd',
    audio: 'd',
    upperForm: makeForm(
      'D',
      'upper',
      [
        [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
        [
          { x: 30, y: 18 },
          { x: 56, y: 20 },
          { x: 72, y: 36 },
          { x: 72, y: 64 },
          { x: 56, y: 80 },
          { x: 30, y: 82 },
        ],
      ],
      ['Down', 'Big curve'],
      'Straight down, then big curve around'
    ),
    lowerForm: makeForm(
      'd',
      'lower',
      [
        [
          { x: 66, y: 38 },
          { x: 52, y: 32 },
          { x: 34, y: 42 },
          { x: 32, y: 60 },
          { x: 44, y: 76 },
          { x: 64, y: 72 },
        ],
        [{ x: 66, y: 18 }, { x: 66, y: 50 }, { x: 66, y: 80 }],
      ],
      ['Around left', 'Tall down'],
      'Around the dinosaur bottom, up tall, and down'
    ),
  },
  e: {
    id: 'e',
    upper: 'E',
    lower: 'e',
    audio: 'e',
    upperForm: makeForm(
      'E',
      'upper',
      [
        [{ x: 31, y: 20 }, { x: 31, y: 50 }, { x: 31, y: 80 }],
        [{ x: 31, y: 20 }, { x: 50, y: 20 }, { x: 69, y: 20 }],
        [{ x: 31, y: 50 }, { x: 47, y: 50 }, { x: 63, y: 50 }],
        [{ x: 31, y: 80 }, { x: 50, y: 80 }, { x: 69, y: 80 }],
      ],
      ['Down', 'Top across', 'Middle across', 'Bottom across'],
      'Straight down, then top, middle, and bottom lines'
    ),
    lowerForm: makeForm(
      'e',
      'lower',
      [
        [
          { x: 34, y: 64 },
          { x: 47, y: 64 },
          { x: 60, y: 64 },
          { x: 66.5, y: 63.5 },
          { x: 65.5, y: 56 },
          { x: 59, y: 51 },
          { x: 50, y: 50 },
          { x: 39, y: 54 },
          { x: 33.5, y: 64.5 },
          { x: 38, y: 75.5 },
          { x: 49.5, y: 80 },
          { x: 59, y: 78.5 },
          { x: 65, y: 75 },
        ],
      ],
      ['Across and curl around'],
      'Across, up over the top, and curl around'
    ),
  },
  f: {
    id: 'f',
    upper: 'F',
    lower: 'f',
    audio: 'f',
    upperForm: makeForm(
      'F',
      'upper',
      [
        [{ x: 32, y: 18 }, { x: 32, y: 50 }, { x: 32, y: 82 }],
        [{ x: 32, y: 18 }, { x: 50, y: 18 }, { x: 68, y: 18 }],
        [{ x: 32, y: 50 }, { x: 46, y: 50 }, { x: 60, y: 50 }],
      ],
      ['Down', 'Top across', 'Middle across'],
      'Straight down, top across, middle across'
    ),
    lowerForm: makeForm(
      'f',
      'lower',
      [
        [
          { x: 66, y: 24 },
          { x: 54, y: 18 },
          { x: 46, y: 28 },
          { x: 46, y: 56 },
          { x: 46, y: 84 },
        ],
        [{ x: 32, y: 46 }, { x: 48, y: 46 }, { x: 62, y: 46 }],
      ],
      ['Hook down', 'Crossbar'],
      'Curve over the top and down, then across'
    ),
  },
  g: {
    id: 'g',
    upper: 'G',
    lower: 'g',
    audio: 'g',
    upperForm: makeForm(
      'G',
      'upper',
      [
        [
          { x: 70, y: 28 },
          { x: 54, y: 18 },
          { x: 32, y: 28 },
          { x: 26, y: 50 },
          { x: 32, y: 74 },
          { x: 54, y: 82 },
          { x: 72, y: 70 },
          { x: 72, y: 52 },
        ],
        [{ x: 72, y: 52 }, { x: 60, y: 52 }, { x: 50, y: 52 }],
      ],
      ['Curve around', 'Inward bar'],
      'Curve around like C, up to the middle, and in'
    ),
    lowerForm: makeForm(
      'g',
      'lower',
      [
        [
          { x: 66, y: 38 },
          { x: 52, y: 30 },
          { x: 36, y: 38 },
          { x: 32, y: 54 },
          { x: 44, y: 66 },
          { x: 64, y: 58 },
        ],
        [
          { x: 66, y: 32 },
          { x: 66, y: 62 },
          { x: 64, y: 78 },
          { x: 52, y: 86 },
          { x: 36, y: 80 },
        ],
      ],
      ['Around left', 'Down and hook'],
      'Around the face, down the hair, and give it a curl'
    ),
  },
  h: {
    id: 'h',
    upper: 'H',
    lower: 'h',
    audio: 'h',
    upperForm: makeForm(
      'H',
      'upper',
      [
        [{ x: 28, y: 18 }, { x: 28, y: 50 }, { x: 28, y: 82 }],
        [{ x: 72, y: 18 }, { x: 72, y: 50 }, { x: 72, y: 82 }],
        [{ x: 28, y: 50 }, { x: 50, y: 50 }, { x: 72, y: 50 }],
      ],
      ['Left down', 'Right down', 'Crossbar'],
      'Down the left, down the right, across the middle'
    ),
    lowerForm: makeForm(
      'h',
      'lower',
      [
        [{ x: 34, y: 18 }, { x: 34, y: 50 }, { x: 34, y: 82 }],
        [
          { x: 34, y: 50 },
          { x: 48, y: 38 },
          { x: 62, y: 42 },
          { x: 66, y: 58 },
          { x: 66, y: 82 },
        ],
      ],
      ['Tall down', 'Hop over'],
      'Down tall, then hop over the hill'
    ),
  },
  i: {
    id: 'i',
    upper: 'I',
    lower: 'i',
    audio: 'i',
    upperForm: makeForm(
      'I',
      'upper',
      [
        [{ x: 50, y: 18 }, { x: 50, y: 50 }, { x: 50, y: 82 }],
        [{ x: 32, y: 18 }, { x: 50, y: 18 }, { x: 68, y: 18 }],
        [{ x: 32, y: 82 }, { x: 50, y: 82 }, { x: 68, y: 82 }],
      ],
      ['Down', 'Top bar', 'Bottom bar'],
      'Straight down, top across, bottom across'
    ),
    lowerForm: makeForm(
      'i',
      'lower',
      [
        [{ x: 50, y: 38 }, { x: 50, y: 60 }, { x: 50, y: 82 }],
        [{ x: 50, y: 22 }, { x: 50, y: 25 }],
      ],
      ['Down', 'Dot on top'],
      'Straight down, then dot on top'
    ),
  },
  j: {
    id: 'j',
    upper: 'J',
    lower: 'j',
    audio: 'j',
    upperForm: makeForm(
      'J',
      'upper',
      [
        [
          { x: 62, y: 18 },
          { x: 62, y: 52 },
          { x: 60, y: 70 },
          { x: 48, y: 82 },
          { x: 34, y: 78 },
          { x: 26, y: 66 },
        ],
        [{ x: 40, y: 18 }, { x: 58, y: 18 }, { x: 76, y: 18 }],
      ],
      ['Down and hook', 'Top bar'],
      'Down and hook left, then top bar across'
    ),
    lowerForm: makeForm(
      'j',
      'lower',
      [
        [
          { x: 58, y: 36 },
          { x: 58, y: 66 },
          { x: 54, y: 82 },
          { x: 42, y: 88 },
          { x: 28, y: 80 },
        ],
        [{ x: 58, y: 20 }, { x: 58, y: 23 }],
      ],
      ['Down and hook', 'Dot on top'],
      'Down, hook left, and dot on top'
    ),
  },
  k: {
    id: 'k',
    upper: 'K',
    lower: 'k',
    audio: 'k',
    upperForm: makeForm(
      'K',
      'upper',
      [
        [{ x: 30, y: 20 }, { x: 30, y: 50 }, { x: 30, y: 80 }],
        [{ x: 70, y: 20 }, { x: 51, y: 35 }, { x: 32, y: 50 }],
        [{ x: 36, y: 47 }, { x: 54, y: 63.5 }, { x: 72, y: 80 }],
      ],
      ['Down', 'Slant in', 'Slant out'],
      'Straight down, kick in, kick out'
    ),
    lowerForm: makeForm(
      'k',
      'lower',
      [
        [{ x: 34, y: 20 }, { x: 34, y: 50 }, { x: 34, y: 80 }],
        [{ x: 66, y: 50 }, { x: 51, y: 57.5 }, { x: 36, y: 65 }],
        [{ x: 36, y: 65 }, { x: 51, y: 72.5 }, { x: 66, y: 80 }],
      ],
      ['Tall down', 'Kick in', 'Kick out'],
      'Down tall, kick in, kick out'
    ),
  },
  l: {
    id: 'l',
    upper: 'L',
    lower: 'l',
    audio: 'l',
    upperForm: makeForm(
      'L',
      'upper',
      [
        [{ x: 32, y: 18 }, { x: 32, y: 50 }, { x: 32, y: 82 }],
        [{ x: 32, y: 82 }, { x: 52, y: 82 }, { x: 70, y: 82 }],
      ],
      ['Down', 'Across bottom'],
      'Straight down, then across the bottom'
    ),
    lowerForm: makeForm(
      'l',
      'lower',
      [[{ x: 50, y: 18 }, { x: 50, y: 50 }, { x: 50, y: 82 }]],
      ['Straight down'],
      'Straight down the long leg'
    ),
  },
  m: {
    id: 'm',
    upper: 'M',
    lower: 'm',
    audio: 'm',
    upperForm: makeForm(
      'M',
      'upper',
      [
        [{ x: 22, y: 20 }, { x: 22, y: 50 }, { x: 22, y: 80 }],
        [{ x: 22, y: 20 }, { x: 36, y: 48 }, { x: 50, y: 76 }],
        [{ x: 50, y: 76 }, { x: 64, y: 48 }, { x: 78, y: 20 }],
        [{ x: 78, y: 20 }, { x: 78, y: 50 }, { x: 78, y: 80 }],
      ],
      ['Left down', 'Slant down', 'Slant up', 'Right down'],
      'Down left, slant down, slant up, down right'
    ),
    lowerForm: makeForm(
      'm',
      'lower',
      [
        [{ x: 21, y: 50 }, { x: 21, y: 65 }, { x: 21, y: 80 }],
        [
          { x: 21, y: 64 },
          { x: 22, y: 57 },
          { x: 26, y: 52 },
          { x: 31, y: 50 },
          { x: 35.5, y: 50 },
          { x: 40, y: 50 },
          { x: 45, y: 52 },
          { x: 49, y: 57 },
          { x: 50, y: 64 },
          { x: 50, y: 72 },
          { x: 50, y: 80 },
        ],
        [
          { x: 50, y: 64 },
          { x: 51, y: 57 },
          { x: 55, y: 52 },
          { x: 60, y: 50 },
          { x: 64.5, y: 50 },
          { x: 69, y: 50 },
          { x: 74, y: 52 },
          { x: 78, y: 57 },
          { x: 79, y: 64 },
          { x: 79, y: 72 },
          { x: 79, y: 80 },
        ],
      ],
      ['Down', 'First arch', 'Second arch'],
      'Down, over the first mountain, over the second mountain'
    ),
  },
  n: {
    id: 'n',
    upper: 'N',
    lower: 'n',
    audio: 'n',
    upperForm: makeForm(
      'N',
      'upper',
      [
        [{ x: 28, y: 18 }, { x: 28, y: 50 }, { x: 28, y: 82 }],
        [{ x: 28, y: 18 }, { x: 50, y: 50 }, { x: 72, y: 82 }],
        [{ x: 72, y: 18 }, { x: 72, y: 50 }, { x: 72, y: 82 }],
      ],
      ['Left down', 'Diagonal down', 'Right down'],
      'Down left, slant across, down right'
    ),
    lowerForm: makeForm(
      'n',
      'lower',
      [
        [{ x: 34, y: 36 }, { x: 34, y: 58 }, { x: 34, y: 82 }],
        [
          { x: 34, y: 46 },
          { x: 48, y: 34 },
          { x: 64, y: 42 },
          { x: 66, y: 62 },
          { x: 66, y: 82 },
        ],
      ],
      ['Down', 'Arch over'],
      'Down Nobby, up and over his net'
    ),
  },
  o: {
    id: 'o',
    upper: 'O',
    lower: 'o',
    audio: 'o',
    upperForm: makeForm(
      'O',
      'upper',
      [
        [
          { x: 50, y: 18 },
          { x: 30, y: 28 },
          { x: 24, y: 50 },
          { x: 30, y: 72 },
          { x: 50, y: 82 },
          { x: 70, y: 72 },
          { x: 76, y: 50 },
          { x: 70, y: 28 },
          { x: 50, y: 18 },
        ],
      ],
      ['Around counter-clockwise'],
      'All the way around from the top'
    ),
    lowerForm: makeForm(
      'o',
      'lower',
      [
        [
          { x: 50, y: 30 },
          { x: 34, y: 38 },
          { x: 30, y: 54 },
          { x: 38, y: 70 },
          { x: 52, y: 74 },
          { x: 66, y: 66 },
          { x: 70, y: 48 },
          { x: 60, y: 34 },
          { x: 50, y: 30 },
        ],
      ],
      ['Around the orange'],
      'All the way around the orange'
    ),
  },
  p: {
    id: 'p',
    upper: 'P',
    lower: 'p',
    audio: 'p',
    upperForm: makeForm(
      'P',
      'upper',
      [
        [{ x: 34, y: 18 }, { x: 34, y: 50 }, { x: 34, y: 82 }],
        [
          { x: 34, y: 18 },
          { x: 58, y: 20 },
          { x: 70, y: 32 },
          { x: 68, y: 46 },
          { x: 54, y: 52 },
          { x: 34, y: 52 },
        ],
      ],
      ['Down', 'Top loop'],
      'Straight down, then loop around the top'
    ),
    lowerForm: makeForm(
      'p',
      'lower',
      [
        [{ x: 36, y: 34 }, { x: 36, y: 60 }, { x: 36, y: 88 }],
        [
          { x: 36, y: 42 },
          { x: 52, y: 34 },
          { x: 68, y: 42 },
          { x: 68, y: 60 },
          { x: 54, y: 68 },
          { x: 36, y: 62 },
        ],
      ],
      ['Down', 'Around right'],
      'Down the pirate plait, up and around his face'
    ),
  },
  q: {
    id: 'q',
    upper: 'Q',
    lower: 'q',
    audio: 'qu',
    upperForm: makeForm(
      'Q',
      'upper',
      [
        [
          { x: 50, y: 18 },
          { x: 30, y: 28 },
          { x: 24, y: 50 },
          { x: 30, y: 72 },
          { x: 50, y: 82 },
          { x: 70, y: 72 },
          { x: 76, y: 50 },
          { x: 70, y: 28 },
          { x: 50, y: 18 },
        ],
        [{ x: 54, y: 64 }, { x: 66, y: 74 }, { x: 76, y: 84 }],
      ],
      ['Around counter-clockwise', 'Tail out'],
      'Around like O, then add a little tail'
    ),
    lowerForm: makeForm(
      'q',
      'lower',
      [
        [
          { x: 66, y: 38 },
          { x: 52, y: 32 },
          { x: 34, y: 42 },
          { x: 32, y: 58 },
          { x: 44, y: 72 },
          { x: 64, y: 66 },
        ],
        [
          { x: 66, y: 34 },
          { x: 66, y: 62 },
          { x: 66, y: 86 },
          { x: 76, y: 78 },
        ],
      ],
      ['Around left', 'Down and flick'],
      'Around the queen’s head, up, straight down, and flick'
    ),
  },
  r: {
    id: 'r',
    upper: 'R',
    lower: 'r',
    audio: 'r',
    upperForm: makeForm(
      'R',
      'upper',
      [
        [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
        [
          { x: 30, y: 18 },
          { x: 56, y: 20 },
          { x: 68, y: 32 },
          { x: 64, y: 46 },
          { x: 50, y: 50 },
          { x: 30, y: 50 },
        ],
        [{ x: 44, y: 50 }, { x: 58, y: 66 }, { x: 70, y: 82 }],
      ],
      ['Down', 'Top loop', 'Kick out'],
      'Straight down, loop around, then kick out'
    ),
    lowerForm: makeForm(
      'r',
      'lower',
      [
        [{ x: 38, y: 34 }, { x: 38, y: 58 }, { x: 38, y: 80 }],
        [{ x: 38, y: 46 }, { x: 50, y: 34 }, { x: 66, y: 36 }],
      ],
      ['Down', 'Curl over'],
      'Down the robot, up and over his arm'
    ),
  },
  s: {
    id: 's',
    upper: 'S',
    lower: 's',
    audio: 's',
    upperForm: makeForm(
      'S',
      'upper',
      [
        [
          { x: 68, y: 26 },
          { x: 56, y: 18 },
          { x: 40, y: 19 },
          { x: 31, y: 29 },
          { x: 35, y: 41 },
          { x: 50, y: 49 },
          { x: 65, y: 57 },
          { x: 69, y: 70 },
          { x: 59, y: 81 },
          { x: 42, y: 82 },
          { x: 30, y: 73 },
        ],
      ],
      ['Slither left then right'],
      'Curve left, slither across, curve back'
    ),
    lowerForm: makeForm(
      's',
      'lower',
      [
        [
          { x: 65, y: 39 },
          { x: 54, y: 32 },
          { x: 40, y: 33 },
          { x: 34, y: 42 },
          { x: 39, y: 51 },
          { x: 51, y: 57 },
          { x: 63, y: 64 },
          { x: 65, y: 74 },
          { x: 55, y: 82 },
          { x: 41, y: 81 },
          { x: 33, y: 74 },
        ],
      ],
      ['Slither down'],
      'Slither down the snake'
    ),
  },
  t: {
    id: 't',
    upper: 'T',
    lower: 't',
    audio: 't',
    upperForm: makeForm(
      'T',
      'upper',
      [
        [{ x: 24, y: 20 }, { x: 50, y: 20 }, { x: 76, y: 20 }],
        [{ x: 50, y: 20 }, { x: 50, y: 52 }, { x: 50, y: 82 }],
      ],
      ['Top across', 'Straight down'],
      'Across the top, then straight down'
    ),
    lowerForm: makeForm(
      't',
      'lower',
      [
        [
          { x: 48, y: 18 },
          { x: 48, y: 52 },
          { x: 48, y: 76 },
          { x: 56, y: 82 },
          { x: 66, y: 78 },
        ],
        [{ x: 32, y: 40 }, { x: 48, y: 40 }, { x: 66, y: 40 }],
      ],
      ['Down and curl', 'Across'],
      'Down the tower, curl at the bottom, and across'
    ),
  },
  u: {
    id: 'u',
    upper: 'U',
    lower: 'u',
    audio: 'u',
    upperForm: makeForm(
      'U',
      'upper',
      [
        [
          { x: 28, y: 18 },
          { x: 28, y: 58 },
          { x: 38, y: 78 },
          { x: 50, y: 82 },
          { x: 62, y: 78 },
          { x: 72, y: 58 },
          { x: 72, y: 18 },
        ],
      ],
      ['Down, curve, and up'],
      'Down, curve around the bottom, and up'
    ),
    lowerForm: makeForm(
      'u',
      'lower',
      [
        [
          { x: 34, y: 32 },
          { x: 34, y: 60 },
          { x: 44, y: 74 },
          { x: 58, y: 72 },
          { x: 66, y: 56 },
        ],
        [{ x: 66, y: 32 }, { x: 66, y: 56 }, { x: 66, y: 76 }],
      ],
      ['Down and under', 'Down'],
      'Down and under the umbrella, up, and down'
    ),
  },
  v: {
    id: 'v',
    upper: 'V',
    lower: 'v',
    audio: 'v',
    upperForm: makeForm(
      'V',
      'upper',
      [
        [{ x: 24, y: 18 }, { x: 37, y: 50 }, { x: 50, y: 82 }],
        [{ x: 50, y: 82 }, { x: 63, y: 50 }, { x: 76, y: 18 }],
      ],
      ['Slant down', 'Slant up'],
      'Slant down to a point, then slant up'
    ),
    lowerForm: makeForm(
      'v',
      'lower',
      [
        [{ x: 28, y: 32 }, { x: 39, y: 54 }, { x: 50, y: 76 }],
        [{ x: 50, y: 76 }, { x: 61, y: 54 }, { x: 72, y: 32 }],
      ],
      ['Down a wing', 'Up a wing'],
      'Down a wing, up a wing'
    ),
  },
  w: {
    id: 'w',
    upper: 'W',
    lower: 'w',
    audio: 'w',
    upperForm: makeForm(
      'W',
      'upper',
      [
        [{ x: 16, y: 18 }, { x: 23, y: 50 }, { x: 30, y: 82 }],
        [{ x: 30, y: 82 }, { x: 40, y: 58 }, { x: 50, y: 36 }],
        [{ x: 50, y: 36 }, { x: 60, y: 58 }, { x: 70, y: 82 }],
        [{ x: 70, y: 82 }, { x: 77, y: 50 }, { x: 84, y: 18 }],
      ],
      ['Down', 'Up', 'Down', 'Up'],
      'Down, up, down, up'
    ),
    lowerForm: makeForm(
      'w',
      'lower',
      [
        [{ x: 20, y: 32 }, { x: 27, y: 53 }, { x: 34, y: 74 }],
        [{ x: 34, y: 74 }, { x: 42, y: 57 }, { x: 50, y: 40 }],
        [{ x: 50, y: 40 }, { x: 58, y: 57 }, { x: 66, y: 74 }],
        [{ x: 66, y: 74 }, { x: 73, y: 53 }, { x: 80, y: 32 }],
      ],
      ['Down', 'Up', 'Down', 'Up'],
      'Down, up, down, up the worm'
    ),
  },
  x: {
    id: 'x',
    upper: 'X',
    lower: 'x',
    audio: 'x',
    upperForm: makeForm(
      'X',
      'upper',
      [
        [{ x: 24, y: 18 }, { x: 50, y: 50 }, { x: 76, y: 82 }],
        [{ x: 76, y: 18 }, { x: 50, y: 50 }, { x: 24, y: 82 }],
      ],
      ['Cross down-right', 'Cross down-left'],
      'Slant down right, then slant down left'
    ),
    lowerForm: makeForm(
      'x',
      'lower',
      [
        [{ x: 28, y: 32 }, { x: 50, y: 53 }, { x: 72, y: 74 }],
        [{ x: 72, y: 32 }, { x: 50, y: 53 }, { x: 28, y: 74 }],
      ],
      ['Slant down-right', 'Slant down-left'],
      'Down the arm and leg, repeat the other side'
    ),
  },
  y: {
    id: 'y',
    upper: 'Y',
    lower: 'y',
    audio: 'y',
    upperForm: makeForm(
      'Y',
      'upper',
      [
        [{ x: 24, y: 18 }, { x: 37, y: 35 }, { x: 50, y: 52 }],
        [{ x: 76, y: 18 }, { x: 63, y: 35 }, { x: 50, y: 52 }],
        [{ x: 50, y: 52 }, { x: 50, y: 67 }, { x: 50, y: 82 }],
      ],
      ['Left slant', 'Right slant', 'Straight down'],
      'Slant left to middle, slant right to middle, straight down'
    ),
    lowerForm: makeForm(
      'y',
      'lower',
      [
        [{ x: 30, y: 32 }, { x: 40, y: 46 }, { x: 50, y: 60 }],
        [{ x: 70, y: 32 }, { x: 55, y: 55 }, { x: 40, y: 84 }],
      ],
      ['Slant down', 'Long slant down'],
      'Slant down to the middle, then long slant down'
    ),
  },
  z: {
    id: 'z',
    upper: 'Z',
    lower: 'z',
    audio: 'z',
    upperForm: makeForm(
      'Z',
      'upper',
      [
        [{ x: 24, y: 20 }, { x: 50, y: 20 }, { x: 76, y: 20 }],
        [{ x: 76, y: 20 }, { x: 50, y: 50 }, { x: 24, y: 80 }],
        [{ x: 24, y: 80 }, { x: 50, y: 80 }, { x: 76, y: 80 }],
      ],
      ['Across top', 'Zigzag down', 'Across bottom'],
      'Zig, zag, zig across'
    ),
    lowerForm: makeForm(
      'z',
      'lower',
      [
        [{ x: 28, y: 32 }, { x: 50, y: 32 }, { x: 72, y: 32 }],
        [{ x: 72, y: 32 }, { x: 50, y: 53 }, { x: 28, y: 74 }],
        [{ x: 28, y: 74 }, { x: 50, y: 74 }, { x: 72, y: 74 }],
      ],
      ['Across top', 'Zigzag down', 'Across bottom'],
      'Zig, zag, zig'
    ),
  },
  ng: {
    id: 'ng',
    upper: 'NG',
    lower: 'ng',
    audio: 'ng',
    upperForm: makeForm(
      'NG',
      'digraph',
      [
        [{ x: 18, y: 22 }, { x: 18, y: 50 }, { x: 18, y: 78 }],
        [{ x: 18, y: 22 }, { x: 31, y: 50 }, { x: 44, y: 78 }],
        [{ x: 44, y: 22 }, { x: 44, y: 50 }, { x: 44, y: 78 }],
        [
          { x: 82, y: 32 },
          { x: 70, y: 22 },
          { x: 56, y: 32 },
          { x: 53, y: 50 },
          { x: 58, y: 70 },
          { x: 72, y: 78 },
          { x: 84, y: 68 },
          { x: 84, y: 52 },
        ],
        [{ x: 84, y: 52 }, { x: 76, y: 52 }, { x: 68, y: 52 }],
      ],
      ['N left down', 'N diagonal', 'N right down', 'G curve', 'G bar'],
      'Trace N then G'
    ),
    lowerForm: makeForm(
      'ng',
      'digraph',
      [
        [{ x: 18, y: 34 }, { x: 18, y: 53 }, { x: 18, y: 72 }],
        [
          { x: 18, y: 46 },
          { x: 27, y: 34 },
          { x: 37, y: 38 },
          { x: 40, y: 54 },
          { x: 40, y: 72 },
        ],
        [
          { x: 80, y: 40 },
          { x: 69, y: 34 },
          { x: 57, y: 42 },
          { x: 57, y: 58 },
          { x: 69, y: 66 },
          { x: 80, y: 58 },
        ],
        [
          { x: 80, y: 36 },
          { x: 80, y: 64 },
          { x: 77, y: 78 },
          { x: 66, y: 85 },
          { x: 54, y: 79 },
        ],
      ],
      ['n down', 'n arch', 'g around', 'g hook'],
      'Trace n then g'
    ),
  },
};

export const ALPHABET_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export function getLetterTracingSpec(input: string): CompleteLetterTracingSpec | null {
  const clean = input.trim();
  if (!clean) return null;
  const lower = clean.toLowerCase();
  if (COMPLETE_LETTER_TRACING_DATA[lower]) {
    return COMPLETE_LETTER_TRACING_DATA[lower];
  }
  if (lower.length === 1 && COMPLETE_LETTER_TRACING_DATA[lower]) {
    return COMPLETE_LETTER_TRACING_DATA[lower];
  }
  return null;
}
