import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';
import type { Stage13WordGroupId } from '../../store/AppContext';

export interface Stage13WordGroupDefinition {
  id: Stage13WordGroupId;
  soundLabel: string;
  title: string;
  subtitle: string;
  words: Stage2WordEntry[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE13_SPECIAL_WORD_NOTES: Record<string, string> = {
  GIANT: 'Here, G makes the soft /j/ sound (unlike hard /g/ in GAME).',
  AGE: 'GE at the end makes the /j/ sound.',
  BRIDGE: 'DGE makes one /j/ sound.',
  CITY: 'Here, C makes the /s/ sound (unlike /k/ in CAT).',
  FACE: 'CE at the end makes the /s/ sound.',
  PHONE: 'PH works together as one grapheme to make /f/.',
  KNEE: 'K is silent in KNEE! KN represents the /n/ sound.',
  GNAT: 'G is silent in GNAT! GN represents the /n/ sound.',
  WRAP: 'W is silent in WRAP! WR represents the /r/ sound.',
  LAMB: 'B is silent in LAMB! MB represents the /m/ sound.',
  SCHOOL: 'CH makes /k/ in SCHOOL (unlike /ch/ in CHIP).',
  CHEQUE: 'QUE makes the /k/ sound at the end of CHEQUE.',
  CATCH: 'TCH makes the /ch/ sound.',
  PICTURE: 'Listen to the /ch/ sound inside the complete word PICTURE.',
  STATION: 'TI makes the /sh/ sound in STATION.',
  SPECIAL: 'CI makes the /sh/ sound in SPECIAL.',
  MISSION: 'SSION makes the /shən/ ending in MISSION.',
  VISION: 'SI makes the soft /zh/ sound in VISION.',
  TREASURE: 'S makes the soft /zh/ sound in TREASURE.',
  DOGS: 'Final S makes the /z/ sound in DOGS.',
  CHEESE: 'SE makes the /z/ sound at the end of CHEESE.',
  SNEEZE: 'ZE makes the /z/ sound at the end of SNEEZE.',
  TABLE: 'LE makes the final /l/ sound in TABLE.',
  ANIMAL: 'AL makes the final /l/ sound in ANIMAL.',
};

function w(
  groupId: Stage13WordGroupId,
  word: string,
  graphemes: string[],
  narration: string
): Stage2WordEntry {
  const slug = word.toLowerCase();
  return {
    entryId: `s13-g${groupId}-${slug}`,
    word: word.toUpperCase(),
    display: word.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes,
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${slug}.mp3`,
    narration,
  };
}

function lt(
  id: string,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id,
    targetWord: targetWord.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

function ms(
  id: string,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string, string]
): MissingLetterQuestion {
  return {
    id,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

export const STAGE13_WORD_GROUPS: Stage13WordGroupDefinition[] = [
  {
    id: 1,
    soundLabel: '/j/',
    title: 'Meet the /j/ Spellings',
    subtitle: 'J · G · GE · DGE',
    words: [
      w(1, 'JAM', ['j', 'a', 'm'], 'This is JAM. The letter J makes the /j/ sound.'),
      w(1, 'GIANT', ['g', 'i', 'a', 'n', 't'], 'This is GIANT. Here, G makes the /j/ sound.'),
      w(1, 'AGE', ['a', 'ge'], 'This is AGE. GE makes the /j/ sound.'),
      w(1, 'BRIDGE', ['b', 'r', 'i', 'dge'], 'This is BRIDGE. DGE makes the /j/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g1-lt1', 'JAM', ['JAM', 'GIANT', 'AGE', 'BRIDGE']),
      lt('s13-g1-lt2', 'GIANT', ['GIANT', 'AGE', 'BRIDGE', 'JAM']),
      lt('s13-g1-lt3', 'AGE', ['AGE', 'BRIDGE', 'JAM', 'GIANT']),
      lt('s13-g1-lt4', 'BRIDGE', ['BRIDGE', 'JAM', 'GIANT', 'AGE']),
      lt('s13-g1-lt5', 'GIANT', ['GIANT', 'JAM', 'BRIDGE', 'AGE']),
    ],
    missingLetter: [
      ms('s13-g1-ml1', 'JAM', '_ A M', 'J', ['J', 'G', 'PH', 'WR']),
      ms('s13-g1-ml2', 'GIANT', '_ I A N T', 'G', ['G', 'J', 'PH', 'WR']),
      ms('s13-g1-ml3', 'AGE', 'A _', 'GE', ['GE', 'KN', 'PH', 'WR']),
      ms('s13-g1-ml4', 'BRIDGE', 'B R I _', 'DGE', ['DGE', 'KN', 'PH', 'MB']),
      ms('s13-g1-ml5', 'JAM', 'J _ M', 'A', ['A', 'O', 'U', 'E']),
    ],
  },
  {
    id: 2,
    soundLabel: '/s/',
    title: 'Meet the /s/ Spellings',
    subtitle: 'S · C · CE · SS',
    words: [
      w(2, 'SUN', ['s', 'u', 'n'], 'This is SUN. S makes the /s/ sound.'),
      w(2, 'CITY', ['c', 'i', 't', 'y'], 'This is CITY. Here, C makes the /s/ sound.'),
      w(2, 'FACE', ['f', 'a', 'ce'], 'This is FACE. CE at the end makes /s/.'),
      w(2, 'MISS', ['m', 'i', 'ss'], 'This is MISS. SS makes the /s/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g2-lt1', 'SUN', ['SUN', 'CITY', 'FACE', 'MISS']),
      lt('s13-g2-lt2', 'CITY', ['CITY', 'FACE', 'MISS', 'SUN']),
      lt('s13-g2-lt3', 'FACE', ['FACE', 'MISS', 'SUN', 'CITY']),
      lt('s13-g2-lt4', 'MISS', ['MISS', 'SUN', 'CITY', 'FACE']),
      lt('s13-g2-lt5', 'CITY', ['CITY', 'SUN', 'MISS', 'FACE']),
    ],
    missingLetter: [
      ms('s13-g2-ml1', 'SUN', '_ U N', 'S', ['S', 'C', 'KN', 'PH']),
      ms('s13-g2-ml2', 'CITY', '_ I T Y', 'C', ['C', 'S', 'KN', 'WR']),
      ms('s13-g2-ml3', 'FACE', 'F A _', 'CE', ['CE', 'SS', 'KN', 'MB']),
      ms('s13-g2-ml4', 'MISS', 'M I _', 'SS', ['SS', 'CE', 'KN', 'MB']),
      ms('s13-g2-ml5', 'CITY', 'C _ T Y', 'I', ['I', 'A', 'O', 'U']),
    ],
  },
  {
    id: 3,
    soundLabel: '/f/',
    title: 'Meet the /f/ Spellings',
    subtitle: 'F · PH',
    words: [
      w(3, 'FAN', ['f', 'a', 'n'], 'This is FAN. F makes the /f/ sound.'),
      w(3, 'PHONE', ['ph', 'o', 'n', 'e'], 'This is PHONE. PH makes the /f/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g3-lt1', 'FAN', ['FAN', 'PHONE', 'JAM', 'SUN']),
      lt('s13-g3-lt2', 'PHONE', ['PHONE', 'FAN', 'KNEE', 'FACE']),
      lt('s13-g3-lt3', 'FAN', ['FAN', 'FACE', 'PHONE', 'MISS']),
      lt('s13-g3-lt4', 'PHONE', ['PHONE', 'CITY', 'FAN', 'BRIDGE']),
      lt('s13-g3-lt5', 'PHONE', ['PHONE', 'FAN', 'AGE', 'SUN']),
    ],
    missingLetter: [
      ms('s13-g3-ml1', 'PHONE', '_ O N E', 'PH', ['PH', 'F', 'KN', 'WR']),
      ms('s13-g3-ml2', 'FAN', '_ A N', 'F', ['F', 'PH', 'KN', 'WR']),
      ms('s13-g3-ml3', 'FAN', 'F _ N', 'A', ['A', 'E', 'O', 'J']),
      ms('s13-g3-ml4', 'PHONE', 'P H _ N E', 'O', ['O', 'A', 'I', 'U']),
      ms('s13-g3-ml5', 'PHONE', '_ H O N E', 'P', ['P', 'F', 'K', 'W']),
    ],
  },
  {
    id: 4,
    soundLabel: '/n/',
    title: 'Meet the /n/ Spellings',
    subtitle: 'N · KN · GN',
    words: [
      w(4, 'NET', ['n', 'e', 't'], 'This is NET. N makes the /n/ sound.'),
      w(4, 'KNEE', ['kn', 'ee'], 'This is KNEE. K is silent; KN makes the /n/ sound.'),
      w(4, 'GNAT', ['gn', 'a', 't'], 'This is GNAT. G is silent; GN makes the /n/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g4-lt1', 'NET', ['NET', 'KNEE', 'GNAT', 'FAN']),
      lt('s13-g4-lt2', 'KNEE', ['KNEE', 'GNAT', 'NET', 'PHONE']),
      lt('s13-g4-lt3', 'GNAT', ['GNAT', 'NET', 'KNEE', 'JAM']),
      lt('s13-g4-lt4', 'KNEE', ['KNEE', 'NET', 'GNAT', 'CITY']),
      lt('s13-g4-lt5', 'GNAT', ['GNAT', 'KNEE', 'NET', 'SUN']),
    ],
    missingLetter: [
      ms('s13-g4-ml1', 'KNEE', '_ E E', 'KN', ['KN', 'GN', 'N', 'MB']),
      ms('s13-g4-ml2', 'GNAT', '_ A T', 'GN', ['GN', 'KN', 'WR', 'MB']),
      ms('s13-g4-ml3', 'NET', '_ E T', 'N', ['N', 'KN', 'GN', 'WR']),
      ms('s13-g4-ml4', 'KNEE', 'K N _', 'EE', ['EE', 'OA', 'AI', 'UR']),
      ms('s13-g4-ml5', 'GNAT', 'G N _ T', 'A', ['A', 'E', 'O', 'U']),
    ],
  },
  {
    id: 5,
    soundLabel: '/r/',
    title: 'Meet the /r/ Spellings',
    subtitle: 'R · WR',
    words: [
      w(5, 'RED', ['r', 'e', 'd'], 'This is RED. R makes the /r/ sound.'),
      w(5, 'WRAP', ['wr', 'a', 'p'], 'This is WRAP. W is silent; WR makes the /r/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g5-lt1', 'RED', ['RED', 'WRAP', 'NET', 'KNEE']),
      lt('s13-g5-lt2', 'WRAP', ['WRAP', 'RED', 'GNAT', 'PHONE']),
      lt('s13-g5-lt3', 'WRAP', ['WRAP', 'FAN', 'RED', 'JAM']),
      lt('s13-g5-lt4', 'RED', ['RED', 'GNAT', 'WRAP', 'CITY']),
      lt('s13-g5-lt5', 'WRAP', ['WRAP', 'BRIDGE', 'RED', 'FACE']),
    ],
    missingLetter: [
      ms('s13-g5-ml1', 'WRAP', '_ A P', 'WR', ['WR', 'R', 'KN', 'GN']),
      ms('s13-g5-ml2', 'RED', '_ E D', 'R', ['R', 'WR', 'KN', 'PH']),
      ms('s13-g5-ml3', 'WRAP', 'W R _ P', 'A', ['A', 'E', 'I', 'O']),
      ms('s13-g5-ml4', 'RED', 'R _ D', 'E', ['E', 'U', 'G', 'J']),
      ms('s13-g5-ml5', 'WRAP', 'W R A _', 'P', ['P', 'K', 'J', 'Z']),
    ],
  },
  {
    id: 6,
    soundLabel: '/m/',
    title: 'Meet the /m/ Spellings',
    subtitle: 'M · MB',
    words: [
      w(6, 'MAN', ['m', 'a', 'n'], 'This is MAN. M makes the /m/ sound.'),
      w(6, 'LAMB', ['l', 'a', 'mb'], 'This is LAMB. B is silent; MB makes the /m/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g6-lt1', 'MAN', ['MAN', 'LAMB', 'WRAP', 'NET']),
      lt('s13-g6-lt2', 'LAMB', ['LAMB', 'MAN', 'KNEE', 'RED']),
      lt('s13-g6-lt3', 'LAMB', ['LAMB', 'JAM', 'MAN', 'FAN']),
      lt('s13-g6-lt4', 'MAN', ['MAN', 'GNAT', 'LAMB', 'WRAP']),
      lt('s13-g6-lt5', 'LAMB', ['LAMB', 'PHONE', 'MAN', 'SUN']),
    ],
    missingLetter: [
      ms('s13-g6-ml1', 'LAMB', 'L A _', 'MB', ['MB', 'M', 'KN', 'PH']),
      ms('s13-g6-ml2', 'MAN', '_ A N', 'M', ['M', 'MB', 'KN', 'WR']),
      ms('s13-g6-ml3', 'LAMB', 'L _ M B', 'A', ['A', 'E', 'I', 'O']),
      ms('s13-g6-ml4', 'LAMB', '_ A M B', 'L', ['L', 'F', 'P', 'Z']),
      ms('s13-g6-ml5', 'MAN', 'M A _', 'N', ['N', 'B', 'K', 'V']),
    ],
  },
  {
    id: 7,
    soundLabel: '/k/',
    title: 'Meet the /k/ Spellings',
    subtitle: 'C · K · CK · CH · QUE',
    words: [
      w(7, 'CAT', ['c', 'a', 't'], 'This is CAT. C makes the /k/ sound.'),
      w(7, 'KIT', ['k', 'i', 't'], 'This is KIT. K makes the /k/ sound.'),
      w(7, 'DUCK', ['d', 'u', 'ck'], 'This is DUCK. CK makes the /k/ sound.'),
      w(7, 'SCHOOL', ['s', 'ch', 'oo', 'l'], 'This is SCHOOL. Here, CH makes /k/.'),
      w(7, 'CHEQUE', ['ch', 'e', 'que'], 'This is CHEQUE. QUE makes the /k/ sound at the end.'),
    ],
    listenAndTap: [
      lt('s13-g7-lt1', 'CAT', ['CAT', 'KIT', 'DUCK', 'SCHOOL']),
      lt('s13-g7-lt2', 'DUCK', ['DUCK', 'SCHOOL', 'CHEQUE', 'CAT']),
      lt('s13-g7-lt3', 'SCHOOL', ['SCHOOL', 'CHEQUE', 'KIT', 'DUCK']),
      lt('s13-g7-lt4', 'CHEQUE', ['CHEQUE', 'CAT', 'DUCK', 'SCHOOL']),
      lt('s13-g7-lt5', 'KIT', ['KIT', 'CHEQUE', 'SCHOOL', 'DUCK']),
    ],
    missingLetter: [
      ms('s13-g7-ml1', 'DUCK', 'D U _', 'CK', ['CK', 'CH', 'K', 'QUE']),
      ms('s13-g7-ml2', 'SCHOOL', 'S _ OO L', 'CH', ['CH', 'CK', 'QUE', 'KN']),
      ms('s13-g7-ml3', 'CHEQUE', 'C H E _', 'QUE', ['QUE', 'CK', 'K', 'MB']),
      ms('s13-g7-ml4', 'CAT', '_ A T', 'C', ['C', 'CK', 'QUE', 'PH']),
      ms('s13-g7-ml5', 'KIT', '_ I T', 'K', ['K', 'CK', 'QUE', 'WR']),
    ],
  },
  {
    id: 8,
    soundLabel: '/ch/',
    title: 'Meet the /ch/ Spellings',
    subtitle: 'CH · TCH · TURE',
    words: [
      w(8, 'CHIP', ['ch', 'i', 'p'], 'This is CHIP. CH makes the /ch/ sound.'),
      w(8, 'CATCH', ['c', 'a', 'tch'], 'This is CATCH. TCH makes the /ch/ sound.'),
      w(8, 'PICTURE', ['p', 'i', 'c', 'ture'], 'This is PICTURE. Listen to the /ch/ sound in TURE.'),
    ],
    listenAndTap: [
      lt('s13-g8-lt1', 'CHIP', ['CHIP', 'CATCH', 'PICTURE', 'SCHOOL']),
      lt('s13-g8-lt2', 'CATCH', ['CATCH', 'PICTURE', 'CHIP', 'DUCK']),
      lt('s13-g8-lt3', 'PICTURE', ['PICTURE', 'CHIP', 'CATCH', 'CHEQUE']),
      lt('s13-g8-lt4', 'CATCH', ['CATCH', 'CHIP', 'PICTURE', 'CAT']),
      lt('s13-g8-lt5', 'PICTURE', ['PICTURE', 'CATCH', 'CHIP', 'KIT']),
    ],
    missingLetter: [
      ms('s13-g8-ml1', 'CHIP', '_ I P', 'CH', ['CH', 'TCH', 'TURE', 'PH']),
      ms('s13-g8-ml2', 'CATCH', 'C A _', 'TCH', ['TCH', 'CH', 'TURE', 'MB']),
      ms('s13-g8-ml3', 'PICTURE', 'P I C _', 'TURE', ['TURE', 'TCH', 'SSION', 'MB']),
      ms('s13-g8-ml4', 'CATCH', '_ A T C H', 'C', ['C', 'G', 'J', 'K']),
      ms('s13-g8-ml5', 'CHIP', 'C H _ P', 'I', ['I', 'E', 'U', 'A']),
    ],
  },
  {
    id: 9,
    soundLabel: '/sh/',
    title: 'Meet the /sh/ Spellings',
    subtitle: 'SH · TI · CI · SSION',
    words: [
      w(9, 'SHIP', ['sh', 'i', 'p'], 'This is SHIP. SH makes the /sh/ sound.'),
      w(9, 'STATION', ['s', 't', 'a', 'ti', 'o', 'n'], 'This is STATION. TI makes /sh/ in this word.'),
      w(9, 'SPECIAL', ['s', 'p', 'e', 'ci', 'a', 'l'], 'This is SPECIAL. CI makes /sh/ in this word.'),
      w(9, 'MISSION', ['m', 'i', 'ssion'], 'This is MISSION. SSION makes the /shən/ ending.'),
    ],
    listenAndTap: [
      lt('s13-g9-lt1', 'SHIP', ['SHIP', 'STATION', 'SPECIAL', 'MISSION']),
      lt('s13-g9-lt2', 'STATION', ['STATION', 'SPECIAL', 'MISSION', 'SHIP']),
      lt('s13-g9-lt3', 'SPECIAL', ['SPECIAL', 'MISSION', 'SHIP', 'STATION']),
      lt('s13-g9-lt4', 'MISSION', ['MISSION', 'SHIP', 'STATION', 'SPECIAL']),
      lt('s13-g9-lt5', 'STATION', ['STATION', 'MISSION', 'SPECIAL', 'SHIP']),
    ],
    missingLetter: [
      ms('s13-g9-ml1', 'SHIP', '_ I P', 'SH', ['SH', 'CI', 'TI', 'SSION']),
      ms('s13-g9-ml2', 'STATION', 'S T A _ O N', 'TI', ['TI', 'SH', 'SSION', 'TURE']),
      ms('s13-g9-ml3', 'SPECIAL', 'S P E _ A L', 'CI', ['CI', 'SH', 'SSION', 'TURE']),
      ms('s13-g9-ml4', 'MISSION', 'M I _', 'SSION', ['SSION', 'SH', 'TI', 'CI']),
      ms('s13-g9-ml5', 'SHIP', 'S H _ P', 'I', ['I', 'A', 'U', 'E']),
    ],
  },
  {
    id: 10,
    soundLabel: '/zh/',
    title: 'Meet the /zh/ Spellings',
    subtitle: 'SI · S',
    words: [
      w(10, 'VISION', ['v', 'i', 'si', 'o', 'n'], 'This is VISION. SI makes the soft /zh/ sound.'),
      w(10, 'TREASURE', ['t', 'r', 'ea', 's', 'ure'], 'This is TREASURE. S makes the soft /zh/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g10-lt1', 'VISION', ['VISION', 'TREASURE', 'MISSION', 'STATION']),
      lt('s13-g10-lt2', 'TREASURE', ['TREASURE', 'VISION', 'SPECIAL', 'PICTURE']),
      lt('s13-g10-lt3', 'VISION', ['VISION', 'SPECIAL', 'TREASURE', 'SHIP']),
      lt('s13-g10-lt4', 'TREASURE', ['TREASURE', 'MISSION', 'VISION', 'CATCH']),
      lt('s13-g10-lt5', 'VISION', ['VISION', 'TREASURE', 'CHIP', 'BRIDGE']),
    ],
    missingLetter: [
      ms('s13-g10-ml1', 'VISION', 'V I _ O N', 'SI', ['SI', 'SH', 'CH', 'KN']),
      ms('s13-g10-ml2', 'TREASURE', 'T R E A _ U R E', 'S', ['S', 'SH', 'CH', 'KN']),
      ms('s13-g10-ml3', 'VISION', '_ I S I O N', 'V', ['V', 'B', 'K', 'J']),
      ms('s13-g10-ml4', 'TREASURE', 'T R _ S U R E', 'EA', ['EA', 'OA', 'OI', 'OW']),
      ms('s13-g10-ml5', 'VISION', 'V _ S I O N', 'I', ['I', 'A', 'O', 'U']),
    ],
  },
  {
    id: 11,
    soundLabel: '/z/',
    title: 'Meet the /z/ Spellings',
    subtitle: 'Z · S · SE · ZE',
    words: [
      w(11, 'ZIP', ['z', 'i', 'p'], 'This is ZIP. Z makes the /z/ sound.'),
      w(11, 'DOGS', ['d', 'o', 'g', 's'], 'This is DOGS. S at the end makes /z/.'),
      w(11, 'CHEESE', ['ch', 'ee', 'se'], 'This is CHEESE. SE makes the /z/ sound.'),
      w(11, 'SNEEZE', ['s', 'n', 'ee', 'ze'], 'This is SNEEZE. ZE makes the /z/ sound.'),
    ],
    listenAndTap: [
      lt('s13-g11-lt1', 'ZIP', ['ZIP', 'DOGS', 'CHEESE', 'SNEEZE']),
      lt('s13-g11-lt2', 'DOGS', ['DOGS', 'CHEESE', 'SNEEZE', 'ZIP']),
      lt('s13-g11-lt3', 'CHEESE', ['CHEESE', 'SNEEZE', 'ZIP', 'DOGS']),
      lt('s13-g11-lt4', 'SNEEZE', ['SNEEZE', 'ZIP', 'DOGS', 'CHEESE']),
      lt('s13-g11-lt5', 'CHEESE', ['CHEESE', 'DOGS', 'ZIP', 'SNEEZE']),
    ],
    missingLetter: [
      ms('s13-g11-ml1', 'ZIP', '_ I P', 'Z', ['Z', 'SE', 'ZE', 'KN']),
      ms('s13-g11-ml2', 'DOGS', 'D O G _', 'S', ['S', 'Z', 'ZE', 'PH']),
      ms('s13-g11-ml3', 'CHEESE', 'C H EE _', 'SE', ['SE', 'ZE', 'Z', 'MB']),
      ms('s13-g11-ml4', 'SNEEZE', 'S N EE _', 'ZE', ['ZE', 'SE', 'S', 'MB']),
      ms('s13-g11-ml5', 'ZIP', 'Z _ P', 'I', ['I', 'E', 'O', 'U']),
    ],
  },
  {
    id: 12,
    soundLabel: '/l/',
    title: 'Meet the /l/ Spellings',
    subtitle: 'L · LE · AL',
    words: [
      w(12, 'LEG', ['l', 'e', 'g'], 'This is LEG. L makes the /l/ sound.'),
      w(12, 'TABLE', ['t', 'a', 'b', 'le'], 'This is TABLE. LE makes the /l/ sound at the end.'),
      w(12, 'ANIMAL', ['a', 'n', 'i', 'm', 'al'], 'This is ANIMAL. AL makes the /l/ sound at the end.'),
    ],
    listenAndTap: [
      lt('s13-g12-lt1', 'LEG', ['LEG', 'TABLE', 'ANIMAL', 'LAMB']),
      lt('s13-g12-lt2', 'TABLE', ['TABLE', 'ANIMAL', 'LEG', 'BRIDGE']),
      lt('s13-g12-lt3', 'ANIMAL', ['ANIMAL', 'LEG', 'TABLE', 'VISION']),
      lt('s13-g12-lt4', 'TABLE', ['TABLE', 'LEG', 'ANIMAL', 'CHEESE']),
      lt('s13-g12-lt5', 'ANIMAL', ['ANIMAL', 'TABLE', 'LEG', 'SCHOOL']),
    ],
    missingLetter: [
      ms('s13-g12-ml1', 'LEG', '_ E G', 'L', ['L', 'LE', 'AL', 'WR']),
      ms('s13-g12-ml2', 'TABLE', 'T A B _', 'LE', ['LE', 'AL', 'L', 'MB']),
      ms('s13-g12-ml3', 'ANIMAL', 'A N I M _', 'AL', ['AL', 'LE', 'L', 'MB']),
      ms('s13-g12-ml4', 'LEG', 'L _ G', 'E', ['E', 'I', 'O', 'U']),
      ms('s13-g12-ml5', 'TABLE', '_ A B L E', 'T', ['T', 'B', 'D', 'J']),
    ],
  },
];

export const STAGE13_ALL_WORDS: Stage2WordEntry[] = STAGE13_WORD_GROUPS.flatMap(
  (g) => g.words
);

export function getStage13WordGroup(
  groupId: Stage13WordGroupId
): Stage13WordGroupDefinition {
  return (
    STAGE13_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE13_WORD_GROUPS[0]
  );
}
