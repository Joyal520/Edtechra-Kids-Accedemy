import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';
import type { Stage12WordGroupId } from '../../store/AppContext';

export interface Stage12WordGroupDefinition {
  id: Stage12WordGroupId;
  soundLabel: string;
  title: string;
  subtitle: string;
  words: Stage2WordEntry[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE12_SPECIAL_WORD_NOTES: Record<string, string> = {
  CAKE: 'A and E work together as a split digraph to make the /ai/ sound. Final E is silent.',
  BREAK: 'EA makes the /ai/ sound here—different from EAT (/ee/) and BREAD (/e/).',
  HAPPY: 'Final Y makes the /ee/ sound here—different from Y in MY (/igh/).',
  FIELD: 'IE makes the /ee/ sound here—different from IE in PIE (/igh/).',
  PIE: 'IE makes the /igh/ sound here—different from IE in FIELD (/ee/).',
  MY: 'Y makes the /igh/ sound here—different from Y in HAPPY (/ee/).',
  BIKE: 'I and E work together as a split digraph to make /igh/. Final E is silent.',
  SNOW: 'OW makes the /oa/ sound here—compare with OW in COW (/ow/).',
  HOME: 'O and E work together as a split digraph to make /oa/. Final E is silent.',
  RUDE: 'U and E work together as a split digraph to make long /oo/. Final E is silent.',
  COW: 'OW makes the /ow/ sound here—compare with OW in SNOW (/oa/).',
  TURN: 'In British English, UR makes one smooth /ur/ sound without a separate R.',
  GIRL: 'In British English, IR makes one smooth /ur/ sound.',
  HER: 'In British English, ER makes one smooth /ur/ sound.',
  LEARN: 'EAR makes the /ur/ sound here.',
  WORD: 'OR makes the /ur/ sound after W here.',
};

function w(
  groupId: Stage12WordGroupId,
  word: string,
  graphemes: string[],
  narration: string
): Stage2WordEntry {
  const slug = word.toLowerCase();
  return {
    entryId: `s12-g${groupId}-${slug}`,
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

export const STAGE12_WORD_GROUPS: Stage12WordGroupDefinition[] = [
  {
    id: 1,
    soundLabel: '/ai/',
    title: 'Meet the /ai/ Spellings',
    subtitle: 'AI · AY · A-E · EY · EIGH · EA',
    words: [
      w(1, 'RAIN', ['r', 'ai', 'n'], 'This is RAIN. The AI letters make the /ai/ sound.'),
      w(1, 'DAY', ['d', 'ay'], 'This is DAY. The AY letters make the same /ai/ sound.'),
      w(1, 'CAKE', ['c', 'a_e', 'k'], 'This is CAKE. A and E work together to make /ai/. Final E is silent.'),
      w(1, 'THEY', ['th', 'ey'], 'This is THEY. The EY letters make the /ai/ sound.'),
      w(1, 'EIGHT', ['eigh', 't'], 'This is EIGHT. EIGH makes the /ai/ sound.'),
      w(1, 'BREAK', ['b', 'r', 'ea', 'k'], 'This is BREAK. EA makes the /ai/ sound here!'),
    ],
    listenAndTap: [
      lt('s12-g1-lt1', 'RAIN', ['RAIN', 'DAY', 'CAKE', 'EIGHT']),
      lt('s12-g1-lt2', 'DAY', ['DAY', 'THEY', 'RAIN', 'BREAK']),
      lt('s12-g1-lt3', 'CAKE', ['CAKE', 'BREAK', 'EIGHT', 'RAIN']),
      lt('s12-g1-lt4', 'THEY', ['THEY', 'DAY', 'CAKE', 'EIGHT']),
      lt('s12-g1-lt5', 'EIGHT', ['EIGHT', 'BREAK', 'THEY', 'RAIN']),
    ],
    missingLetter: [
      ms('s12-g1-ml1', 'RAIN', 'R _ N', 'AI', ['AI', 'AY', 'EE', 'OA']),
      ms('s12-g1-ml2', 'DAY', 'D _', 'AY', ['AY', 'AI', 'IE', 'OA']),
      ms('s12-g1-ml3', 'CAKE', 'C _ K _', 'A-E', ['A-E', 'O-E', 'I-E', 'U-E']),
      ms('s12-g1-ml4', 'THEY', 'TH _', 'EY', ['EY', 'AI', 'OA', 'OO']),
      ms('s12-g1-ml5', 'EIGHT', '_ T', 'EIGH', ['EIGH', 'AI', 'AY', 'OA']),
    ],
  },
  {
    id: 2,
    soundLabel: '/ee/',
    title: 'Meet the /ee/ Spellings',
    subtitle: 'EE · EA · E · Y · EY · IE',
    words: [
      w(2, 'FEET', ['f', 'ee', 't'], 'This is FEET. EE makes the long /ee/ sound.'),
      w(2, 'EAT', ['ea', 't'], 'This is EAT. EA makes the /ee/ sound here.'),
      w(2, 'ME', ['m', 'e'], 'This is ME. E at the end makes the /ee/ sound.'),
      w(2, 'HAPPY', ['h', 'a', 'pp', 'y'], 'This is HAPPY. Final Y makes the /ee/ sound.'),
      w(2, 'KEY', ['k', 'ey'], 'This is KEY. EY makes the /ee/ sound here.'),
      w(2, 'FIELD', ['f', 'ie', 'l', 'd'], 'This is FIELD. IE makes the /ee/ sound here.'),
    ],
    listenAndTap: [
      lt('s12-g2-lt1', 'FEET', ['FEET', 'EAT', 'KEY', 'FIELD']),
      lt('s12-g2-lt2', 'EAT', ['EAT', 'ME', 'HAPPY', 'FEET']),
      lt('s12-g2-lt3', 'HAPPY', ['HAPPY', 'KEY', 'FIELD', 'EAT']),
      lt('s12-g2-lt4', 'KEY', ['KEY', 'ME', 'FEET', 'HAPPY']),
      lt('s12-g2-lt5', 'FIELD', ['FIELD', 'FEET', 'KEY', 'EAT']),
    ],
    missingLetter: [
      ms('s12-g2-ml1', 'FEET', 'F _ T', 'EE', ['EE', 'OA', 'AI', 'UR']),
      ms('s12-g2-ml2', 'EAT', '_ T', 'EA', ['EA', 'AI', 'OW', 'OI']),
      ms('s12-g2-ml3', 'HAPPY', 'H A PP _', 'Y', ['Y', 'OA', 'UR', 'OI']),
      ms('s12-g2-ml4', 'KEY', 'K _', 'EY', ['EY', 'OA', 'OI', 'UR']),
      ms('s12-g2-ml5', 'FIELD', 'F _ L D', 'IE', ['IE', 'OA', 'AI', 'UR']),
    ],
  },
  {
    id: 3,
    soundLabel: '/igh/',
    title: 'Meet the /igh/ Spellings',
    subtitle: 'IGH · IE · Y · I-E · I',
    words: [
      w(3, 'NIGHT', ['n', 'igh', 't'], 'This is NIGHT. IGH makes the /igh/ sound.'),
      w(3, 'PIE', ['p', 'ie'], 'This is PIE. IE makes the /igh/ sound.'),
      w(3, 'MY', ['m', 'y'], 'This is MY. Y makes the /igh/ sound here.'),
      w(3, 'BIKE', ['b', 'i_e', 'k'], 'This is BIKE. I and E work together as a split digraph.'),
      w(3, 'FIND', ['f', 'i', 'n', 'd'], 'This is FIND. The letter I makes the /igh/ sound here.'),
    ],
    listenAndTap: [
      lt('s12-g3-lt1', 'NIGHT', ['NIGHT', 'PIE', 'BIKE', 'FIND']),
      lt('s12-g3-lt2', 'PIE', ['PIE', 'MY', 'NIGHT', 'BIKE']),
      lt('s12-g3-lt3', 'MY', ['MY', 'FIND', 'PIE', 'NIGHT']),
      lt('s12-g3-lt4', 'BIKE', ['BIKE', 'NIGHT', 'FIND', 'MY']),
      lt('s12-g3-lt5', 'FIND', ['FIND', 'BIKE', 'PIE', 'NIGHT']),
    ],
    missingLetter: [
      ms('s12-g3-ml1', 'NIGHT', 'N _ T', 'IGH', ['IGH', 'OA', 'OO', 'UR']),
      ms('s12-g3-ml2', 'PIE', 'P _', 'IE', ['IE', 'OA', 'UR', 'OI']),
      ms('s12-g3-ml3', 'MY', 'M _', 'Y', ['Y', 'OA', 'UR', 'OI']),
      ms('s12-g3-ml4', 'BIKE', 'B _ K _', 'I-E', ['I-E', 'O-E', 'U-E', 'E-E']),
      ms('s12-g3-ml5', 'FIND', 'F _ N D', 'I', ['I', 'O', 'E', 'U']),
    ],
  },
  {
    id: 4,
    soundLabel: '/oa/',
    title: 'Meet the /oa/ Spellings',
    subtitle: 'OA · OW · O · OE · O-E',
    words: [
      w(4, 'BOAT', ['b', 'oa', 't'], 'This is BOAT. OA makes the long /oa/ sound.'),
      w(4, 'SNOW', ['s', 'n', 'ow'], 'This is SNOW. OW makes the /oa/ sound here.'),
      w(4, 'NO', ['n', 'o'], 'This is NO. O at the end makes the /oa/ sound.'),
      w(4, 'TOE', ['t', 'oe'], 'This is TOE. OE makes the /oa/ sound.'),
      w(4, 'HOME', ['h', 'o_e', 'm'], 'This is HOME. O and E work together as a split digraph.'),
    ],
    listenAndTap: [
      lt('s12-g4-lt1', 'BOAT', ['BOAT', 'SNOW', 'TOE', 'HOME']),
      lt('s12-g4-lt2', 'SNOW', ['SNOW', 'NO', 'BOAT', 'HOME']),
      lt('s12-g4-lt3', 'NO', ['NO', 'TOE', 'SNOW', 'BOAT']),
      lt('s12-g4-lt4', 'TOE', ['TOE', 'HOME', 'BOAT', 'NO']),
      lt('s12-g4-lt5', 'HOME', ['HOME', 'BOAT', 'SNOW', 'TOE']),
    ],
    missingLetter: [
      ms('s12-g4-ml1', 'BOAT', 'B _ T', 'OA', ['OA', 'EE', 'IGH', 'UR']),
      ms('s12-g4-ml2', 'SNOW', 'S N _', 'OW', ['OW', 'EE', 'IGH', 'OI']),
      ms('s12-g4-ml3', 'NO', 'N _', 'O', ['O', 'U', 'I', 'E']),
      ms('s12-g4-ml4', 'TOE', 'T _', 'OE', ['OE', 'AI', 'UR', 'OI']),
      ms('s12-g4-ml5', 'HOME', 'H _ M _', 'O-E', ['O-E', 'A-E', 'I-E', 'U-E']),
    ],
  },
  {
    id: 5,
    soundLabel: 'Long /oo/',
    title: 'Meet the Long /oo/ Spellings',
    subtitle: 'OO · UE · EW · U-E · OU',
    words: [
      w(5, 'MOON', ['m', 'oo', 'n'], 'This is MOON. OO makes the long /oo/ sound.'),
      w(5, 'BLUE', ['b', 'l', 'ue'], 'This is BLUE. UE makes the long /oo/ sound.'),
      w(5, 'NEW', ['n', 'ew'], 'This is NEW. EW makes the long /oo/ sound.'),
      w(5, 'RUDE', ['r', 'u_e', 'd'], 'This is RUDE. U and E work together as a split digraph.'),
      w(5, 'SOUP', ['s', 'ou', 'p'], 'This is SOUP. OU makes the long /oo/ sound here.'),
    ],
    listenAndTap: [
      lt('s12-g5-lt1', 'MOON', ['MOON', 'BLUE', 'NEW', 'SOUP']),
      lt('s12-g5-lt2', 'BLUE', ['BLUE', 'RUDE', 'MOON', 'SOUP']),
      lt('s12-g5-lt3', 'NEW', ['NEW', 'BLUE', 'RUDE', 'MOON']),
      lt('s12-g5-lt4', 'RUDE', ['RUDE', 'SOUP', 'NEW', 'BLUE']),
      lt('s12-g5-lt5', 'SOUP', ['SOUP', 'MOON', 'BLUE', 'RUDE']),
    ],
    missingLetter: [
      ms('s12-g5-ml1', 'MOON', 'M _ N', 'OO', ['OO', 'AI', 'IGH', 'OY']),
      ms('s12-g5-ml2', 'BLUE', 'B L _', 'UE', ['UE', 'OA', 'AI', 'OY']),
      ms('s12-g5-ml3', 'NEW', 'N _', 'EW', ['EW', 'OA', 'AI', 'OI']),
      ms('s12-g5-ml4', 'RUDE', 'R _ D _', 'U-E', ['U-E', 'A-E', 'E-E', 'O-E']),
      ms('s12-g5-ml5', 'SOUP', 'S _ P', 'OU', ['OU', 'AI', 'IGH', 'OY']),
    ],
  },
  {
    id: 6,
    soundLabel: '/ow/',
    title: 'Meet the /ow/ Spellings',
    subtitle: 'OW · OU',
    words: [
      w(6, 'COW', ['c', 'ow'], 'This is COW. OW makes the /ow/ sound here!'),
      w(6, 'OUT', ['ou', 't'], 'This is OUT. OU makes the same /ow/ sound.'),
    ],
    listenAndTap: [
      lt('s12-g6-lt1', 'COW', ['COW', 'OUT', 'SNOW', 'SOUP']),
      lt('s12-g6-lt2', 'OUT', ['OUT', 'COW', 'BOAT', 'MOON']),
      lt('s12-g6-lt3', 'COW', ['COW', 'BOAT', 'OUT', 'RAIN']),
      lt('s12-g6-lt4', 'OUT', ['OUT', 'SNOW', 'COW', 'PIE']),
      lt('s12-g6-lt5', 'COW', ['COW', 'OUT', 'BLUE', 'HOME']),
    ],
    missingLetter: [
      ms('s12-g6-ml1', 'COW', 'C _', 'OW', ['OW', 'EE', 'AI', 'IGH']),
      ms('s12-g6-ml2', 'OUT', '_ T', 'OU', ['OU', 'AI', 'EE', 'IGH']),
      ms('s12-g6-ml3', 'COW', 'C O _', 'W', ['W', 'K', 'G', 'J']),
      ms('s12-g6-ml4', 'OUT', 'O _ T', 'U', ['U', 'A', 'I', 'E']),
      ms('s12-g6-ml5', 'COW', '_ OW', 'C', ['C', 'F', 'G', 'D']),
    ],
  },
  {
    id: 7,
    soundLabel: '/or/',
    title: 'Meet the /or/ Spellings',
    subtitle: 'OR · AW · AU · A · ORE · OOR · OUR',
    words: [
      w(7, 'FORK', ['f', 'or', 'k'], 'This is FORK. OR makes the /or/ sound.'),
      w(7, 'SAW', ['s', 'aw'], 'This is SAW. AW makes the /or/ sound.'),
      w(7, 'HAUL', ['h', 'au', 'l'], 'This is HAUL. AU makes the /or/ sound.'),
      w(7, 'ALL', ['a', 'll'], 'This is ALL. A before LL makes the /or/ sound.'),
      w(7, 'MORE', ['m', 'ore'], 'This is MORE. ORE makes the /or/ sound.'),
      w(7, 'DOOR', ['d', 'oor'], 'This is DOOR. OOR makes the /or/ sound.'),
      w(7, 'FOUR', ['f', 'our'], 'This is FOUR. OUR makes the /or/ sound here.'),
    ],
    listenAndTap: [
      lt('s12-g7-lt1', 'FORK', ['FORK', 'SAW', 'HAUL', 'DOOR']),
      lt('s12-g7-lt2', 'SAW', ['SAW', 'ALL', 'MORE', 'FOUR']),
      lt('s12-g7-lt3', 'HAUL', ['HAUL', 'FORK', 'DOOR', 'ALL']),
      lt('s12-g7-lt4', 'DOOR', ['DOOR', 'MORE', 'FOUR', 'SAW']),
      lt('s12-g7-lt5', 'FOUR', ['FOUR', 'HAUL', 'ALL', 'FORK']),
    ],
    missingLetter: [
      ms('s12-g7-ml1', 'FORK', 'F _ K', 'OR', ['OR', 'EE', 'AI', 'IGH']),
      ms('s12-g7-ml2', 'SAW', 'S _', 'AW', ['AW', 'EE', 'IGH', 'OI']),
      ms('s12-g7-ml3', 'HAUL', 'H _ L', 'AU', ['AU', 'EE', 'OA', 'OI']),
      ms('s12-g7-ml4', 'DOOR', 'D _', 'OOR', ['OOR', 'AI', 'IGH', 'OI']),
      ms('s12-g7-ml5', 'FOUR', 'F _', 'OUR', ['OUR', 'AI', 'EE', 'OI']),
    ],
  },
  {
    id: 8,
    soundLabel: '/ur/',
    title: 'Meet the /ur/ Spellings',
    subtitle: 'UR · IR · ER · EAR · OR',
    words: [
      w(8, 'TURN', ['t', 'ur', 'n'], 'This is TURN. UR makes one smooth /ur/ sound.'),
      w(8, 'GIRL', ['g', 'ir', 'l'], 'This is GIRL. IR makes the same /ur/ sound.'),
      w(8, 'HER', ['h', 'er'], 'This is HER. ER makes the /ur/ sound.'),
      w(8, 'LEARN', ['l', 'ear', 'n'], 'This is LEARN. EAR makes the /ur/ sound here.'),
      w(8, 'WORD', ['w', 'or', 'd'], 'This is WORD. OR after W makes the /ur/ sound.'),
    ],
    listenAndTap: [
      lt('s12-g8-lt1', 'TURN', ['TURN', 'GIRL', 'HER', 'WORD']),
      lt('s12-g8-lt2', 'GIRL', ['GIRL', 'LEARN', 'TURN', 'HER']),
      lt('s12-g8-lt3', 'HER', ['HER', 'WORD', 'GIRL', 'LEARN']),
      lt('s12-g8-lt4', 'LEARN', ['LEARN', 'TURN', 'WORD', 'GIRL']),
      lt('s12-g8-lt5', 'WORD', ['WORD', 'HER', 'LEARN', 'TURN']),
    ],
    missingLetter: [
      ms('s12-g8-ml1', 'TURN', 'T _ N', 'UR', ['UR', 'EE', 'AI', 'OA']),
      ms('s12-g8-ml2', 'GIRL', 'G _ L', 'IR', ['IR', 'EE', 'AI', 'OA']),
      ms('s12-g8-ml3', 'HER', 'H _', 'ER', ['ER', 'AI', 'OA', 'OI']),
      ms('s12-g8-ml4', 'LEARN', 'L _ N', 'EAR', ['EAR', 'AI', 'OI', 'OW']),
      ms('s12-g8-ml5', 'WORD', 'W _ D', 'OR', ['OR', 'AI', 'OI', 'UE']),
    ],
  },
  {
    id: 9,
    soundLabel: '/air/',
    title: 'Meet the /air/ Spellings',
    subtitle: 'AIR · ARE · EAR · ERE',
    words: [
      w(9, 'HAIR', ['h', 'air'], 'This is HAIR. AIR makes the /air/ sound.'),
      w(9, 'CARE', ['c', 'are'], 'This is CARE. ARE makes the /air/ sound.'),
      w(9, 'BEAR', ['b', 'ear'], 'This is BEAR. EAR makes the /air/ sound here.'),
      w(9, 'THERE', ['th', 'ere'], 'This is THERE. ERE makes the /air/ sound here.'),
    ],
    listenAndTap: [
      lt('s12-g9-lt1', 'HAIR', ['HAIR', 'CARE', 'BEAR', 'THERE']),
      lt('s12-g9-lt2', 'CARE', ['CARE', 'HAIR', 'THERE', 'BEAR']),
      lt('s12-g9-lt3', 'BEAR', ['BEAR', 'THERE', 'CARE', 'HAIR']),
      lt('s12-g9-lt4', 'THERE', ['THERE', 'HAIR', 'BEAR', 'CARE']),
      lt('s12-g9-lt5', 'HAIR', ['HAIR', 'BEAR', 'CARE', 'THERE']),
    ],
    missingLetter: [
      ms('s12-g9-ml1', 'HAIR', 'H _', 'AIR', ['AIR', 'EE', 'OA', 'OI']),
      ms('s12-g9-ml2', 'CARE', 'C _', 'ARE', ['ARE', 'EE', 'OA', 'OI']),
      ms('s12-g9-ml3', 'BEAR', 'B _', 'EAR', ['EAR', 'OA', 'OI', 'UE']),
      ms('s12-g9-ml4', 'THERE', 'TH _', 'ERE', ['ERE', 'OA', 'OI', 'UE']),
      ms('s12-g9-ml5', 'HAIR', '_ AIR', 'H', ['H', 'G', 'K', 'J']),
    ],
  },
  {
    id: 10,
    soundLabel: '/ear/',
    title: 'Meet the /ear/ Spellings',
    subtitle: 'EAR · ERE · EER',
    words: [
      w(10, 'HEAR', ['h', 'ear'], 'This is HEAR. EAR makes the /ear/ sound.'),
      w(10, 'HERE', ['h', 'ere'], 'This is HERE. ERE makes the /ear/ sound here.'),
      w(10, 'DEER', ['d', 'eer'], 'This is DEER. EER makes the /ear/ sound.'),
    ],
    listenAndTap: [
      lt('s12-g10-lt1', 'HEAR', ['HEAR', 'HERE', 'DEER', 'BEAR']),
      lt('s12-g10-lt2', 'HERE', ['HERE', 'DEER', 'HEAR', 'CARE']),
      lt('s12-g10-lt3', 'DEER', ['DEER', 'HEAR', 'HERE', 'HAIR']),
      lt('s12-g10-lt4', 'HEAR', ['HEAR', 'DEER', 'HERE', 'THERE']),
      lt('s12-g10-lt5', 'DEER', ['DEER', 'HERE', 'HEAR', 'BEAR']),
    ],
    missingLetter: [
      ms('s12-g10-ml1', 'HEAR', 'H _', 'EAR', ['EAR', 'OI', 'UE', 'OW']),
      ms('s12-g10-ml2', 'HERE', 'H _', 'ERE', ['ERE', 'OI', 'UE', 'OW']),
      ms('s12-g10-ml3', 'DEER', 'D _', 'EER', ['EER', 'OI', 'AI', 'OW']),
      ms('s12-g10-ml4', 'DEER', '_ EER', 'D', ['D', 'F', 'G', 'K']),
      ms('s12-g10-ml5', 'HEAR', '_ EAR', 'H', ['H', 'J', 'K', 'M']),
    ],
  },
  {
    id: 11,
    soundLabel: '/oi/',
    title: 'Meet the /oi/ Spellings',
    subtitle: 'OI · OY',
    words: [
      w(11, 'COIN', ['c', 'oi', 'n'], 'This is COIN. OI makes the /oi/ sound.'),
      w(11, 'BOY', ['b', 'oy'], 'This is BOY. OY makes the same /oi/ sound at the end.'),
    ],
    listenAndTap: [
      lt('s12-g11-lt1', 'COIN', ['COIN', 'BOY', 'MOON', 'BOAT']),
      lt('s12-g11-lt2', 'BOY', ['BOY', 'COIN', 'RAIN', 'CAKE']),
      lt('s12-g11-lt3', 'COIN', ['COIN', 'FORK', 'BOY', 'DEER']),
      lt('s12-g11-lt4', 'BOY', ['BOY', 'COW', 'COIN', 'PIE']),
      lt('s12-g11-lt5', 'COIN', ['COIN', 'BOY', 'BLUE', 'HOME']),
    ],
    missingLetter: [
      ms('s12-g11-ml1', 'COIN', 'C _ N', 'OI', ['OI', 'EE', 'AI', 'OA']),
      ms('s12-g11-ml2', 'BOY', 'B _', 'OY', ['OY', 'EE', 'IGH', 'OA']),
      ms('s12-g11-ml3', 'COIN', '_ OIN', 'C', ['C', 'B', 'D', 'F']),
      ms('s12-g11-ml4', 'BOY', '_ OY', 'B', ['B', 'D', 'F', 'G']),
      ms('s12-g11-ml5', 'COIN', 'C O I _', 'N', ['N', 'D', 'G', 'P']),
    ],
  },
];

export const STAGE12_ALL_WORDS: Stage2WordEntry[] = STAGE12_WORD_GROUPS.flatMap(
  (g) => g.words
);

export function getStage12WordGroup(
  groupId: Stage12WordGroupId
): Stage12WordGroupDefinition {
  return (
    STAGE12_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE12_WORD_GROUPS[0]
  );
}
