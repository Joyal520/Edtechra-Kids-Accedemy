import fs from 'node:fs';
import path from 'node:path';

const R2 = 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev';
const L1_TS = path.resolve('src/data/level1Vocabulary.ts');
const L2_SCRATCH =
  'C:/Users/hecsb/.gemini/antigravity/brain/dd7f3d2f-2d7c-4211-aa07-47d4f92bf84f/scratch/level2_pngs';
const OUT_TS = path.resolve('src/data/level2Vocabulary.ts');

// Parse Level 1 catalog for reuse
const l1Raw = fs.readFileSync(L1_TS, 'utf8');
const l1Match = l1Raw.match(
  /export const LEVEL1_COLLECTIONS: Level1Collection\[\] = (\[[\s\S]*\]);\s*export const LEVEL1_UNITS/
);
const l1Collections = JSON.parse(l1Match[1]);
const l1ById = new Map();
const l1UnitItems = new Map();
for (const c of l1Collections) {
  for (const u of c.units) {
    l1UnitItems.set(u.id, u.items);
    for (const it of u.items) {
      if (!l1ById.has(it.id)) l1ById.set(it.id, it);
    }
  }
}

// Map Level 2 folder files (already uploaded to R2 level-2/)
const l2ByFolder = new Map();
const l2ById = new Map();
for (const folder of fs.readdirSync(L2_SCRATCH)) {
  const dir = path.join(L2_SCRATCH, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  const list = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.png'))
    .sort()
    .map((f) => {
      const id = f.replace(/\.png$/i, '');
      const url = `${R2}/edtechra-kids/images/vocabulary/level-2/${folder}/${f}`;
      if (!l2ById.has(id)) l2ById.set(id, url);
      return { id, image: url };
    });
  l2ByFolder.set(folder, list);
}

function toTitle(slug) {
  return slug
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function findAsset(id) {
  const l1 = l1ById.get(id);
  if (l1) {
    return { image: l1.image, audio: l1.audio, reusedFrom: 'level-1' };
  }
  const l2Url = l2ById.get(id);
  if (l2Url) {
    return { image: l2Url, audio: null, reusedFrom: 'level-2-r2' };
  }
  return { image: null, audio: null, reusedFrom: 'missing' };
}

// Hand-crafted rich British English meanings, examples & clues for key/pilot words
const RICH_COPY = {
  // Pilot 1: Wild Animals
  giraffe: {
    meaning: 'A very tall animal with a long neck and spotted coat.',
    example: 'The giraffe eats leaves from tall trees.',
    clue: 'I am a very tall animal with a long neck and brown spots. Who am I?',
  },
  elephant: {
    meaning: 'A huge grey animal with a long trunk and big ears.',
    example: 'The elephant sprays cool water with its trunk.',
    clue: 'I am a large grey animal with a long trunk and big ears. Who am I?',
  },
  lion: {
    meaning: 'A big wild cat known as the king of the grasslands.',
    example: 'The lion rests in the warm shade after roaring.',
    clue: 'I am a strong wild cat with a golden mane and a loud roar. Who am I?',
  },
  tiger: {
    meaning: 'A large wild cat with orange fur and black stripes.',
    example: 'The tiger walks quietly through the tall grass.',
    clue: 'I am a big wild cat with orange fur and black stripes. Who am I?',
  },
  zebra: {
    meaning: 'An African animal that looks like a horse with black and white stripes.',
    example: 'The zebra runs quickly with its herd across the plain.',
    clue: 'I look like a horse, but I wear black and white stripes. Who am I?',
  },
  monkey: {
    meaning: 'A playful animal with a long tail that loves climbing trees.',
    example: 'The monkey swings happily from branch to branch.',
    clue: 'I love climbing trees and eating fruit with my long tail. Who am I?',
  },
  bear: {
    meaning: 'A large, strong animal with thick fur and rounded ears.',
    example: 'The bear looks for sweet berries in the forest.',
    clue: 'I am a big furry animal that loves honey and berries. Who am I?',
  },
  kangaroo: {
    meaning: 'An Australian animal that hops on strong back legs and carries its baby in a pouch.',
    example: 'The kangaroo hops high across the dry grassland.',
    clue: 'I hop on strong legs and carry my baby in a warm pouch. Who am I?',
  },
  crocodile: {
    meaning: 'A large reptile with scaly skin, strong jaws, and sharp teeth that lives near rivers.',
    example: 'The crocodile floats quietly in the muddy river.',
    clue: 'I live in rivers, have green scaly skin, and lots of sharp teeth. Who am I?',
  },
  fox: {
    meaning: 'A clever wild animal with a bushy tail and pointed ears.',
    example: 'The fox hides quietly behind the woodland bushes.',
    clue: 'I am a clever animal with reddish fur and a bushy tail. Who am I?',
  },
  // Pilot 2: Occupations
  doctor: {
    meaning: 'A trained person who helps sick or injured people feel better.',
    example: 'A doctor checks my heartbeat with a stethoscope.',
    clue: 'I work in a clinic or hospital and help sick people get better. Who am I?',
  },
  teacher: {
    meaning: 'A person who helps children learn new things at school.',
    example: 'Our teacher reads a wonderful story every morning.',
    clue: 'I work in a classroom and help students read, write, and learn. Who am I?',
  },
  chef: {
    meaning: 'A skilled cook who prepares delicious meals in a restaurant or kitchen.',
    example: 'The chef stirs warm soup in a large pot.',
    clue: 'I wear a tall white hat and cook tasty meals in a kitchen. Who am I?',
  },
  baker: {
    meaning: 'A person who makes fresh bread, rolls, and cakes in an oven.',
    example: 'The baker pulls warm golden bread from the oven.',
    clue: 'I bake soft bread, biscuits, and birthday cakes early in the morning. Who am I?',
  },
  astronaut: {
    meaning: 'A brave explorer trained to travel and work in outer space.',
    example: 'The astronaut floats safely inside the space station.',
    clue: 'I wear a special spacesuit and travel into outer space. Who am I?',
  },
  dentist: {
    meaning: 'A person who cares for our teeth and helps keep our smiles healthy.',
    example: 'The dentist reminds us to brush our teeth twice a day.',
    clue: 'I check your teeth and help you keep a healthy smile. Who am I?',
  },
  artist: {
    meaning: 'A creative person who paints, draws, or builds works of art.',
    example: 'The artist paints bright flowers on a canvas.',
    clue: 'I use brushes, colours, and pencils to create beautiful pictures. Who am I?',
  },
  builder: {
    meaning: 'A worker who constructs houses, schools, and strong buildings.',
    example: 'The builder wears a yellow helmet to stay safe.',
    clue: 'I use bricks, wood, and tools to build homes and schools. Who am I?',
  },
  // Pilot 3: Planets & Solar System
  sun: {
    meaning: 'The bright star at the centre of our solar system that gives us light and heat.',
    example: 'The sun warms the Earth during the daytime.',
    clue: 'I am a bright star that shines in the day sky and warms the Earth. What am I?',
  },
  mercury: {
    meaning: 'The smallest planet and the closest one to the Sun.',
    example: 'Mercury races around the sun faster than any other planet.',
    clue: 'I am the smallest planet and sit closest to the Sun. What am I?',
  },
  venus: {
    meaning: 'A very hot, bright planet covered with thick clouds.',
    example: 'Venus shines brightly in the evening sky.',
    clue: 'I am the second planet from the Sun and shine very brightly. What am I?',
  },
  earth: {
    meaning: 'Our home planet with oceans, green land, and air to breathe.',
    example: 'We must look after Earth to keep nature clean.',
    clue: 'I am the blue and green planet where all of us live. What am I?',
  },
  mars: {
    meaning: 'The rocky red planet known for its dusty surface.',
    example: 'Scientists send little rovers to explore Mars.',
    clue: 'I am often called the Red Planet because of my dusty soil. What am I?',
  },
  jupiter: {
    meaning: 'The largest planet in our solar system with swirling cloudy bands.',
    example: 'Jupiter is much bigger than Earth.',
    clue: 'I am the biggest planet in our solar system. What am I?',
  },
  saturn: {
    meaning: 'A giant golden planet famous for its bright rings.',
    example: 'Saturn looks wonderful with wide icy rings around it.',
    clue: 'I am a giant planet famous for the bright rings around me. What am I?',
  },
  uranus: {
    meaning: 'A pale blue-green ice giant planet that spins tilted on its side.',
    example: 'Uranus is very far from the sun and very cold.',
    clue: 'I am a cold, pale blue planet that rolls on its side. What am I?',
  },
  neptune: {
    meaning: 'A deep blue windy planet farthest from the Sun.',
    example: 'Neptune has strong winds blowing across its blue clouds.',
    clue: 'I am the farthest deep-blue planet from the Sun. What am I?',
  },
  moon: {
    meaning: 'The natural satellite that moves around Earth and glows at night.',
    example: 'The full moon lights up the quiet night sky.',
    clue: 'I travel around the Earth and shine softly in the night sky. What am I?',
  },
  solar_system: {
    meaning: 'The Sun together with all the planets, moons, and rocks that orbit it.',
    example: 'Our solar system has eight amazing planets.',
    clue: 'I include the Sun and all eight planets travelling around it. What am I?',
  },
  // Core 3D shapes & processes
  desert: {
    meaning: 'A dry place covered with large amounts of sand and very little rain.',
    example: 'Camels can walk across a hot desert for days.',
    clue: 'I am a very dry place covered with lots of sand. What am I?',
  },
  melting: {
    meaning: 'When a solid turns into a liquid because it warms up.',
    example: 'Ice begins melting in the warm sunshine.',
    clue: 'It happens when ice warms up and turns into water. What is it?',
  },
  freezing: {
    meaning: 'When a liquid turns into a solid because it gets very cold.',
    example: 'Water turns to ice by freezing in cold weather.',
    clue: 'It happens when cold water turns into solid ice. What is it?',
  },
  rainbow: {
    meaning: 'A colourful arc in the sky made when sunlight shines through rain.',
    example: 'After the shower, a bright rainbow crossed the sky.',
    clue: 'I appear in the sky with seven colours after rain and sunshine. What am I?',
  },
};

function defaultCopy(id, name, unitTitle) {
  if (RICH_COPY[id]) return RICH_COPY[id];
  const lower = name.toLowerCase();
  const ut = unitTitle.toLowerCase();
  return {
    meaning: `A ${lower} that we learn about in ${ut}.`,
    example: `Today we explored ${lower} in our ${ut} lesson.`,
    clue: `Listen carefully: I belong to ${ut}. Which picture shows ${lower}?`,
  };
}

function makeItemsFromIds(ids, unitId, colId, unitTitle) {
  return ids.map((id) => {
    const name = toTitle(id);
    const asset = findAsset(id);
    const copy = defaultCopy(id, name, unitTitle);
    return {
      id,
      name,
      image: asset.image,
      audio: asset.audio,
      meaning: copy.meaning,
      example: copy.example,
      clue: copy.clue,
      missingAsset: !asset.image,
      category: unitId,
      collectionId: colId,
      ageGroup: '7-8',
    };
  });
}

function makeItemsFromL1Unit(l1UnitId, unitId, colId, unitTitle, limit = 25) {
  const src = (l1UnitItems.get(l1UnitId) || []).slice(0, limit);
  return src.map((it) => {
    const copy = defaultCopy(it.id, it.name, unitTitle);
    return {
      id: it.id,
      name: it.name,
      image: it.image,
      audio: it.audio,
      meaning: copy.meaning,
      example: copy.example,
      clue: copy.clue,
      missingAsset: false,
      category: unitId,
      collectionId: colId,
      ageGroup: '7-8',
    };
  });
}

function makeItemsFromL2Folder(folder, unitId, colId, unitTitle) {
  const list = l2ByFolder.get(folder) || [];
  return list.map(({ id, image }) => {
    const name = toTitle(id);
    const copy = defaultCopy(id, name, unitTitle);
    const l1 = l1ById.get(id);
    return {
      id,
      name,
      image,
      audio: l1?.audio || null,
      meaning: copy.meaning,
      example: copy.example,
      clue: copy.clue,
      missingAsset: false,
      category: unitId,
      collectionId: colId,
      ageGroup: '7-8',
    };
  });
}

const C1 = 'objects-living-things';
const C2 = 'people-places-experiences';
const C3 = 'science-nature-concepts';

const collections = [
  {
    id: C1,
    title: 'Objects and Living Things',
    subtitle: 'Wild & sea animals, habitats, plants, transport, home & music',
    accentColor: '#FFD978',
    bgColor: '#FFF4DB',
    borderColor: '#F3C85A',
    units: [
      {
        id: 'wild-animals',
        title: 'Wild Animals',
        pilot: true,
        accentColor: '#F28B55',
        bgColor: '#FEF3EC',
        items: makeItemsFromIds(
          ['elephant', 'lion', 'tiger', 'giraffe', 'zebra', 'monkey', 'bear', 'kangaroo', 'crocodile', 'fox', 'wolf', 'deer', 'cheetah', 'leopard', 'gorilla', 'chimpanzee', 'hippopotamus', 'koala', 'bison', 'hyena'],
          'wild-animals',
          C1,
          'Wild Animals'
        ),
      },
      {
        id: 'sea-animals',
        title: 'Sea Animals',
        accentColor: '#76BDB5',
        bgColor: '#EEF8F6',
        items: makeItemsFromIds(
          ['dolphin', 'shark', 'whale', 'octopus', 'turtle', 'crab', 'seal', 'starfish', 'jellyfish', 'seahorse'],
          'sea-animals',
          C1,
          'Sea Animals'
        ),
      },
      {
        id: 'animal-habitats',
        title: 'Animal Habitats',
        accentColor: '#A9C9A5',
        bgColor: '#F0F7EF',
        items: makeItemsFromIds(
          ['forest', 'desert', 'ocean', 'grassland', 'polar_region', 'wetland'],
          'animal-habitats',
          C1,
          'Animal Habitats'
        ),
      },
      {
        id: 'animal-movements',
        title: 'Animal Movements',
        accentColor: '#B9DDF0',
        bgColor: '#EEF7FC',
        items: makeItemsFromIds(
          ['climbing', 'jumping', 'running', 'swimming', 'walking', 'crawl', 'fly', 'slither', 'hop'],
          'animal-movements',
          C1,
          'Animal Movements'
        ),
      },
      {
        id: 'plants',
        title: 'Plants',
        accentColor: '#A9C9A5',
        bgColor: '#F0F7EF',
        items: makeItemsFromL2Folder('plants', 'plants', C1, 'Plants'),
      },
      {
        id: 'garden-vocabulary',
        title: 'Garden Vocabulary',
        accentColor: '#FFD978',
        bgColor: '#FFF4DB',
        items: makeItemsFromIds(
          ['watering_can', 'shovel', 'soil', 'seeds', 'flowerpot', 'garden_hose', 'gardening_gloves', 'rake'],
          'garden-vocabulary',
          C1,
          'Garden Vocabulary'
        ),
      },
      {
        id: 'transport',
        title: 'Transport',
        accentColor: '#B9DDF0',
        bgColor: '#EEF7FC',
        items: makeItemsFromL2Folder('transport', 'transport', C1, 'Transport'),
      },
      {
        id: 'household-objects',
        title: 'Household Objects',
        accentColor: '#D9CBEF',
        bgColor: '#F5F0FB',
        items: makeItemsFromL2Folder('household-objects', 'household-objects', C1, 'Household Objects'),
      },
      {
        id: 'musical-instruments',
        title: 'Musical Instruments',
        accentColor: '#E98779',
        bgColor: '#FDF1EF',
        items: makeItemsFromIds(
          ['piano', 'guitar', 'drum', 'violin', 'flute', 'trumpet', 'keyboard', 'tambourine'],
          'musical-instruments',
          C1,
          'Musical Instruments'
        ),
      },
    ],
  },
  {
    id: C2,
    title: 'People, Places and Experiences',
    subtitle: 'Occupations, character traits, sports, travel & world cultures',
    accentColor: '#B9DED1',
    bgColor: '#EEF8F4',
    borderColor: '#8EC9B7',
    units: [
      {
        id: 'occupations',
        title: 'Occupations',
        pilot: true,
        accentColor: '#B9DDF0',
        bgColor: '#EEF7FC',
        items: makeItemsFromL1Unit('occupations', 'occupations', C2, 'Occupations', 20),
      },
      {
        id: 'personality',
        title: 'Personality',
        accentColor: '#FFD978',
        bgColor: '#FFF4DB',
        items: makeItemsFromIds(
          ['kind', 'brave', 'honest', 'friendly', 'shy', 'helpful', 'patient', 'clever', 'generous', 'polite'],
          'personality',
          C2,
          'Personality'
        ),
      },
      {
        id: 'sports-and-games',
        title: 'Sports and Games',
        accentColor: '#F28B55',
        bgColor: '#FEF3EC',
        items: makeItemsFromL2Folder('sports-and-games', 'sports-and-games', C2, 'Sports and Games'),
      },
      {
        id: 'social-experiences',
        title: 'Social Experiences',
        accentColor: '#E98779',
        bgColor: '#FDF1EF',
        items: makeItemsFromL2Folder('social-experiences', 'social-experiences', C2, 'Social Experiences'),
      },
      {
        id: 'travel-and-adventure',
        title: 'Travel and Adventure',
        accentColor: '#76BDB5',
        bgColor: '#EEF8F6',
        items: makeItemsFromL2Folder('travel-and-adventure', 'travel-and-adventure', C2, 'Travel and Adventure'),
      },
      {
        id: 'countries-and-continents',
        title: 'Countries and Continents',
        accentColor: '#D9CBEF',
        bgColor: '#F5F0FB',
        items: makeItemsFromL2Folder('countries-and-continents', 'countries-and-continents', C2, 'Countries and Continents'),
      },
      {
        id: 'describing-people',
        title: 'Describing People',
        accentColor: '#A9C9A5',
        bgColor: '#F0F7EF',
        items: makeItemsFromIds(
          ['tall', 'short', 'long', 'small', 'big', 'young', 'old', 'glasses'],
          'describing-people',
          C2,
          'Describing People'
        ),
      },
    ],
  },
  {
    id: C3,
    title: 'Science, Nature and Concepts',
    subtitle: 'Planets, environment, landforms, weather, tech & scientific ideas',
    accentColor: '#B9DDF0',
    bgColor: '#EEF7FC',
    borderColor: '#8BC4E3',
    units: [
      {
        id: 'planets',
        title: 'Planets',
        pilot: true,
        accentColor: '#D9CBEF',
        bgColor: '#F5F0FB',
        items: makeItemsFromIds(
          ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'moon'],
          'planets',
          C3,
          'Planets'
        ),
      },
      {
        id: 'solar-system',
        title: 'Solar System',
        accentColor: '#FFD978',
        bgColor: '#FFF4DB',
        items: makeItemsFromL1Unit('sun-moon-earth', 'solar-system', C3, 'Solar System', 20),
      },
      {
        id: 'environment',
        title: 'Environment',
        accentColor: '#A9C9A5',
        bgColor: '#F0F7EF',
        items: makeItemsFromL1Unit('forest-ocean', 'environment', C3, 'Environment', 20),
      },
      {
        id: 'landforms',
        title: 'Landforms',
        accentColor: '#76BDB5',
        bgColor: '#EEF8F6',
        items: makeItemsFromL1Unit('rivers-mountains', 'landforms', C3, 'Landforms', 20),
      },
      {
        id: 'rainbows',
        title: 'Rainbows',
        accentColor: '#E98779',
        bgColor: '#FDF1EF',
        items: makeItemsFromIds(
          ['rainbow', 'sun', 'rain', 'cloudy', 'red', 'orange', 'yellow', 'green', 'blue', 'purple'],
          'rainbows',
          C3,
          'Rainbows'
        ),
      },
      {
        id: 'storms',
        title: 'Storms',
        accentColor: '#B9DDF0',
        bgColor: '#EEF7FC',
        items: makeItemsFromL1Unit('weather', 'storms', C3, 'Storms', 20),
      },
      {
        id: 'technology',
        title: 'Technology',
        accentColor: '#F28B55',
        bgColor: '#FEF3EC',
        items: makeItemsFromL1Unit('basic-technology', 'technology', C3, 'Technology', 20),
      },
      {
        id: 'computers',
        title: 'Computers',
        accentColor: '#B9DDF0',
        bgColor: '#EEF7FC',
        items: makeItemsFromL2Folder('computers', 'computers', C3, 'Computers'),
      },
      {
        id: 'inventions',
        title: 'Inventions',
        accentColor: '#FFD978',
        bgColor: '#FFF4DB',
        items: makeItemsFromL2Folder('inventions', 'inventions', C3, 'Inventions'),
      },
      {
        id: 'scientific-equipment',
        title: 'Scientific Equipment',
        accentColor: '#76BDB5',
        bgColor: '#EEF8F6',
        items: makeItemsFromL2Folder('science', 'scientific-equipment', C3, 'Scientific Equipment'),
      },
      {
        id: '3d-shapes',
        title: '3D Shapes',
        accentColor: '#D9CBEF',
        bgColor: '#F5F0FB',
        items: makeItemsFromIds(
          ['cube', 'sphere', 'cylinder', 'cone', 'pyramid', 'cuboid'],
          '3d-shapes',
          C3,
          '3D Shapes'
        ),
      },
      {
        id: 'basic-scientific-processes',
        title: 'Basic Scientific Processes',
        accentColor: '#A9C9A5',
        bgColor: '#F0F7EF',
        items: makeItemsFromIds(
          ['melting', 'freezing', 'evaporating', 'boiling', 'growing', 'floating', 'sinking', 'mixing'],
          'basic-scientific-processes',
          C3,
          'Basic Scientific Processes'
        ),
      },
    ],
  },
];

// Set coverImage for each unit & gather missing assets report
const missingAssets = [];
for (const col of collections) {
  for (const unit of col.units) {
    unit.collectionId = col.id;
    const withImg = unit.items.find((i) => i.image);
    unit.coverImage = withImg ? withImg.image : null;
    unit.availableCount = unit.items.filter((i) => i.image).length;
    for (const it of unit.items) {
      if (!it.image) {
        missingAssets.push({
          collectionId: col.id,
          unitId: unit.id,
          unitTitle: unit.title,
          itemId: it.id,
          itemName: it.name,
        });
      }
    }
  }
}

const out = `export interface Level2VocabItem {
  id: string;
  name: string;
  image: string | null;
  audio: string | null;
  meaning: string;
  example: string;
  clue: string;
  missingAsset: boolean;
  category: string;
  collectionId: string;
  ageGroup: '7-8';
}

export interface Level2Unit {
  id: string;
  title: string;
  collectionId: string;
  accentColor: string;
  bgColor: string;
  coverImage: string | null;
  availableCount: number;
  pilot?: boolean;
  items: Level2VocabItem[];
}

export interface Level2Collection {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  bgColor: string;
  borderColor: string;
  units: Level2Unit[];
}

export interface MissingLevel2Asset {
  collectionId: string;
  unitId: string;
  unitTitle: string;
  itemId: string;
  itemName: string;
}

export const LEVEL2_COLLECTIONS: Level2Collection[] = ${JSON.stringify(collections, null, 2)};

export const LEVEL2_UNITS: Level2Unit[] = LEVEL2_COLLECTIONS.flatMap((c) => c.units);

export const LEVEL2_ALL_ITEMS: Level2VocabItem[] = LEVEL2_UNITS.flatMap((u) => u.items);

export const LEVEL2_MISSING_ASSETS: MissingLevel2Asset[] = ${JSON.stringify(missingAssets, null, 2)};
`;

fs.writeFileSync(OUT_TS, out, 'utf8');
console.log(
  'Generated level2Vocabulary.ts:',
  collections.length,
  'collections,',
  collections.reduce((s, c) => s + c.units.length, 0),
  'units,',
  missingAssets.length,
  'missing images flagged'
);
