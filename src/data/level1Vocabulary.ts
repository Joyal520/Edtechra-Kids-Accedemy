export interface Level1VocabItem {
  id: string;
  name: string;
  image: string;
  audio: string;
  category: string;
  collectionId: string;
  ageGroup: '5-6';
}

export interface Level1Unit {
  id: string;
  title: string;
  collectionId: string;
  accentColor: string;
  bgColor: string;
  coverImage: string;
  items: Level1VocabItem[];
}

export interface Level1Collection {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  bgColor: string;
  borderColor: string;
  units: Level1Unit[];
}

export const LEVEL1_COLLECTIONS: Level1Collection[] = [
  {
    "id": "objects-living-things",
    "title": "Objects and Living Things",
    "subtitle": "Fruits, animals, toys, food, clothing and everyday objects",
    "accentColor": "#FFD978",
    "bgColor": "#FFF4DB",
    "borderColor": "#F3C85A",
    "units": [
      {
        "id": "fruits",
        "title": "Fruits",
        "collectionId": "objects-living-things",
        "accentColor": "#E98779",
        "bgColor": "#FDF1EF",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/apple.webp",
        "items": [
          {
            "id": "apple",
            "name": "Apple",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/apple.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/apple.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "apricot",
            "name": "Apricot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/apricot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/apricot.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "avocado",
            "name": "Avocado",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/avocado.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/avocado.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "banana",
            "name": "Banana",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/banana.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/banana.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "blueberry",
            "name": "Blueberry",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/blueberry.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/blueberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cherry",
            "name": "Cherry",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/cherry.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cherry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "coconut",
            "name": "Coconut",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/coconut.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/coconut.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dragon_fruit",
            "name": "Dragon Fruit",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/dragon_fruit.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dragon_fruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "durian",
            "name": "Durian",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/durian.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/durian.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fig",
            "name": "Fig",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/fig.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/fig.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "grapes",
            "name": "Grapes",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/grapes.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grapes.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "guava",
            "name": "Guava",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/guava.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/guava.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jackfruit",
            "name": "Jackfruit",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/jackfruit.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/jackfruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kiwi",
            "name": "Kiwi",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/kiwi.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/kiwi.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lemon",
            "name": "Lemon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/lemon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lemon.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lychee",
            "name": "Lychee",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/lychee.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lychee.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mandarin",
            "name": "Mandarin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/mandarin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mandarin.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mango",
            "name": "Mango",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/mango.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mango.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "melon",
            "name": "Melon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/melon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/melon.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "orange",
            "name": "Orange",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/orange.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/orange.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "papaya",
            "name": "Papaya",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/papaya.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/papaya.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "passion_fruit",
            "name": "Passion Fruit",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/passion_fruit.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/passion_fruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peach",
            "name": "Peach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/peach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/peach.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pear",
            "name": "Pear",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/pear.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pear.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pineapple",
            "name": "Pineapple",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/pineapple.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pineapple.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "plum",
            "name": "Plum",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/plum.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/plum.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pomegranate",
            "name": "Pomegranate",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/pomegranate.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pomegranate.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raspberry",
            "name": "Raspberry",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/raspberry.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/raspberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "strawberry",
            "name": "Strawberry",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/strawberry.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/strawberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "watermelon",
            "name": "Watermelon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/fruits/watermelon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/watermelon.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "animals",
        "title": "Animals",
        "collectionId": "objects-living-things",
        "accentColor": "#F28B55",
        "bgColor": "#FEF3EC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/alligator.webp",
        "items": [
          {
            "id": "alligator",
            "name": "Alligator",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/alligator.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/alligator.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bat",
            "name": "Bat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/bat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bear",
            "name": "Bear",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/bear.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bear.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beaver",
            "name": "Beaver",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/beaver.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beaver.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bison",
            "name": "Bison",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/bison.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bison.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "camel",
            "name": "Camel",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/camel.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/camel.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cat",
            "name": "Cat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/cat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chameleon",
            "name": "Chameleon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/chameleon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chameleon.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cheetah",
            "name": "Cheetah",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/cheetah.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cheetah.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chimpanzee",
            "name": "Chimpanzee",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/chimpanzee.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chimpanzee.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cow",
            "name": "Cow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/cow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cow.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crocodile",
            "name": "Crocodile",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/crocodile.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/crocodile.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "deer",
            "name": "Deer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/deer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/deer.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dog",
            "name": "Dog",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/dog.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "donkey",
            "name": "Donkey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/donkey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/donkey.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "elephant",
            "name": "Elephant",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/elephant.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/elephant.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fox",
            "name": "Fox",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/fox.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/fox.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "frog",
            "name": "Frog",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/frog.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/frog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "giraffe",
            "name": "Giraffe",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/giraffe.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/giraffe.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goat",
            "name": "Goat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/goat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/goat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "gorilla",
            "name": "Gorilla",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/gorilla.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/gorilla.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hedgehog",
            "name": "Hedgehog",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/hedgehog.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hedgehog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hippopotamus",
            "name": "Hippopotamus",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/hippopotamus.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hippopotamus.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "horse",
            "name": "Horse",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/horse.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/horse.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hyena",
            "name": "Hyena",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/hyena.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hyena.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "iguana",
            "name": "Iguana",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/iguana.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/iguana.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kangaroo",
            "name": "Kangaroo",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/kangaroo.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/kangaroo.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "koala",
            "name": "Koala",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/koala.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/koala.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "leopard",
            "name": "Leopard",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/leopard.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/leopard.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lion",
            "name": "Lion",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/lion.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lion.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lizard",
            "name": "Lizard",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/lizard.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lizard.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "monkey",
            "name": "Monkey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/monkey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/monkey.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "moose",
            "name": "Moose",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/moose.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/moose.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "otter",
            "name": "Otter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/otter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/otter.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "panda",
            "name": "Panda",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/panda.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/panda.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pig",
            "name": "Pig",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/pig.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pig.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "polar_bear",
            "name": "Polar Bear",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/animals/polar_bear.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/polar_bear.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rabbit",
            "name": "Rabbit",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/rabbit.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rabbit.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raccoon",
            "name": "Raccoon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/raccoon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/raccoon.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "reindeer",
            "name": "Reindeer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/reindeer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/reindeer.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rhinoceros",
            "name": "Rhinoceros",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/rhinoceros.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rhinoceros.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sheep",
            "name": "Sheep",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/sheep.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sheep.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sloth",
            "name": "Sloth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/sloth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sloth.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "snake",
            "name": "Snake",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/snake.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/snake.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "squirrel",
            "name": "Squirrel",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/squirrel.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/squirrel.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tiger",
            "name": "Tiger",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/tiger.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tiger.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toad",
            "name": "Toad",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/toad.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toad.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turtle",
            "name": "Turtle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/turtle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/turtle.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "wolf",
            "name": "Wolf",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/animals/wolf.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wolf.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "zebra",
            "name": "Zebra",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/animals/zebra.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/zebra.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "birds",
        "title": "Birds",
        "collectionId": "objects-living-things",
        "accentColor": "#76BDB5",
        "bgColor": "#EEF8F6",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/canary.webp",
        "items": [
          {
            "id": "canary",
            "name": "Canary",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/canary.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/canary.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crane",
            "name": "Crane",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/crane.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/crane.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crow",
            "name": "Crow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/crow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/crow.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "duck",
            "name": "Duck",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/duck.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/duck.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "eagle",
            "name": "Eagle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/eagle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/eagle.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "falcon",
            "name": "Falcon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/falcon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/falcon.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "flamingo",
            "name": "Flamingo",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/flamingo.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/flamingo.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goose",
            "name": "Goose",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/goose.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/goose.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hawk",
            "name": "Hawk",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/hawk.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hawk.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hen",
            "name": "Hen",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/hen.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hen.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "heron",
            "name": "Heron",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/heron.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/heron.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hummingbird",
            "name": "Hummingbird",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/hummingbird.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hummingbird.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kingfisher",
            "name": "Kingfisher",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/kingfisher.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/kingfisher.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "magpie",
            "name": "Magpie",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/magpie.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/magpie.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "nightingale",
            "name": "Nightingale",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/nightingale.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/nightingale.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ostrich",
            "name": "Ostrich",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/ostrich.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ostrich.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "owl",
            "name": "Owl",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/owl.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/owl.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "parrot",
            "name": "Parrot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/parrot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/parrot.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peacock",
            "name": "Peacock",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/peacock.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/peacock.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pelican",
            "name": "Pelican",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/pelican.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pelican.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "penguin",
            "name": "Penguin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/penguin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/penguin.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pigeon",
            "name": "Pigeon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/pigeon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pigeon.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "robin",
            "name": "Robin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/robin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/robin.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rooster",
            "name": "Rooster",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/rooster.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rooster.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "seagull",
            "name": "Seagull",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/birds/seagull.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/seagull.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sparrow",
            "name": "Sparrow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/sparrow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sparrow.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "stork",
            "name": "Stork",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/birds/stork.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stork.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "swan",
            "name": "Swan",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/birds/swan.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/swan.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turkey",
            "name": "Turkey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/turkey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/turkey.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "woodpecker",
            "name": "Woodpecker",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/birds/woodpecker.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/woodpecker.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "vegetables",
        "title": "Vegetables",
        "collectionId": "objects-living-things",
        "accentColor": "#A9C9A5",
        "bgColor": "#F0F7EF",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/asparagus.webp",
        "items": [
          {
            "id": "asparagus",
            "name": "Asparagus",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/asparagus.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/asparagus.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beans",
            "name": "Beans",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/vegetables/beans.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beans.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beetroot",
            "name": "Beetroot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/beetroot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beetroot.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "brinjal",
            "name": "Brinjal",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/brinjal.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/brinjal.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "broccoli",
            "name": "Broccoli",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/broccoli.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/broccoli.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cabbage",
            "name": "Cabbage",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/cabbage.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cabbage.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "capsicum",
            "name": "Capsicum",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/capsicum.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/capsicum.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "carrot",
            "name": "Carrot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/carrot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/carrot.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cauliflower",
            "name": "Cauliflower",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/vegetables/cauliflower.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cauliflower.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "celery",
            "name": "Celery",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/celery.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/celery.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chilli",
            "name": "Chilli",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/chilli.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chilli.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "corn",
            "name": "Corn",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/corn.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/corn.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cucumber",
            "name": "Cucumber",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/cucumber.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cucumber.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "garlic",
            "name": "Garlic",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/garlic.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/garlic.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ginger",
            "name": "Ginger",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/ginger.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ginger.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "leek",
            "name": "Leek",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/leek.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/leek.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lettuce",
            "name": "Lettuce",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/lettuce.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lettuce.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mushroom",
            "name": "Mushroom",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/mushroom.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mushroom.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "okra",
            "name": "Okra",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/okra.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/okra.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "onion",
            "name": "Onion",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/onion.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/onion.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peas",
            "name": "Peas",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/peas.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/peas.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "potato",
            "name": "Potato",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/potato.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/potato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pumpkin",
            "name": "Pumpkin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/pumpkin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pumpkin.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "radish",
            "name": "Radish",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/radish.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/radish.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spinach",
            "name": "Spinach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/spinach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spinach.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spring_onion",
            "name": "Spring Onion",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/spring_onion.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spring_onion.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sweet_potato",
            "name": "Sweet Potato",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/sweet_potato.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sweet_potato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tomato",
            "name": "Tomato",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/tomato.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tomato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turnip",
            "name": "Turnip",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/turnip.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/turnip.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "zucchini",
            "name": "Zucchini",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/vegetables/zucchini.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/zucchini.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "farm-animals",
        "title": "Farm Animals",
        "collectionId": "objects-living-things",
        "accentColor": "#FFD978",
        "bgColor": "#FFF4DB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/camel.webp",
        "items": [
          {
            "id": "camel",
            "name": "Camel",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/camel.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/camel.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cat",
            "name": "Cat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/cat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cat.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cow",
            "name": "Cow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/cow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cow.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dog",
            "name": "Dog",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/dog.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dog.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "donkey",
            "name": "Donkey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/donkey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/donkey.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "duck",
            "name": "Duck",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/duck.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/duck.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goat",
            "name": "Goat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/goat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/goat.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goose",
            "name": "Goose",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/goose.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/goose.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hen",
            "name": "Hen",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/hen.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hen.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "horse",
            "name": "Horse",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/horse.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/horse.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pig",
            "name": "Pig",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/pig.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pig.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rabbit",
            "name": "Rabbit",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/rabbit.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rabbit.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rooster",
            "name": "Rooster",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/rooster.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rooster.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sheep",
            "name": "Sheep",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/sheep.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sheep.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turkey",
            "name": "Turkey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/farm-animals/turkey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/turkey.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "toys",
        "title": "Toys",
        "collectionId": "objects-living-things",
        "accentColor": "#D9CBEF",
        "bgColor": "#F5F0FB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/ball.webp",
        "items": [
          {
            "id": "ball",
            "name": "Ball",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/ball.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ball.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "balloon",
            "name": "Balloon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/balloon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/balloon.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "building_blocks",
            "name": "Building Blocks",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/building_blocks.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/building_blocks.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "doll",
            "name": "Doll",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/doll.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/doll.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "drum",
            "name": "Drum",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/drum.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/drum.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kite",
            "name": "Kite",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/kite.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/kite.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "puzzle",
            "name": "Puzzle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/puzzle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/puzzle.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "robot",
            "name": "Robot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/robot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/robot.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spinning_top",
            "name": "Spinning Top",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/spinning_top.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spinning_top.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "teddy_bear",
            "name": "Teddy Bear",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/teddy_bear.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/teddy_bear.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_boat",
            "name": "Toy Boat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_boat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_boat.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_camera",
            "name": "Toy Camera",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_camera.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_camera.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_car",
            "name": "Toy Car",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_car.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_car.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_castle",
            "name": "Toy Castle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_castle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_castle.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_dinosaur",
            "name": "Toy Dinosaur",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_dinosaur.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_dinosaur.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_guitar",
            "name": "Toy Guitar",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_guitar.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_guitar.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_helicopter",
            "name": "Toy Helicopter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_helicopter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_helicopter.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_horse",
            "name": "Toy Horse",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_horse.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_horse.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_kitchen_set",
            "name": "Toy Kitchen Set",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_kitchen_set.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_kitchen_set.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_plane",
            "name": "Toy Plane",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_plane.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_plane.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_rocket",
            "name": "Toy Rocket",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_rocket.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_rocket.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_telephone",
            "name": "Toy Telephone",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_telephone.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_telephone.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_train",
            "name": "Toy Train",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_train.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_train.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_truck",
            "name": "Toy Truck",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/toy_truck.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toy_truck.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "yo_yo",
            "name": "Yo Yo",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/toys/yo_yo.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/yo_yo.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "food-drinks",
        "title": "Food and Drinks",
        "collectionId": "objects-living-things",
        "accentColor": "#F28B55",
        "bgColor": "#FEF3EC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/biscuits.webp",
        "items": [
          {
            "id": "biscuits",
            "name": "Biscuits",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/biscuits.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/biscuits.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bread",
            "name": "Bread",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/bread.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bread.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "burger",
            "name": "Burger",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/burger.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/burger.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "butter",
            "name": "Butter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/butter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/butter.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cake",
            "name": "Cake",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/cake.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cake.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cereal",
            "name": "Cereal",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/cereal.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cereal.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cheese",
            "name": "Cheese",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/cheese.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cheese.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chicken",
            "name": "Chicken",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/chicken.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chicken.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chocolate",
            "name": "Chocolate",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/chocolate.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chocolate.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "egg",
            "name": "Egg",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/egg.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/egg.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fish",
            "name": "Fish",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/fish.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/fish.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "honey",
            "name": "Honey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/honey.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/honey.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ice_cream",
            "name": "Ice Cream",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/ice_cream.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ice_cream.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jam",
            "name": "Jam",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/jam.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/jam.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "juice",
            "name": "Juice",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/juice.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/juice.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "milk",
            "name": "Milk",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/milk.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/milk.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "noodles",
            "name": "Noodles",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/noodles.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/noodles.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pancake",
            "name": "Pancake",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/pancake.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pancake.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pasta",
            "name": "Pasta",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/pasta.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pasta.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pizza",
            "name": "Pizza",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/pizza.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pizza.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "popcorn",
            "name": "Popcorn",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/popcorn.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/popcorn.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "porridge",
            "name": "Porridge",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/porridge.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/porridge.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rice",
            "name": "Rice",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/rice.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rice.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "salad",
            "name": "Salad",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/salad.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/salad.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sandwich",
            "name": "Sandwich",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/sandwich.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sandwich.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sausage",
            "name": "Sausage",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/sausage.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sausage.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "soup",
            "name": "Soup",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/soup.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/soup.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tea",
            "name": "Tea",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/tea.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tea.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "water",
            "name": "Water",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/water.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/water.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "yogurt",
            "name": "Yogurt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/food-drinks/yogurt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/yogurt.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "clothing",
        "title": "Clothing",
        "collectionId": "objects-living-things",
        "accentColor": "#B9DDF0",
        "bgColor": "#EEF7FC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/belt.webp",
        "items": [
          {
            "id": "belt",
            "name": "Belt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/belt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/belt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "boots",
            "name": "Boots",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/boots.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/boots.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cap",
            "name": "Cap",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/cap.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cap.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "coat",
            "name": "Coat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/coat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/coat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dress",
            "name": "Dress",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/dress.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dress.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "gloves",
            "name": "Gloves",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/gloves.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/gloves.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hat",
            "name": "Hat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/hat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jacket",
            "name": "Jacket",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/jacket.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/jacket.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pyjamas",
            "name": "Pyjamas",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/pyjamas.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pyjamas.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raincoat",
            "name": "Raincoat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/raincoat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/raincoat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sandals",
            "name": "Sandals",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/sandals.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sandals.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scarf",
            "name": "Scarf",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/scarf.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scarf.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shirt",
            "name": "Shirt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/shirt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shoes",
            "name": "Shoes",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/shoes.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shoes.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shorts",
            "name": "Shorts",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/shorts.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shorts.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "skirt",
            "name": "Skirt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/skirt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/skirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "slippers",
            "name": "Slippers",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/slippers.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/slippers.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "socks",
            "name": "Socks",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/socks.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/socks.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sunglasses",
            "name": "Sunglasses",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/sunglasses.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sunglasses.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sweater",
            "name": "Sweater",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/sweater.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sweater.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "t_shirt",
            "name": "T Shirt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/t_shirt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/t_shirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tie",
            "name": "Tie",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/tie.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tie.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "trousers",
            "name": "Trousers",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/trousers.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/trousers.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "uniform",
            "name": "Uniform",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/uniform.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/uniform.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "watch",
            "name": "Watch",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/clothing/watch.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/watch.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "school-objects",
        "title": "School Objects",
        "collectionId": "objects-living-things",
        "accentColor": "#76BDB5",
        "bgColor": "#EEF8F6",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/blackboard.webp",
        "items": [
          {
            "id": "blackboard",
            "name": "Blackboard",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/blackboard.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/blackboard.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "book",
            "name": "Book",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/book.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/book.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "calculator",
            "name": "Calculator",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/calculator.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/calculator.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chair",
            "name": "Chair",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/chair.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chair.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "colour_pencils",
            "name": "Colour Pencils",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/colour_pencils.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/colour_pencils.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "compass",
            "name": "Compass",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/school-objects/compass.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/compass.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crayon",
            "name": "Crayon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/school-objects/crayon.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/crayon.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "desk",
            "name": "Desk",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/desk.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/desk.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "eraser",
            "name": "Eraser",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/eraser.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/eraser.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "globe",
            "name": "Globe",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/globe.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/globe.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "glue",
            "name": "Glue",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/glue.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/glue.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lunch_box",
            "name": "Lunch Box",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/lunch_box.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lunch_box.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "notebook",
            "name": "Notebook",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/notebook.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/notebook.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "paint_palette",
            "name": "Paint Palette",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/paint_palette.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/paint_palette.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "paintbrush",
            "name": "Paintbrush",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/school-objects/paintbrush.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/paintbrush.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pen",
            "name": "Pen",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/school-objects/pen.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pen.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pencil",
            "name": "Pencil",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/school-objects/pencil.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pencil.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pencil_case",
            "name": "Pencil Case",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/pencil_case.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pencil_case.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "protractor",
            "name": "Protractor",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/protractor.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/protractor.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ruler",
            "name": "Ruler",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/ruler.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ruler.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "school_bag",
            "name": "School Bag",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/school_bag.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/school_bag.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "school_bell",
            "name": "School Bell",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/school_bell.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/school_bell.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scissors",
            "name": "Scissors",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/scissors.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scissors.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sharpener",
            "name": "Sharpener",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/sharpener.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sharpener.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "water_bottle",
            "name": "Water Bottle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/school-objects/water_bottle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/water_bottle.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "insects",
        "title": "Insects",
        "collectionId": "objects-living-things",
        "accentColor": "#A9C9A5",
        "bgColor": "#F0F7EF",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/ant.png",
        "items": [
          {
            "id": "ant",
            "name": "Ant",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/ant.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ant.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bee",
            "name": "Bee",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/bee.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bee.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beetle",
            "name": "Beetle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/beetle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beetle.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "butterfly",
            "name": "Butterfly",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/butterfly.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/butterfly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "caterpillar",
            "name": "Caterpillar",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/caterpillar.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/caterpillar.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "centipede",
            "name": "Centipede",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/centipede.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/centipede.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cockroach",
            "name": "Cockroach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/cockroach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cockroach.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cricket",
            "name": "Cricket",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/cricket.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cricket.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dragonfly",
            "name": "Dragonfly",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/dragonfly.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dragonfly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "earthworm",
            "name": "Earthworm",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/earthworm.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/earthworm.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "firefly",
            "name": "Firefly",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/firefly.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/firefly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "grasshopper",
            "name": "Grasshopper",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/grasshopper.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grasshopper.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "housefly",
            "name": "Housefly",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/housefly.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/housefly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ladybird",
            "name": "Ladybird",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/ladybird.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ladybird.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "millipede",
            "name": "Millipede",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/millipede.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/millipede.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mosquito",
            "name": "Mosquito",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/mosquito.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mosquito.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "moth",
            "name": "Moth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/moth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/moth.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "praying_mantis",
            "name": "Praying Mantis",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/praying_mantis.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/praying_mantis.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scorpion",
            "name": "Scorpion",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/scorpion.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scorpion.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "snail",
            "name": "Snail",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/snail.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/snail.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spider",
            "name": "Spider",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/spider.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spider.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "stick_insect",
            "name": "Stick Insect",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/insects/stick_insect.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stick_insect.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "termite",
            "name": "Termite",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/termite.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/termite.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "wasp",
            "name": "Wasp",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/objects-living-things/insects/wasp.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wasp.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          }
        ]
      }
    ]
  },
  {
    "id": "people-places-experiences",
    "title": "People, Places and Experiences",
    "subtitle": "Family, body parts, feelings, helpers and places around us",
    "accentColor": "#B9DED1",
    "bgColor": "#EEF8F4",
    "borderColor": "#8EC9B7",
    "units": [
      {
        "id": "family-members",
        "title": "Family Members",
        "collectionId": "people-places-experiences",
        "accentColor": "#E98779",
        "bgColor": "#FDF1EF",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/aunt.webp",
        "items": [
          {
            "id": "aunt",
            "name": "Aunt",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/aunt.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/aunt.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "baby",
            "name": "Baby",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/baby.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/baby.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "brother",
            "name": "Brother",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/brother.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/brother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "children",
            "name": "Children",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/children.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/children.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cousin",
            "name": "Cousin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/cousin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cousin.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "family",
            "name": "Family",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/family.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/family.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "father",
            "name": "Father",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/father.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/father.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandfather",
            "name": "Grandfather",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/grandfather.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grandfather.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandmother",
            "name": "Grandmother",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/grandmother.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grandmother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandparents",
            "name": "Grandparents",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/grandparents.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grandparents.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mother",
            "name": "Mother",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/mother.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "parents",
            "name": "Parents",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/parents.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/parents.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sister",
            "name": "Sister",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/sister.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sister.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "twins",
            "name": "Twins",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/twins.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/twins.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "uncle",
            "name": "Uncle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/family-members/uncle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/uncle.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "body-parts",
        "title": "Body Parts",
        "collectionId": "people-places-experiences",
        "accentColor": "#F28B55",
        "bgColor": "#FEF3EC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/arm.webp",
        "items": [
          {
            "id": "arm",
            "name": "Arm",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/arm.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/arm.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "back",
            "name": "Back",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/back.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/back.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bones",
            "name": "Bones",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/bones.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bones.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "brain",
            "name": "Brain",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/brain.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/brain.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "chest",
            "name": "Chest",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/chest.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chest.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "ear",
            "name": "Ear",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/ear.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ear.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "elbow",
            "name": "Elbow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/elbow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/elbow.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "eye",
            "name": "Eye",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/eye.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/eye.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "face",
            "name": "Face",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/face.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/face.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "finger",
            "name": "Finger",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/finger.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/finger.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "foot",
            "name": "Foot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/foot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/foot.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hair",
            "name": "Hair",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/hair.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hair.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hand",
            "name": "Hand",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/hand.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hand.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "head",
            "name": "Head",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/head.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/head.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "heart",
            "name": "Heart",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/heart.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/heart.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "knee",
            "name": "Knee",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/knee.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/knee.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "leg",
            "name": "Leg",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/leg.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/leg.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "lungs",
            "name": "Lungs",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/lungs.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lungs.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mouth",
            "name": "Mouth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/mouth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mouth.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "muscles",
            "name": "Muscles",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/muscles.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/muscles.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "neck",
            "name": "Neck",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/neck.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/neck.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nose",
            "name": "Nose",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/nose.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/nose.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shoulder",
            "name": "Shoulder",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/shoulder.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shoulder.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "skin",
            "name": "Skin",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/skin.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/skin.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "stomach",
            "name": "Stomach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/stomach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stomach.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "teeth",
            "name": "Teeth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/teeth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/teeth.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "thumb",
            "name": "Thumb",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/thumb.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/thumb.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "toe",
            "name": "Toe",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/toe.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/toe.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tongue",
            "name": "Tongue",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/tongue.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tongue.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "wrist",
            "name": "Wrist",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/body-parts/wrist.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wrist.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "emotions",
        "title": "Emotions",
        "collectionId": "people-places-experiences",
        "accentColor": "#FFD978",
        "bgColor": "#FFF4DB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/angry.webp",
        "items": [
          {
            "id": "angry",
            "name": "Angry",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/angry.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/angry.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bored",
            "name": "Bored",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/bored.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bored.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "calm",
            "name": "Calm",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/calm.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/calm.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "confused",
            "name": "Confused",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/confused.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/confused.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "curious",
            "name": "Curious",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/curious.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/curious.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "disappointed",
            "name": "Disappointed",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/disappointed.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/disappointed.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "excited",
            "name": "Excited",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/excited.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/excited.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grateful",
            "name": "Grateful",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/grateful.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grateful.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "happy",
            "name": "Happy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/happy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/happy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "jealous",
            "name": "Jealous",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/jealous.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/jealous.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "lonely",
            "name": "Lonely",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/lonely.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lonely.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nervous",
            "name": "Nervous",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/nervous.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/nervous.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "proud",
            "name": "Proud",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/proud.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/proud.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sad",
            "name": "Sad",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/sad.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sad.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "scared",
            "name": "Scared",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/scared.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scared.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shy",
            "name": "Shy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/shy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sleepy",
            "name": "Sleepy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/sleepy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sleepy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "surprised",
            "name": "Surprised",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/surprised.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/surprised.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tired",
            "name": "Tired",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/tired.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tired.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "worried",
            "name": "Worried",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/emotions/worried.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/worried.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "daily-activities",
        "title": "Daily Activities",
        "collectionId": "people-places-experiences",
        "accentColor": "#76BDB5",
        "bgColor": "#EEF8F6",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/brushing_teeth.webp",
        "items": [
          {
            "id": "brushing_teeth",
            "name": "Brushing Teeth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/brushing_teeth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/brushing_teeth.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cleaning",
            "name": "Cleaning",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/cleaning.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cleaning.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cooking",
            "name": "Cooking",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/cooking.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cooking.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "doing_homework",
            "name": "Doing Homework",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/doing_homework.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/doing_homework.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "drawing",
            "name": "Drawing",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/drawing.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/drawing.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "eating_breakfast",
            "name": "Eating Breakfast",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/eating_breakfast.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/eating_breakfast.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "gardening",
            "name": "Gardening",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/gardening.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/gardening.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "getting_dressed",
            "name": "Getting Dressed",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/getting_dressed.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/getting_dressed.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "going_to_school",
            "name": "Going To School",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/going_to_school.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/going_to_school.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "helping_others",
            "name": "Helping Others",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/helping_others.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/helping_others.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "listening_to_music",
            "name": "Listening To Music",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/listening_to_music.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/listening_to_music.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playing",
            "name": "Playing",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/playing.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/playing.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playing_with_friends",
            "name": "Playing With Friends",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/playing_with_friends.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/playing_with_friends.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "reading",
            "name": "Reading",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/reading.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/reading.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "riding_a_bicycle",
            "name": "Riding A Bicycle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/riding_a_bicycle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/riding_a_bicycle.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "running",
            "name": "Running",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/running.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/running.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopping",
            "name": "Shopping",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/shopping.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shopping.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sleeping",
            "name": "Sleeping",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/sleeping.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sleeping.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "swimming",
            "name": "Swimming",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/swimming.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/swimming.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "taking_a_bath",
            "name": "Taking A Bath",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/taking_a_bath.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/taking_a_bath.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "waking_up",
            "name": "Waking Up",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/waking_up.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/waking_up.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "walking",
            "name": "Walking",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/walking.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/walking.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "washing_face",
            "name": "Washing Face",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/washing_face.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/washing_face.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "watching_television",
            "name": "Watching Television",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/watching_television.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/watching_television.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "writing",
            "name": "Writing",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/daily-activities/writing.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/writing.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "occupations",
        "title": "Occupations",
        "collectionId": "people-places-experiences",
        "accentColor": "#B9DDF0",
        "bgColor": "#EEF7FC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/artist.webp",
        "items": [
          {
            "id": "artist",
            "name": "Artist",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/artist.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/artist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "astronaut",
            "name": "Astronaut",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/astronaut.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/astronaut.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "baker",
            "name": "Baker",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/baker.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/baker.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "barber",
            "name": "Barber",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/barber.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/barber.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "builder",
            "name": "Builder",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/builder.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/builder.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "carpenter",
            "name": "Carpenter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/carpenter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/carpenter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "chef",
            "name": "Chef",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/chef.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/chef.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "computer_programmer",
            "name": "Computer Programmer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/computer_programmer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/computer_programmer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "dentist",
            "name": "Dentist",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/dentist.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dentist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "doctor",
            "name": "Doctor",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/doctor.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/doctor.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "driver",
            "name": "Driver",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/driver.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/driver.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "engineer",
            "name": "Engineer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/engineer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/engineer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "farmer",
            "name": "Farmer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/farmer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/farmer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "firefighter",
            "name": "Firefighter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/firefighter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/firefighter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "fisherman",
            "name": "Fisherman",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/fisherman.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/fisherman.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "gardener",
            "name": "Gardener",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/gardener.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/gardener.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "librarian",
            "name": "Librarian",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/librarian.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/librarian.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mechanic",
            "name": "Mechanic",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/mechanic.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mechanic.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "musician",
            "name": "Musician",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/musician.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/musician.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nurse",
            "name": "Nurse",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/nurse.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/nurse.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "painter",
            "name": "Painter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/painter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/painter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "photographer",
            "name": "Photographer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/photographer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/photographer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "pilot",
            "name": "Pilot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/pilot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pilot.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "police_officer",
            "name": "Police Officer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/police_officer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/police_officer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "postman",
            "name": "Postman",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/postman.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/postman.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "scientist",
            "name": "Scientist",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/scientist.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scientist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopkeeper",
            "name": "Shopkeeper",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/shopkeeper.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shopkeeper.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tailor",
            "name": "Tailor",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/tailor.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tailor.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "teacher",
            "name": "Teacher",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/teacher.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/teacher.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "vet",
            "name": "Vet",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/occupations/vet.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/vet.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "places-around-us",
        "title": "Places Around Us",
        "collectionId": "people-places-experiences",
        "accentColor": "#D9CBEF",
        "bgColor": "#F5F0FB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/airport.webp",
        "items": [
          {
            "id": "airport",
            "name": "Airport",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/airport.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/airport.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bakery",
            "name": "Bakery",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/bakery.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bakery.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bank",
            "name": "Bank",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/bank.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bank.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "beach",
            "name": "Beach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/beach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beach.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "botanical_garden",
            "name": "Botanical Garden",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/botanical_garden.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/botanical_garden.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bus_station",
            "name": "Bus Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/bus_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bus_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "church",
            "name": "Church",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/church.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/church.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cinema",
            "name": "Cinema",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/cinema.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cinema.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "farm",
            "name": "Farm",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/farm.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/farm.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "fire_station",
            "name": "Fire Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/fire_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/fire_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hospital",
            "name": "Hospital",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/hospital.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hospital.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hotel",
            "name": "Hotel",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/hotel.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hotel.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "library",
            "name": "Library",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/library.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/library.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "market",
            "name": "Market",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/market.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/market.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mosque",
            "name": "Mosque",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/mosque.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mosque.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "museum",
            "name": "Museum",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/museum.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/museum.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "park",
            "name": "Park",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/park.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/park.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playground",
            "name": "Playground",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/playground.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/playground.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "police_station",
            "name": "Police Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/police_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/police_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "post_office",
            "name": "Post Office",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/post_office.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/post_office.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "railway_station",
            "name": "Railway Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/railway_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/railway_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "restaurant",
            "name": "Restaurant",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/restaurant.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/restaurant.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "school",
            "name": "School",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/school.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/school.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopping_centre",
            "name": "Shopping Centre",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/shopping_centre.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/shopping_centre.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "stadium",
            "name": "Stadium",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/stadium.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stadium.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "supermarket",
            "name": "Supermarket",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/supermarket.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/supermarket.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "swimming_pool",
            "name": "Swimming Pool",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/swimming_pool.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/swimming_pool.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "temple",
            "name": "Temple",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/temple.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/temple.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "zoo",
            "name": "Zoo",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/people-places-experiences/places-around-us/zoo.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/zoo.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          }
        ]
      }
    ]
  },
  {
    "id": "science-nature-concepts",
    "title": "Science, Nature and Concepts",
    "subtitle": "Colours, shapes, space, weather, landforms and technology",
    "accentColor": "#B9DDF0",
    "bgColor": "#EEF7FC",
    "borderColor": "#8BC4E3",
    "units": [
      {
        "id": "colours-shapes",
        "title": "Colours and Shapes",
        "collectionId": "science-nature-concepts",
        "accentColor": "#D9CBEF",
        "bgColor": "#F5F0FB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/black.png",
        "items": [
          {
            "id": "black",
            "name": "Black",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/black.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/black.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "blue",
            "name": "Blue",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/blue.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/blue.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "brown",
            "name": "Brown",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/brown.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/brown.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "checkerboard_pattern",
            "name": "Checkerboard Pattern",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/checkerboard_pattern.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/checkerboard_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "circle",
            "name": "Circle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/circle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/circle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cone",
            "name": "Cone",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/cone.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cone.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "crescent",
            "name": "Crescent",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/crescent.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/crescent.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cube",
            "name": "Cube",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/cube.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cube.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cylinder",
            "name": "Cylinder",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/cylinder.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cylinder.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "diamond",
            "name": "Diamond",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/diamond.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/diamond.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dotted_pattern",
            "name": "Dotted Pattern",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/dotted_pattern.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dotted_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "green",
            "name": "Green",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/green.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/green.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "grey",
            "name": "Grey",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/grey.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grey.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heart",
            "name": "Heart",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/heart.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/heart.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hexagon",
            "name": "Hexagon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/hexagon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hexagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "octagon",
            "name": "Octagon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/octagon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/octagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "orange",
            "name": "Orange",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/orange.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/orange.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "oval",
            "name": "Oval",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/oval.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/oval.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pentagon",
            "name": "Pentagon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/pentagon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pentagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pink",
            "name": "Pink",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/pink.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pink.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "purple",
            "name": "Purple",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/purple.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/purple.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pyramid",
            "name": "Pyramid",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/pyramid.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/pyramid.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rectangle",
            "name": "Rectangle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/rectangle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rectangle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "red",
            "name": "Red",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/red.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/red.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sphere",
            "name": "Sphere",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/sphere.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sphere.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "spiral",
            "name": "Spiral",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/spiral.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spiral.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "square",
            "name": "Square",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/square.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/square.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "star",
            "name": "Star",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/star.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/star.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "straight_line",
            "name": "Straight Line",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/straight_line.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/straight_line.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "striped_pattern",
            "name": "Striped Pattern",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/striped_pattern.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/striped_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "triangle",
            "name": "Triangle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/colours-shapes/triangle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/triangle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wavy_line",
            "name": "Wavy Line",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/wavy_line.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wavy_line.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "white",
            "name": "White",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/white.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/white.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "yellow",
            "name": "Yellow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/yellow.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/yellow.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "zigzag",
            "name": "Zigzag",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/colours-shapes/zigzag.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/zigzag.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "sun-moon-earth",
        "title": "Sun, Moon and Earth",
        "collectionId": "science-nature-concepts",
        "accentColor": "#FFD978",
        "bgColor": "#FFF4DB",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/asteroid.webp",
        "items": [
          {
            "id": "asteroid",
            "name": "Asteroid",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/asteroid.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/asteroid.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "astronaut",
            "name": "Astronaut",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/astronaut.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/astronaut.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "black_hole",
            "name": "Black Hole",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/black_hole.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/black_hole.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "comet",
            "name": "Comet",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/comet.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/comet.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "constellation",
            "name": "Constellation",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/constellation.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/constellation.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "earth",
            "name": "Earth",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/earth.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/earth.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "galaxy",
            "name": "Galaxy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/galaxy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/galaxy.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "jupiter",
            "name": "Jupiter",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/jupiter.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/jupiter.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lunar_rover",
            "name": "Lunar Rover",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/lunar_rover.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lunar_rover.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mars",
            "name": "Mars",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/mars.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mars.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mercury",
            "name": "Mercury",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/mercury.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mercury.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "meteor",
            "name": "Meteor",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/meteor.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/meteor.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "milky_way",
            "name": "Milky Way",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/milky_way.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/milky_way.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "moon",
            "name": "Moon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/moon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/moon.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "neptune",
            "name": "Neptune",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/neptune.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/neptune.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rocket",
            "name": "Rocket",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/rocket.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rocket.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "saturn",
            "name": "Saturn",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/saturn.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/saturn.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "space_station",
            "name": "Space Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/space_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/space_station.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "spacecraft",
            "name": "Spacecraft",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/spacecraft.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/spacecraft.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "stars",
            "name": "Stars",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/stars.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stars.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sun",
            "name": "Sun",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/sun.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sun.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "telescope",
            "name": "Telescope",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/telescope.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/telescope.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "uranus",
            "name": "Uranus",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/uranus.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/uranus.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "venus",
            "name": "Venus",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/sun-moon-earth/venus.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/venus.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "weather",
        "title": "Weather",
        "collectionId": "science-nature-concepts",
        "accentColor": "#B9DDF0",
        "bgColor": "#EEF7FC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/weather/cloudy.png",
        "items": [
          {
            "id": "cloudy",
            "name": "Cloudy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/science-nature-concepts/weather/cloudy.png",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cloudy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dew",
            "name": "Dew",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/dew.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dew.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "drizzle",
            "name": "Drizzle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/drizzle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/drizzle.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "foggy",
            "name": "Foggy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/foggy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/foggy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "frost",
            "name": "Frost",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/frost.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/frost.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hail",
            "name": "Hail",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/hail.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hail.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heat",
            "name": "Heat",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/heat.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/heat.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heavy_rain",
            "name": "Heavy Rain",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/heavy_rain.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/heavy_rain.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hurricane",
            "name": "Hurricane",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/hurricane.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hurricane.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lightning",
            "name": "Lightning",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/lightning.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lightning.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainbow",
            "name": "Rainbow",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/rainbow.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rainbow.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainy",
            "name": "Rainy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/rainy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rainy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "snowy",
            "name": "Snowy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/snowy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/snowy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "stormy",
            "name": "Stormy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/stormy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/stormy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sunny",
            "name": "Sunny",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/sunny.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/sunny.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "thermometer",
            "name": "Thermometer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/thermometer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/thermometer.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "thunderstorm",
            "name": "Thunderstorm",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/thunderstorm.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/thunderstorm.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tornado",
            "name": "Tornado",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/tornado.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tornado.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "weather_forecast",
            "name": "Weather Forecast",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/weather_forecast.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/weather_forecast.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "windy",
            "name": "Windy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/weather/windy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/windy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "forest-ocean",
        "title": "Forest and Ocean",
        "collectionId": "science-nature-concepts",
        "accentColor": "#A9C9A5",
        "bgColor": "#F0F7EF",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/air_pollution.webp",
        "items": [
          {
            "id": "air_pollution",
            "name": "Air Pollution",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/air_pollution.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/air_pollution.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "clean_environment",
            "name": "Clean Environment",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/clean_environment.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/clean_environment.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "composting",
            "name": "Composting",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/composting.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/composting.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "coral_reef",
            "name": "Coral Reef",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/coral_reef.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/coral_reef.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "deforestation",
            "name": "Deforestation",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/deforestation.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/deforestation.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "desert",
            "name": "Desert",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/desert.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/desert.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "earth_protection",
            "name": "Earth Protection",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/earth_protection.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/earth_protection.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "forest",
            "name": "Forest",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/forest.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/forest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "grassland",
            "name": "Grassland",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/grassland.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/grassland.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lake",
            "name": "Lake",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/lake.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/lake.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mangrove",
            "name": "Mangrove",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/mangrove.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mangrove.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mountain_forest",
            "name": "Mountain Forest",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/mountain_forest.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mountain_forest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "ocean",
            "name": "Ocean",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/ocean.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ocean.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainforest",
            "name": "Rainforest",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/rainforest.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/rainforest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "recycling",
            "name": "Recycling",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/recycling.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/recycling.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "reusable_bottle",
            "name": "Reusable Bottle",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/reusable_bottle.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/reusable_bottle.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "river",
            "name": "River",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/river.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/river.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "solar_energy",
            "name": "Solar Energy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/solar_energy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/solar_energy.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tree_planting",
            "name": "Tree Planting",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/tree_planting.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tree_planting.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "water_pollution",
            "name": "Water Pollution",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/water_pollution.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/water_pollution.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "waterfall",
            "name": "Waterfall",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/waterfall.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/waterfall.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wetland",
            "name": "Wetland",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/wetland.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wetland.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wildlife_protection",
            "name": "Wildlife Protection",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/wildlife_protection.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wildlife_protection.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wind_energy",
            "name": "Wind Energy",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/forest-ocean/wind_energy.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/wind_energy.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "rivers-mountains",
        "title": "Rivers and Mountains",
        "collectionId": "science-nature-concepts",
        "accentColor": "#76BDB5",
        "bgColor": "#EEF8F6",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/bay.webp",
        "items": [
          {
            "id": "bay",
            "name": "Bay",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/bay.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/bay.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "beach",
            "name": "Beach",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/beach.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/beach.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "canyon",
            "name": "Canyon",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/canyon.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/canyon.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cave",
            "name": "Cave",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/cave.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cave.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cliff",
            "name": "Cliff",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/cliff.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/cliff.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "coastline",
            "name": "Coastline",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/coastline.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/coastline.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "delta",
            "name": "Delta",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/delta.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/delta.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dune",
            "name": "Dune",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/dune.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/dune.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "glacier",
            "name": "Glacier",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/glacier.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/glacier.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hill",
            "name": "Hill",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/hill.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/hill.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "island",
            "name": "Island",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/island.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/island.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mountain",
            "name": "Mountain",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/mountain.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/mountain.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "ocean_trench",
            "name": "Ocean Trench",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/ocean_trench.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/ocean_trench.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "peninsula",
            "name": "Peninsula",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/peninsula.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/peninsula.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "plain",
            "name": "Plain",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/plain.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/plain.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "plateau",
            "name": "Plateau",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/plateau.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/plateau.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "riverbank",
            "name": "Riverbank",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/riverbank.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/riverbank.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "valley",
            "name": "Valley",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/valley.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/valley.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "volcano",
            "name": "Volcano",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/volcano.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/volcano.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "waterfall",
            "name": "Waterfall",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/rivers-mountains/waterfall.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/waterfall.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      },
      {
        "id": "basic-technology",
        "title": "Basic Technology",
        "collectionId": "science-nature-concepts",
        "accentColor": "#F28B55",
        "bgColor": "#FEF3EC",
        "coverImage": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/camera.webp",
        "items": [
          {
            "id": "camera",
            "name": "Camera",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/camera.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/camera.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "charging_station",
            "name": "Charging Station",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/charging_station.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/charging_station.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "digital_clock",
            "name": "Digital Clock",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/digital_clock.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/digital_clock.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "drone",
            "name": "Drone",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/drone.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/drone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "electric_car",
            "name": "Electric Car",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/electric_car.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/electric_car.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "headphones",
            "name": "Headphones",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/headphones.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/headphones.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "microphone",
            "name": "Microphone",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/microphone.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/microphone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "printer",
            "name": "Printer",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/printer.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/printer.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "projector",
            "name": "Projector",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/projector.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/projector.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "robot",
            "name": "Robot",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/robot.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/robot.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "satellite",
            "name": "Satellite",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/satellite.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/satellite.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "scanner",
            "name": "Scanner",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/scanner.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/scanner.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smart_home",
            "name": "Smart Home",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/smart_home.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/smart_home.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smartphone",
            "name": "Smartphone",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/smartphone.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/smartphone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smartwatch",
            "name": "Smartwatch",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/smartwatch.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/smartwatch.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "solar_powered_device",
            "name": "Solar Powered Device",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/solar_powered_device.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/solar_powered_device.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "speaker",
            "name": "Speaker",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/speaker.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/speaker.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tablet",
            "name": "Tablet",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/tablet.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/tablet.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "television",
            "name": "Television",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/television.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/television.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "virtual_reality_headset",
            "name": "Virtual Reality Headset",
            "image": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary-clean/level-1/science-nature-concepts/basic-technology/virtual_reality_headset.webp",
            "audio": "https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/audio/words/virtual_reality_headset.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          }
        ]
      }
    ]
  }
];

export const LEVEL1_UNITS: Level1Unit[] = LEVEL1_COLLECTIONS.flatMap((c) => c.units);

export const LEVEL1_ALL_ITEMS: Level1VocabItem[] = LEVEL1_UNITS.flatMap((u) => u.items);
