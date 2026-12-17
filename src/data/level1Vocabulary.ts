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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/fruits/apple.png",
        "items": [
          {
            "id": "apple",
            "name": "Apple",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/apple.png",
            "audio": "/audio/level-1/words/apple.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "apricot",
            "name": "Apricot",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/apricot.png",
            "audio": "/audio/level-1/words/apricot.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "avocado",
            "name": "Avocado",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/avocado.png",
            "audio": "/audio/level-1/words/avocado.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "banana",
            "name": "Banana",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/banana.png",
            "audio": "/audio/level-1/words/banana.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "blueberry",
            "name": "Blueberry",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/blueberry.png",
            "audio": "/audio/level-1/words/blueberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cherry",
            "name": "Cherry",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/cherry.png",
            "audio": "/audio/level-1/words/cherry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "coconut",
            "name": "Coconut",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/coconut.png",
            "audio": "/audio/level-1/words/coconut.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dragon_fruit",
            "name": "Dragon Fruit",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/dragon_fruit.png",
            "audio": "/audio/level-1/words/dragon_fruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "durian",
            "name": "Durian",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/durian.png",
            "audio": "/audio/level-1/words/durian.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fig",
            "name": "Fig",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/fig.png",
            "audio": "/audio/level-1/words/fig.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "grapes",
            "name": "Grapes",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/grapes.png",
            "audio": "/audio/level-1/words/grapes.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "guava",
            "name": "Guava",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/guava.png",
            "audio": "/audio/level-1/words/guava.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jackfruit",
            "name": "Jackfruit",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/jackfruit.png",
            "audio": "/audio/level-1/words/jackfruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kiwi",
            "name": "Kiwi",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/kiwi.png",
            "audio": "/audio/level-1/words/kiwi.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lemon",
            "name": "Lemon",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/lemon.png",
            "audio": "/audio/level-1/words/lemon.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lychee",
            "name": "Lychee",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/lychee.png",
            "audio": "/audio/level-1/words/lychee.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mandarin",
            "name": "Mandarin",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/mandarin.png",
            "audio": "/audio/level-1/words/mandarin.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mango",
            "name": "Mango",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/mango.png",
            "audio": "/audio/level-1/words/mango.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "melon",
            "name": "Melon",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/melon.png",
            "audio": "/audio/level-1/words/melon.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "orange",
            "name": "Orange",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/orange.png",
            "audio": "/audio/level-1/words/orange.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "papaya",
            "name": "Papaya",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/papaya.png",
            "audio": "/audio/level-1/words/papaya.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "passion_fruit",
            "name": "Passion Fruit",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/passion_fruit.png",
            "audio": "/audio/level-1/words/passion_fruit.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peach",
            "name": "Peach",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/peach.png",
            "audio": "/audio/level-1/words/peach.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pear",
            "name": "Pear",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/pear.png",
            "audio": "/audio/level-1/words/pear.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pineapple",
            "name": "Pineapple",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/pineapple.png",
            "audio": "/audio/level-1/words/pineapple.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "plum",
            "name": "Plum",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/plum.png",
            "audio": "/audio/level-1/words/plum.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pomegranate",
            "name": "Pomegranate",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/pomegranate.png",
            "audio": "/audio/level-1/words/pomegranate.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raspberry",
            "name": "Raspberry",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/raspberry.png",
            "audio": "/audio/level-1/words/raspberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "strawberry",
            "name": "Strawberry",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/strawberry.png",
            "audio": "/audio/level-1/words/strawberry.mp3",
            "category": "fruits",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "watermelon",
            "name": "Watermelon",
            "image": "/assets/vocabulary/level-1/objects-living-things/fruits/watermelon.png",
            "audio": "/audio/level-1/words/watermelon.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/animals/alligator.png",
        "items": [
          {
            "id": "alligator",
            "name": "Alligator",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/alligator.png",
            "audio": "/audio/level-1/words/alligator.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bat",
            "name": "Bat",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/bat.png",
            "audio": "/audio/level-1/words/bat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bear",
            "name": "Bear",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/bear.png",
            "audio": "/audio/level-1/words/bear.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beaver",
            "name": "Beaver",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/beaver.png",
            "audio": "/audio/level-1/words/beaver.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bison",
            "name": "Bison",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/bison.png",
            "audio": "/audio/level-1/words/bison.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "camel",
            "name": "Camel",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/camel.png",
            "audio": "/audio/level-1/words/camel.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cat",
            "name": "Cat",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/cat.png",
            "audio": "/audio/level-1/words/cat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chameleon",
            "name": "Chameleon",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/chameleon.png",
            "audio": "/audio/level-1/words/chameleon.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cheetah",
            "name": "Cheetah",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/cheetah.png",
            "audio": "/audio/level-1/words/cheetah.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chimpanzee",
            "name": "Chimpanzee",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/chimpanzee.png",
            "audio": "/audio/level-1/words/chimpanzee.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cow",
            "name": "Cow",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/cow.png",
            "audio": "/audio/level-1/words/cow.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crocodile",
            "name": "Crocodile",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/crocodile.png",
            "audio": "/audio/level-1/words/crocodile.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "deer",
            "name": "Deer",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/deer.png",
            "audio": "/audio/level-1/words/deer.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dog",
            "name": "Dog",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/dog.png",
            "audio": "/audio/level-1/words/dog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "donkey",
            "name": "Donkey",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/donkey.png",
            "audio": "/audio/level-1/words/donkey.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "elephant",
            "name": "Elephant",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/elephant.png",
            "audio": "/audio/level-1/words/elephant.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fox",
            "name": "Fox",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/fox.png",
            "audio": "/audio/level-1/words/fox.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "frog",
            "name": "Frog",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/frog.png",
            "audio": "/audio/level-1/words/frog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "giraffe",
            "name": "Giraffe",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/giraffe.png",
            "audio": "/audio/level-1/words/giraffe.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goat",
            "name": "Goat",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/goat.png",
            "audio": "/audio/level-1/words/goat.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "gorilla",
            "name": "Gorilla",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/gorilla.png",
            "audio": "/audio/level-1/words/gorilla.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hedgehog",
            "name": "Hedgehog",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/hedgehog.png",
            "audio": "/audio/level-1/words/hedgehog.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hippopotamus",
            "name": "Hippopotamus",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/hippopotamus.png",
            "audio": "/audio/level-1/words/hippopotamus.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "horse",
            "name": "Horse",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/horse.png",
            "audio": "/audio/level-1/words/horse.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hyena",
            "name": "Hyena",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/hyena.png",
            "audio": "/audio/level-1/words/hyena.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "iguana",
            "name": "Iguana",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/iguana.png",
            "audio": "/audio/level-1/words/iguana.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kangaroo",
            "name": "Kangaroo",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/kangaroo.png",
            "audio": "/audio/level-1/words/kangaroo.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "koala",
            "name": "Koala",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/koala.png",
            "audio": "/audio/level-1/words/koala.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "leopard",
            "name": "Leopard",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/leopard.png",
            "audio": "/audio/level-1/words/leopard.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lion",
            "name": "Lion",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/lion.png",
            "audio": "/audio/level-1/words/lion.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lizard",
            "name": "Lizard",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/lizard.png",
            "audio": "/audio/level-1/words/lizard.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "monkey",
            "name": "Monkey",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/monkey.png",
            "audio": "/audio/level-1/words/monkey.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "moose",
            "name": "Moose",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/moose.png",
            "audio": "/audio/level-1/words/moose.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "otter",
            "name": "Otter",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/otter.png",
            "audio": "/audio/level-1/words/otter.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "panda",
            "name": "Panda",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/panda.png",
            "audio": "/audio/level-1/words/panda.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pig",
            "name": "Pig",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/pig.png",
            "audio": "/audio/level-1/words/pig.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "polar_bear",
            "name": "Polar Bear",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/polar_bear.png",
            "audio": "/audio/level-1/words/polar_bear.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rabbit",
            "name": "Rabbit",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/rabbit.png",
            "audio": "/audio/level-1/words/rabbit.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raccoon",
            "name": "Raccoon",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/raccoon.png",
            "audio": "/audio/level-1/words/raccoon.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "reindeer",
            "name": "Reindeer",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/reindeer.png",
            "audio": "/audio/level-1/words/reindeer.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rhinoceros",
            "name": "Rhinoceros",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/rhinoceros.png",
            "audio": "/audio/level-1/words/rhinoceros.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sheep",
            "name": "Sheep",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/sheep.png",
            "audio": "/audio/level-1/words/sheep.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sloth",
            "name": "Sloth",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/sloth.png",
            "audio": "/audio/level-1/words/sloth.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "snake",
            "name": "Snake",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/snake.png",
            "audio": "/audio/level-1/words/snake.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "squirrel",
            "name": "Squirrel",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/squirrel.png",
            "audio": "/audio/level-1/words/squirrel.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tiger",
            "name": "Tiger",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/tiger.png",
            "audio": "/audio/level-1/words/tiger.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toad",
            "name": "Toad",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/toad.png",
            "audio": "/audio/level-1/words/toad.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turtle",
            "name": "Turtle",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/turtle.png",
            "audio": "/audio/level-1/words/turtle.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "wolf",
            "name": "Wolf",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/wolf.png",
            "audio": "/audio/level-1/words/wolf.mp3",
            "category": "animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "zebra",
            "name": "Zebra",
            "image": "/assets/vocabulary/level-1/objects-living-things/animals/zebra.png",
            "audio": "/audio/level-1/words/zebra.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/birds/canary.png",
        "items": [
          {
            "id": "canary",
            "name": "Canary",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/canary.png",
            "audio": "/audio/level-1/words/canary.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crane",
            "name": "Crane",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/crane.png",
            "audio": "/audio/level-1/words/crane.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crow",
            "name": "Crow",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/crow.png",
            "audio": "/audio/level-1/words/crow.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "duck",
            "name": "Duck",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/duck.png",
            "audio": "/audio/level-1/words/duck.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "eagle",
            "name": "Eagle",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/eagle.png",
            "audio": "/audio/level-1/words/eagle.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "falcon",
            "name": "Falcon",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/falcon.png",
            "audio": "/audio/level-1/words/falcon.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "flamingo",
            "name": "Flamingo",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/flamingo.png",
            "audio": "/audio/level-1/words/flamingo.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goose",
            "name": "Goose",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/goose.png",
            "audio": "/audio/level-1/words/goose.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hawk",
            "name": "Hawk",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/hawk.png",
            "audio": "/audio/level-1/words/hawk.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hen",
            "name": "Hen",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/hen.png",
            "audio": "/audio/level-1/words/hen.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "heron",
            "name": "Heron",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/heron.png",
            "audio": "/audio/level-1/words/heron.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hummingbird",
            "name": "Hummingbird",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/hummingbird.png",
            "audio": "/audio/level-1/words/hummingbird.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kingfisher",
            "name": "Kingfisher",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/kingfisher.png",
            "audio": "/audio/level-1/words/kingfisher.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "magpie",
            "name": "Magpie",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/magpie.png",
            "audio": "/audio/level-1/words/magpie.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "nightingale",
            "name": "Nightingale",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/nightingale.png",
            "audio": "/audio/level-1/words/nightingale.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ostrich",
            "name": "Ostrich",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/ostrich.png",
            "audio": "/audio/level-1/words/ostrich.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "owl",
            "name": "Owl",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/owl.png",
            "audio": "/audio/level-1/words/owl.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "parrot",
            "name": "Parrot",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/parrot.png",
            "audio": "/audio/level-1/words/parrot.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peacock",
            "name": "Peacock",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/peacock.png",
            "audio": "/audio/level-1/words/peacock.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pelican",
            "name": "Pelican",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/pelican.png",
            "audio": "/audio/level-1/words/pelican.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "penguin",
            "name": "Penguin",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/penguin.png",
            "audio": "/audio/level-1/words/penguin.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pigeon",
            "name": "Pigeon",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/pigeon.png",
            "audio": "/audio/level-1/words/pigeon.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "robin",
            "name": "Robin",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/robin.png",
            "audio": "/audio/level-1/words/robin.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rooster",
            "name": "Rooster",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/rooster.png",
            "audio": "/audio/level-1/words/rooster.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "seagull",
            "name": "Seagull",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/seagull.png",
            "audio": "/audio/level-1/words/seagull.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sparrow",
            "name": "Sparrow",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/sparrow.png",
            "audio": "/audio/level-1/words/sparrow.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "stork",
            "name": "Stork",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/stork.png",
            "audio": "/audio/level-1/words/stork.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "swan",
            "name": "Swan",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/swan.png",
            "audio": "/audio/level-1/words/swan.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turkey",
            "name": "Turkey",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/turkey.png",
            "audio": "/audio/level-1/words/turkey.mp3",
            "category": "birds",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "woodpecker",
            "name": "Woodpecker",
            "image": "/assets/vocabulary/level-1/objects-living-things/birds/woodpecker.png",
            "audio": "/audio/level-1/words/woodpecker.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/vegetables/asparagus.png",
        "items": [
          {
            "id": "asparagus",
            "name": "Asparagus",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/asparagus.png",
            "audio": "/audio/level-1/words/asparagus.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beans",
            "name": "Beans",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/beans.png",
            "audio": "/audio/level-1/words/beans.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beetroot",
            "name": "Beetroot",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/beetroot.png",
            "audio": "/audio/level-1/words/beetroot.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "brinjal",
            "name": "Brinjal",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/brinjal.png",
            "audio": "/audio/level-1/words/brinjal.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "broccoli",
            "name": "Broccoli",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/broccoli.png",
            "audio": "/audio/level-1/words/broccoli.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cabbage",
            "name": "Cabbage",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/cabbage.png",
            "audio": "/audio/level-1/words/cabbage.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "capsicum",
            "name": "Capsicum",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/capsicum.png",
            "audio": "/audio/level-1/words/capsicum.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "carrot",
            "name": "Carrot",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/carrot.png",
            "audio": "/audio/level-1/words/carrot.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cauliflower",
            "name": "Cauliflower",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/cauliflower.png",
            "audio": "/audio/level-1/words/cauliflower.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "celery",
            "name": "Celery",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/celery.png",
            "audio": "/audio/level-1/words/celery.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chilli",
            "name": "Chilli",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/chilli.png",
            "audio": "/audio/level-1/words/chilli.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "corn",
            "name": "Corn",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/corn.png",
            "audio": "/audio/level-1/words/corn.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cucumber",
            "name": "Cucumber",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/cucumber.png",
            "audio": "/audio/level-1/words/cucumber.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "garlic",
            "name": "Garlic",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/garlic.png",
            "audio": "/audio/level-1/words/garlic.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ginger",
            "name": "Ginger",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/ginger.png",
            "audio": "/audio/level-1/words/ginger.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "leek",
            "name": "Leek",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/leek.png",
            "audio": "/audio/level-1/words/leek.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lettuce",
            "name": "Lettuce",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/lettuce.png",
            "audio": "/audio/level-1/words/lettuce.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mushroom",
            "name": "Mushroom",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/mushroom.png",
            "audio": "/audio/level-1/words/mushroom.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "okra",
            "name": "Okra",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/okra.png",
            "audio": "/audio/level-1/words/okra.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "onion",
            "name": "Onion",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/onion.png",
            "audio": "/audio/level-1/words/onion.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "peas",
            "name": "Peas",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/peas.png",
            "audio": "/audio/level-1/words/peas.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "potato",
            "name": "Potato",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/potato.png",
            "audio": "/audio/level-1/words/potato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pumpkin",
            "name": "Pumpkin",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/pumpkin.png",
            "audio": "/audio/level-1/words/pumpkin.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "radish",
            "name": "Radish",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/radish.png",
            "audio": "/audio/level-1/words/radish.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spinach",
            "name": "Spinach",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/spinach.png",
            "audio": "/audio/level-1/words/spinach.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spring_onion",
            "name": "Spring Onion",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/spring_onion.png",
            "audio": "/audio/level-1/words/spring_onion.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sweet_potato",
            "name": "Sweet Potato",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/sweet_potato.png",
            "audio": "/audio/level-1/words/sweet_potato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tomato",
            "name": "Tomato",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/tomato.png",
            "audio": "/audio/level-1/words/tomato.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turnip",
            "name": "Turnip",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/turnip.png",
            "audio": "/audio/level-1/words/turnip.mp3",
            "category": "vegetables",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "zucchini",
            "name": "Zucchini",
            "image": "/assets/vocabulary/level-1/objects-living-things/vegetables/zucchini.png",
            "audio": "/audio/level-1/words/zucchini.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/farm-animals/camel.png",
        "items": [
          {
            "id": "camel",
            "name": "Camel",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/camel.png",
            "audio": "/audio/level-1/words/camel.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cat",
            "name": "Cat",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/cat.png",
            "audio": "/audio/level-1/words/cat.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cow",
            "name": "Cow",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/cow.png",
            "audio": "/audio/level-1/words/cow.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dog",
            "name": "Dog",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/dog.png",
            "audio": "/audio/level-1/words/dog.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "donkey",
            "name": "Donkey",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/donkey.png",
            "audio": "/audio/level-1/words/donkey.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "duck",
            "name": "Duck",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/duck.png",
            "audio": "/audio/level-1/words/duck.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goat",
            "name": "Goat",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/goat.png",
            "audio": "/audio/level-1/words/goat.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "goose",
            "name": "Goose",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/goose.png",
            "audio": "/audio/level-1/words/goose.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hen",
            "name": "Hen",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/hen.png",
            "audio": "/audio/level-1/words/hen.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "horse",
            "name": "Horse",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/horse.png",
            "audio": "/audio/level-1/words/horse.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pig",
            "name": "Pig",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/pig.png",
            "audio": "/audio/level-1/words/pig.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rabbit",
            "name": "Rabbit",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/rabbit.png",
            "audio": "/audio/level-1/words/rabbit.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rooster",
            "name": "Rooster",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/rooster.png",
            "audio": "/audio/level-1/words/rooster.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sheep",
            "name": "Sheep",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/sheep.png",
            "audio": "/audio/level-1/words/sheep.mp3",
            "category": "farm-animals",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "turkey",
            "name": "Turkey",
            "image": "/assets/vocabulary/level-1/objects-living-things/farm-animals/turkey.png",
            "audio": "/audio/level-1/words/turkey.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/toys/ball.png",
        "items": [
          {
            "id": "ball",
            "name": "Ball",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/ball.png",
            "audio": "/audio/level-1/words/ball.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "balloon",
            "name": "Balloon",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/balloon.png",
            "audio": "/audio/level-1/words/balloon.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "building_blocks",
            "name": "Building Blocks",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/building_blocks.png",
            "audio": "/audio/level-1/words/building_blocks.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "doll",
            "name": "Doll",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/doll.png",
            "audio": "/audio/level-1/words/doll.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "drum",
            "name": "Drum",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/drum.png",
            "audio": "/audio/level-1/words/drum.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "kite",
            "name": "Kite",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/kite.png",
            "audio": "/audio/level-1/words/kite.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "puzzle",
            "name": "Puzzle",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/puzzle.png",
            "audio": "/audio/level-1/words/puzzle.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "robot",
            "name": "Robot",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/robot.png",
            "audio": "/audio/level-1/words/robot.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spinning_top",
            "name": "Spinning Top",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/spinning_top.png",
            "audio": "/audio/level-1/words/spinning_top.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "teddy_bear",
            "name": "Teddy Bear",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/teddy_bear.png",
            "audio": "/audio/level-1/words/teddy_bear.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_boat",
            "name": "Toy Boat",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_boat.png",
            "audio": "/audio/level-1/words/toy_boat.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_camera",
            "name": "Toy Camera",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_camera.png",
            "audio": "/audio/level-1/words/toy_camera.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_car",
            "name": "Toy Car",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_car.png",
            "audio": "/audio/level-1/words/toy_car.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_castle",
            "name": "Toy Castle",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_castle.png",
            "audio": "/audio/level-1/words/toy_castle.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_dinosaur",
            "name": "Toy Dinosaur",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_dinosaur.png",
            "audio": "/audio/level-1/words/toy_dinosaur.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_guitar",
            "name": "Toy Guitar",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_guitar.png",
            "audio": "/audio/level-1/words/toy_guitar.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_helicopter",
            "name": "Toy Helicopter",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_helicopter.png",
            "audio": "/audio/level-1/words/toy_helicopter.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_horse",
            "name": "Toy Horse",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_horse.png",
            "audio": "/audio/level-1/words/toy_horse.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_kitchen_set",
            "name": "Toy Kitchen Set",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_kitchen_set.png",
            "audio": "/audio/level-1/words/toy_kitchen_set.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_plane",
            "name": "Toy Plane",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_plane.png",
            "audio": "/audio/level-1/words/toy_plane.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_rocket",
            "name": "Toy Rocket",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_rocket.png",
            "audio": "/audio/level-1/words/toy_rocket.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_telephone",
            "name": "Toy Telephone",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_telephone.png",
            "audio": "/audio/level-1/words/toy_telephone.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_train",
            "name": "Toy Train",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_train.png",
            "audio": "/audio/level-1/words/toy_train.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "toy_truck",
            "name": "Toy Truck",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/toy_truck.png",
            "audio": "/audio/level-1/words/toy_truck.mp3",
            "category": "toys",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "yo_yo",
            "name": "Yo Yo",
            "image": "/assets/vocabulary/level-1/objects-living-things/toys/yo_yo.png",
            "audio": "/audio/level-1/words/yo_yo.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/food-drinks/biscuits.png",
        "items": [
          {
            "id": "biscuits",
            "name": "Biscuits",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/biscuits.png",
            "audio": "/audio/level-1/words/biscuits.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bread",
            "name": "Bread",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/bread.png",
            "audio": "/audio/level-1/words/bread.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "burger",
            "name": "Burger",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/burger.png",
            "audio": "/audio/level-1/words/burger.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "butter",
            "name": "Butter",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/butter.png",
            "audio": "/audio/level-1/words/butter.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cake",
            "name": "Cake",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/cake.png",
            "audio": "/audio/level-1/words/cake.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cereal",
            "name": "Cereal",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/cereal.png",
            "audio": "/audio/level-1/words/cereal.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cheese",
            "name": "Cheese",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/cheese.png",
            "audio": "/audio/level-1/words/cheese.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chicken",
            "name": "Chicken",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/chicken.png",
            "audio": "/audio/level-1/words/chicken.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chocolate",
            "name": "Chocolate",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/chocolate.png",
            "audio": "/audio/level-1/words/chocolate.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "egg",
            "name": "Egg",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/egg.png",
            "audio": "/audio/level-1/words/egg.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "fish",
            "name": "Fish",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/fish.png",
            "audio": "/audio/level-1/words/fish.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "honey",
            "name": "Honey",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/honey.png",
            "audio": "/audio/level-1/words/honey.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ice_cream",
            "name": "Ice Cream",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/ice_cream.png",
            "audio": "/audio/level-1/words/ice_cream.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jam",
            "name": "Jam",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/jam.png",
            "audio": "/audio/level-1/words/jam.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "juice",
            "name": "Juice",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/juice.png",
            "audio": "/audio/level-1/words/juice.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "milk",
            "name": "Milk",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/milk.png",
            "audio": "/audio/level-1/words/milk.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "noodles",
            "name": "Noodles",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/noodles.png",
            "audio": "/audio/level-1/words/noodles.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pancake",
            "name": "Pancake",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/pancake.png",
            "audio": "/audio/level-1/words/pancake.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pasta",
            "name": "Pasta",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/pasta.png",
            "audio": "/audio/level-1/words/pasta.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pizza",
            "name": "Pizza",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/pizza.png",
            "audio": "/audio/level-1/words/pizza.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "popcorn",
            "name": "Popcorn",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/popcorn.png",
            "audio": "/audio/level-1/words/popcorn.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "porridge",
            "name": "Porridge",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/porridge.png",
            "audio": "/audio/level-1/words/porridge.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "rice",
            "name": "Rice",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/rice.png",
            "audio": "/audio/level-1/words/rice.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "salad",
            "name": "Salad",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/salad.png",
            "audio": "/audio/level-1/words/salad.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sandwich",
            "name": "Sandwich",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/sandwich.png",
            "audio": "/audio/level-1/words/sandwich.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sausage",
            "name": "Sausage",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/sausage.png",
            "audio": "/audio/level-1/words/sausage.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "soup",
            "name": "Soup",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/soup.png",
            "audio": "/audio/level-1/words/soup.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tea",
            "name": "Tea",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/tea.png",
            "audio": "/audio/level-1/words/tea.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "water",
            "name": "Water",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/water.png",
            "audio": "/audio/level-1/words/water.mp3",
            "category": "food-drinks",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "yogurt",
            "name": "Yogurt",
            "image": "/assets/vocabulary/level-1/objects-living-things/food-drinks/yogurt.png",
            "audio": "/audio/level-1/words/yogurt.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/clothing/belt.png",
        "items": [
          {
            "id": "belt",
            "name": "Belt",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/belt.png",
            "audio": "/audio/level-1/words/belt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "boots",
            "name": "Boots",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/boots.png",
            "audio": "/audio/level-1/words/boots.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cap",
            "name": "Cap",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/cap.png",
            "audio": "/audio/level-1/words/cap.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "coat",
            "name": "Coat",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/coat.png",
            "audio": "/audio/level-1/words/coat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dress",
            "name": "Dress",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/dress.png",
            "audio": "/audio/level-1/words/dress.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "gloves",
            "name": "Gloves",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/gloves.png",
            "audio": "/audio/level-1/words/gloves.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "hat",
            "name": "Hat",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/hat.png",
            "audio": "/audio/level-1/words/hat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "jacket",
            "name": "Jacket",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/jacket.png",
            "audio": "/audio/level-1/words/jacket.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pyjamas",
            "name": "Pyjamas",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/pyjamas.png",
            "audio": "/audio/level-1/words/pyjamas.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "raincoat",
            "name": "Raincoat",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/raincoat.png",
            "audio": "/audio/level-1/words/raincoat.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sandals",
            "name": "Sandals",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/sandals.png",
            "audio": "/audio/level-1/words/sandals.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scarf",
            "name": "Scarf",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/scarf.png",
            "audio": "/audio/level-1/words/scarf.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shirt",
            "name": "Shirt",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/shirt.png",
            "audio": "/audio/level-1/words/shirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shoes",
            "name": "Shoes",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/shoes.png",
            "audio": "/audio/level-1/words/shoes.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "shorts",
            "name": "Shorts",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/shorts.png",
            "audio": "/audio/level-1/words/shorts.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "skirt",
            "name": "Skirt",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/skirt.png",
            "audio": "/audio/level-1/words/skirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "slippers",
            "name": "Slippers",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/slippers.png",
            "audio": "/audio/level-1/words/slippers.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "socks",
            "name": "Socks",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/socks.png",
            "audio": "/audio/level-1/words/socks.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sunglasses",
            "name": "Sunglasses",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/sunglasses.png",
            "audio": "/audio/level-1/words/sunglasses.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sweater",
            "name": "Sweater",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/sweater.png",
            "audio": "/audio/level-1/words/sweater.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "t_shirt",
            "name": "T Shirt",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/t_shirt.png",
            "audio": "/audio/level-1/words/t_shirt.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "tie",
            "name": "Tie",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/tie.png",
            "audio": "/audio/level-1/words/tie.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "trousers",
            "name": "Trousers",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/trousers.png",
            "audio": "/audio/level-1/words/trousers.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "uniform",
            "name": "Uniform",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/uniform.png",
            "audio": "/audio/level-1/words/uniform.mp3",
            "category": "clothing",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "watch",
            "name": "Watch",
            "image": "/assets/vocabulary/level-1/objects-living-things/clothing/watch.png",
            "audio": "/audio/level-1/words/watch.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/school-objects/blackboard.png",
        "items": [
          {
            "id": "blackboard",
            "name": "Blackboard",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/blackboard.png",
            "audio": "/audio/level-1/words/blackboard.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "book",
            "name": "Book",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/book.png",
            "audio": "/audio/level-1/words/book.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "calculator",
            "name": "Calculator",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/calculator.png",
            "audio": "/audio/level-1/words/calculator.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "chair",
            "name": "Chair",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/chair.png",
            "audio": "/audio/level-1/words/chair.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "colour_pencils",
            "name": "Colour Pencils",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/colour_pencils.png",
            "audio": "/audio/level-1/words/colour_pencils.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "compass",
            "name": "Compass",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/compass.png",
            "audio": "/audio/level-1/words/compass.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "crayon",
            "name": "Crayon",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/crayon.png",
            "audio": "/audio/level-1/words/crayon.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "desk",
            "name": "Desk",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/desk.png",
            "audio": "/audio/level-1/words/desk.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "eraser",
            "name": "Eraser",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/eraser.png",
            "audio": "/audio/level-1/words/eraser.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "globe",
            "name": "Globe",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/globe.png",
            "audio": "/audio/level-1/words/globe.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "glue",
            "name": "Glue",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/glue.png",
            "audio": "/audio/level-1/words/glue.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "lunch_box",
            "name": "Lunch Box",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/lunch_box.png",
            "audio": "/audio/level-1/words/lunch_box.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "notebook",
            "name": "Notebook",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/notebook.png",
            "audio": "/audio/level-1/words/notebook.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "paint_palette",
            "name": "Paint Palette",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/paint_palette.png",
            "audio": "/audio/level-1/words/paint_palette.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "paintbrush",
            "name": "Paintbrush",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/paintbrush.png",
            "audio": "/audio/level-1/words/paintbrush.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pen",
            "name": "Pen",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/pen.png",
            "audio": "/audio/level-1/words/pen.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pencil",
            "name": "Pencil",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/pencil.png",
            "audio": "/audio/level-1/words/pencil.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "pencil_case",
            "name": "Pencil Case",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/pencil_case.png",
            "audio": "/audio/level-1/words/pencil_case.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "protractor",
            "name": "Protractor",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/protractor.png",
            "audio": "/audio/level-1/words/protractor.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ruler",
            "name": "Ruler",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/ruler.png",
            "audio": "/audio/level-1/words/ruler.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "school_bag",
            "name": "School Bag",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/school_bag.png",
            "audio": "/audio/level-1/words/school_bag.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "school_bell",
            "name": "School Bell",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/school_bell.png",
            "audio": "/audio/level-1/words/school_bell.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scissors",
            "name": "Scissors",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/scissors.png",
            "audio": "/audio/level-1/words/scissors.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "sharpener",
            "name": "Sharpener",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/sharpener.png",
            "audio": "/audio/level-1/words/sharpener.mp3",
            "category": "school-objects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "water_bottle",
            "name": "Water Bottle",
            "image": "/assets/vocabulary/level-1/objects-living-things/school-objects/water_bottle.png",
            "audio": "/audio/level-1/words/water_bottle.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/objects-living-things/insects/ant.png",
        "items": [
          {
            "id": "ant",
            "name": "Ant",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/ant.png",
            "audio": "/audio/level-1/words/ant.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "bee",
            "name": "Bee",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/bee.png",
            "audio": "/audio/level-1/words/bee.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "beetle",
            "name": "Beetle",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/beetle.png",
            "audio": "/audio/level-1/words/beetle.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "butterfly",
            "name": "Butterfly",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/butterfly.png",
            "audio": "/audio/level-1/words/butterfly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "caterpillar",
            "name": "Caterpillar",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/caterpillar.png",
            "audio": "/audio/level-1/words/caterpillar.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "centipede",
            "name": "Centipede",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/centipede.png",
            "audio": "/audio/level-1/words/centipede.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cockroach",
            "name": "Cockroach",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/cockroach.png",
            "audio": "/audio/level-1/words/cockroach.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "cricket",
            "name": "Cricket",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/cricket.png",
            "audio": "/audio/level-1/words/cricket.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "dragonfly",
            "name": "Dragonfly",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/dragonfly.png",
            "audio": "/audio/level-1/words/dragonfly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "earthworm",
            "name": "Earthworm",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/earthworm.png",
            "audio": "/audio/level-1/words/earthworm.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "firefly",
            "name": "Firefly",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/firefly.png",
            "audio": "/audio/level-1/words/firefly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "grasshopper",
            "name": "Grasshopper",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/grasshopper.png",
            "audio": "/audio/level-1/words/grasshopper.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "housefly",
            "name": "Housefly",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/housefly.png",
            "audio": "/audio/level-1/words/housefly.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "ladybird",
            "name": "Ladybird",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/ladybird.png",
            "audio": "/audio/level-1/words/ladybird.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "millipede",
            "name": "Millipede",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/millipede.png",
            "audio": "/audio/level-1/words/millipede.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "mosquito",
            "name": "Mosquito",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/mosquito.png",
            "audio": "/audio/level-1/words/mosquito.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "moth",
            "name": "Moth",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/moth.png",
            "audio": "/audio/level-1/words/moth.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "praying_mantis",
            "name": "Praying Mantis",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/praying_mantis.png",
            "audio": "/audio/level-1/words/praying_mantis.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "scorpion",
            "name": "Scorpion",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/scorpion.png",
            "audio": "/audio/level-1/words/scorpion.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "snail",
            "name": "Snail",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/snail.png",
            "audio": "/audio/level-1/words/snail.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "spider",
            "name": "Spider",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/spider.png",
            "audio": "/audio/level-1/words/spider.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "stick_insect",
            "name": "Stick Insect",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/stick_insect.png",
            "audio": "/audio/level-1/words/stick_insect.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "termite",
            "name": "Termite",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/termite.png",
            "audio": "/audio/level-1/words/termite.mp3",
            "category": "insects",
            "collectionId": "objects-living-things",
            "ageGroup": "5-6"
          },
          {
            "id": "wasp",
            "name": "Wasp",
            "image": "/assets/vocabulary/level-1/objects-living-things/insects/wasp.png",
            "audio": "/audio/level-1/words/wasp.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/family-members/aunt.png",
        "items": [
          {
            "id": "aunt",
            "name": "Aunt",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/aunt.png",
            "audio": "/audio/level-1/words/aunt.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "baby",
            "name": "Baby",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/baby.png",
            "audio": "/audio/level-1/words/baby.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "brother",
            "name": "Brother",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/brother.png",
            "audio": "/audio/level-1/words/brother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "children",
            "name": "Children",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/children.png",
            "audio": "/audio/level-1/words/children.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cousin",
            "name": "Cousin",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/cousin.png",
            "audio": "/audio/level-1/words/cousin.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "family",
            "name": "Family",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/family.png",
            "audio": "/audio/level-1/words/family.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "father",
            "name": "Father",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/father.png",
            "audio": "/audio/level-1/words/father.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandfather",
            "name": "Grandfather",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/grandfather.png",
            "audio": "/audio/level-1/words/grandfather.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandmother",
            "name": "Grandmother",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/grandmother.png",
            "audio": "/audio/level-1/words/grandmother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grandparents",
            "name": "Grandparents",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/grandparents.png",
            "audio": "/audio/level-1/words/grandparents.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mother",
            "name": "Mother",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/mother.png",
            "audio": "/audio/level-1/words/mother.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "parents",
            "name": "Parents",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/parents.png",
            "audio": "/audio/level-1/words/parents.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sister",
            "name": "Sister",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/sister.png",
            "audio": "/audio/level-1/words/sister.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "twins",
            "name": "Twins",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/twins.png",
            "audio": "/audio/level-1/words/twins.mp3",
            "category": "family-members",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "uncle",
            "name": "Uncle",
            "image": "/assets/vocabulary/level-1/people-places-experiences/family-members/uncle.png",
            "audio": "/audio/level-1/words/uncle.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/body-parts/arm.png",
        "items": [
          {
            "id": "arm",
            "name": "Arm",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/arm.png",
            "audio": "/audio/level-1/words/arm.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "back",
            "name": "Back",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/back.png",
            "audio": "/audio/level-1/words/back.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bones",
            "name": "Bones",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/bones.png",
            "audio": "/audio/level-1/words/bones.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "brain",
            "name": "Brain",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/brain.png",
            "audio": "/audio/level-1/words/brain.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "chest",
            "name": "Chest",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/chest.png",
            "audio": "/audio/level-1/words/chest.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "ear",
            "name": "Ear",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/ear.png",
            "audio": "/audio/level-1/words/ear.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "elbow",
            "name": "Elbow",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/elbow.png",
            "audio": "/audio/level-1/words/elbow.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "eye",
            "name": "Eye",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/eye.png",
            "audio": "/audio/level-1/words/eye.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "face",
            "name": "Face",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/face.png",
            "audio": "/audio/level-1/words/face.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "finger",
            "name": "Finger",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/finger.png",
            "audio": "/audio/level-1/words/finger.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "foot",
            "name": "Foot",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/foot.png",
            "audio": "/audio/level-1/words/foot.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hair",
            "name": "Hair",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/hair.png",
            "audio": "/audio/level-1/words/hair.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hand",
            "name": "Hand",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/hand.png",
            "audio": "/audio/level-1/words/hand.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "head",
            "name": "Head",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/head.png",
            "audio": "/audio/level-1/words/head.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "heart",
            "name": "Heart",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/heart.png",
            "audio": "/audio/level-1/words/heart.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "knee",
            "name": "Knee",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/knee.png",
            "audio": "/audio/level-1/words/knee.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "leg",
            "name": "Leg",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/leg.png",
            "audio": "/audio/level-1/words/leg.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "lungs",
            "name": "Lungs",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/lungs.png",
            "audio": "/audio/level-1/words/lungs.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mouth",
            "name": "Mouth",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/mouth.png",
            "audio": "/audio/level-1/words/mouth.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "muscles",
            "name": "Muscles",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/muscles.png",
            "audio": "/audio/level-1/words/muscles.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "neck",
            "name": "Neck",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/neck.png",
            "audio": "/audio/level-1/words/neck.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nose",
            "name": "Nose",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/nose.png",
            "audio": "/audio/level-1/words/nose.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shoulder",
            "name": "Shoulder",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/shoulder.png",
            "audio": "/audio/level-1/words/shoulder.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "skin",
            "name": "Skin",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/skin.png",
            "audio": "/audio/level-1/words/skin.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "stomach",
            "name": "Stomach",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/stomach.png",
            "audio": "/audio/level-1/words/stomach.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "teeth",
            "name": "Teeth",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/teeth.png",
            "audio": "/audio/level-1/words/teeth.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "thumb",
            "name": "Thumb",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/thumb.png",
            "audio": "/audio/level-1/words/thumb.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "toe",
            "name": "Toe",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/toe.png",
            "audio": "/audio/level-1/words/toe.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tongue",
            "name": "Tongue",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/tongue.png",
            "audio": "/audio/level-1/words/tongue.mp3",
            "category": "body-parts",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "wrist",
            "name": "Wrist",
            "image": "/assets/vocabulary/level-1/people-places-experiences/body-parts/wrist.png",
            "audio": "/audio/level-1/words/wrist.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/emotions/angry.png",
        "items": [
          {
            "id": "angry",
            "name": "Angry",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/angry.png",
            "audio": "/audio/level-1/words/angry.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bored",
            "name": "Bored",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/bored.png",
            "audio": "/audio/level-1/words/bored.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "calm",
            "name": "Calm",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/calm.png",
            "audio": "/audio/level-1/words/calm.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "confused",
            "name": "Confused",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/confused.png",
            "audio": "/audio/level-1/words/confused.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "curious",
            "name": "Curious",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/curious.png",
            "audio": "/audio/level-1/words/curious.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "disappointed",
            "name": "Disappointed",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/disappointed.png",
            "audio": "/audio/level-1/words/disappointed.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "excited",
            "name": "Excited",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/excited.png",
            "audio": "/audio/level-1/words/excited.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "grateful",
            "name": "Grateful",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/grateful.png",
            "audio": "/audio/level-1/words/grateful.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "happy",
            "name": "Happy",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/happy.png",
            "audio": "/audio/level-1/words/happy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "jealous",
            "name": "Jealous",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/jealous.png",
            "audio": "/audio/level-1/words/jealous.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "lonely",
            "name": "Lonely",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/lonely.png",
            "audio": "/audio/level-1/words/lonely.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nervous",
            "name": "Nervous",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/nervous.png",
            "audio": "/audio/level-1/words/nervous.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "proud",
            "name": "Proud",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/proud.png",
            "audio": "/audio/level-1/words/proud.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sad",
            "name": "Sad",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/sad.png",
            "audio": "/audio/level-1/words/sad.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "scared",
            "name": "Scared",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/scared.png",
            "audio": "/audio/level-1/words/scared.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shy",
            "name": "Shy",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/shy.png",
            "audio": "/audio/level-1/words/shy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sleepy",
            "name": "Sleepy",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/sleepy.png",
            "audio": "/audio/level-1/words/sleepy.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "surprised",
            "name": "Surprised",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/surprised.png",
            "audio": "/audio/level-1/words/surprised.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tired",
            "name": "Tired",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/tired.png",
            "audio": "/audio/level-1/words/tired.mp3",
            "category": "emotions",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "worried",
            "name": "Worried",
            "image": "/assets/vocabulary/level-1/people-places-experiences/emotions/worried.png",
            "audio": "/audio/level-1/words/worried.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/brushing_teeth.png",
        "items": [
          {
            "id": "brushing_teeth",
            "name": "Brushing Teeth",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/brushing_teeth.png",
            "audio": "/audio/level-1/words/brushing_teeth.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cleaning",
            "name": "Cleaning",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/cleaning.png",
            "audio": "/audio/level-1/words/cleaning.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cooking",
            "name": "Cooking",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/cooking.png",
            "audio": "/audio/level-1/words/cooking.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "doing_homework",
            "name": "Doing Homework",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/doing_homework.png",
            "audio": "/audio/level-1/words/doing_homework.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "drawing",
            "name": "Drawing",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/drawing.png",
            "audio": "/audio/level-1/words/drawing.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "eating_breakfast",
            "name": "Eating Breakfast",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/eating_breakfast.png",
            "audio": "/audio/level-1/words/eating_breakfast.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "gardening",
            "name": "Gardening",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/gardening.png",
            "audio": "/audio/level-1/words/gardening.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "getting_dressed",
            "name": "Getting Dressed",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/getting_dressed.png",
            "audio": "/audio/level-1/words/getting_dressed.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "going_to_school",
            "name": "Going To School",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/going_to_school.png",
            "audio": "/audio/level-1/words/going_to_school.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "helping_others",
            "name": "Helping Others",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/helping_others.png",
            "audio": "/audio/level-1/words/helping_others.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "listening_to_music",
            "name": "Listening To Music",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/listening_to_music.png",
            "audio": "/audio/level-1/words/listening_to_music.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playing",
            "name": "Playing",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/playing.png",
            "audio": "/audio/level-1/words/playing.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playing_with_friends",
            "name": "Playing With Friends",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/playing_with_friends.png",
            "audio": "/audio/level-1/words/playing_with_friends.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "reading",
            "name": "Reading",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/reading.png",
            "audio": "/audio/level-1/words/reading.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "riding_a_bicycle",
            "name": "Riding A Bicycle",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/riding_a_bicycle.png",
            "audio": "/audio/level-1/words/riding_a_bicycle.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "running",
            "name": "Running",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/running.png",
            "audio": "/audio/level-1/words/running.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopping",
            "name": "Shopping",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/shopping.png",
            "audio": "/audio/level-1/words/shopping.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "sleeping",
            "name": "Sleeping",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/sleeping.png",
            "audio": "/audio/level-1/words/sleeping.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "swimming",
            "name": "Swimming",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/swimming.png",
            "audio": "/audio/level-1/words/swimming.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "taking_a_bath",
            "name": "Taking A Bath",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/taking_a_bath.png",
            "audio": "/audio/level-1/words/taking_a_bath.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "waking_up",
            "name": "Waking Up",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/waking_up.png",
            "audio": "/audio/level-1/words/waking_up.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "walking",
            "name": "Walking",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/walking.png",
            "audio": "/audio/level-1/words/walking.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "washing_face",
            "name": "Washing Face",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/washing_face.png",
            "audio": "/audio/level-1/words/washing_face.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "watching_television",
            "name": "Watching Television",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/watching_television.png",
            "audio": "/audio/level-1/words/watching_television.mp3",
            "category": "daily-activities",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "writing",
            "name": "Writing",
            "image": "/assets/vocabulary/level-1/people-places-experiences/daily-activities/writing.png",
            "audio": "/audio/level-1/words/writing.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/occupations/artist.png",
        "items": [
          {
            "id": "artist",
            "name": "Artist",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/artist.png",
            "audio": "/audio/level-1/words/artist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "astronaut",
            "name": "Astronaut",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/astronaut.png",
            "audio": "/audio/level-1/words/astronaut.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "baker",
            "name": "Baker",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/baker.png",
            "audio": "/audio/level-1/words/baker.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "barber",
            "name": "Barber",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/barber.png",
            "audio": "/audio/level-1/words/barber.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "builder",
            "name": "Builder",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/builder.png",
            "audio": "/audio/level-1/words/builder.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "carpenter",
            "name": "Carpenter",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/carpenter.png",
            "audio": "/audio/level-1/words/carpenter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "chef",
            "name": "Chef",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/chef.png",
            "audio": "/audio/level-1/words/chef.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "computer_programmer",
            "name": "Computer Programmer",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/computer_programmer.png",
            "audio": "/audio/level-1/words/computer_programmer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "dentist",
            "name": "Dentist",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/dentist.png",
            "audio": "/audio/level-1/words/dentist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "doctor",
            "name": "Doctor",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/doctor.png",
            "audio": "/audio/level-1/words/doctor.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "driver",
            "name": "Driver",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/driver.png",
            "audio": "/audio/level-1/words/driver.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "engineer",
            "name": "Engineer",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/engineer.png",
            "audio": "/audio/level-1/words/engineer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "farmer",
            "name": "Farmer",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/farmer.png",
            "audio": "/audio/level-1/words/farmer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "firefighter",
            "name": "Firefighter",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/firefighter.png",
            "audio": "/audio/level-1/words/firefighter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "fisherman",
            "name": "Fisherman",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/fisherman.png",
            "audio": "/audio/level-1/words/fisherman.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "gardener",
            "name": "Gardener",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/gardener.png",
            "audio": "/audio/level-1/words/gardener.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "librarian",
            "name": "Librarian",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/librarian.png",
            "audio": "/audio/level-1/words/librarian.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mechanic",
            "name": "Mechanic",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/mechanic.png",
            "audio": "/audio/level-1/words/mechanic.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "musician",
            "name": "Musician",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/musician.png",
            "audio": "/audio/level-1/words/musician.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "nurse",
            "name": "Nurse",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/nurse.png",
            "audio": "/audio/level-1/words/nurse.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "painter",
            "name": "Painter",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/painter.png",
            "audio": "/audio/level-1/words/painter.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "photographer",
            "name": "Photographer",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/photographer.png",
            "audio": "/audio/level-1/words/photographer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "pilot",
            "name": "Pilot",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/pilot.png",
            "audio": "/audio/level-1/words/pilot.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "police_officer",
            "name": "Police Officer",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/police_officer.png",
            "audio": "/audio/level-1/words/police_officer.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "postman",
            "name": "Postman",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/postman.png",
            "audio": "/audio/level-1/words/postman.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "scientist",
            "name": "Scientist",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/scientist.png",
            "audio": "/audio/level-1/words/scientist.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopkeeper",
            "name": "Shopkeeper",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/shopkeeper.png",
            "audio": "/audio/level-1/words/shopkeeper.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "tailor",
            "name": "Tailor",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/tailor.png",
            "audio": "/audio/level-1/words/tailor.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "teacher",
            "name": "Teacher",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/teacher.png",
            "audio": "/audio/level-1/words/teacher.mp3",
            "category": "occupations",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "vet",
            "name": "Vet",
            "image": "/assets/vocabulary/level-1/people-places-experiences/occupations/vet.png",
            "audio": "/audio/level-1/words/vet.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/airport.png",
        "items": [
          {
            "id": "airport",
            "name": "Airport",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/airport.png",
            "audio": "/audio/level-1/words/airport.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bakery",
            "name": "Bakery",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/bakery.png",
            "audio": "/audio/level-1/words/bakery.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bank",
            "name": "Bank",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/bank.png",
            "audio": "/audio/level-1/words/bank.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "beach",
            "name": "Beach",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/beach.png",
            "audio": "/audio/level-1/words/beach.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "botanical_garden",
            "name": "Botanical Garden",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/botanical_garden.png",
            "audio": "/audio/level-1/words/botanical_garden.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "bus_station",
            "name": "Bus Station",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/bus_station.png",
            "audio": "/audio/level-1/words/bus_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "church",
            "name": "Church",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/church.png",
            "audio": "/audio/level-1/words/church.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "cinema",
            "name": "Cinema",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/cinema.png",
            "audio": "/audio/level-1/words/cinema.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "farm",
            "name": "Farm",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/farm.png",
            "audio": "/audio/level-1/words/farm.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "fire_station",
            "name": "Fire Station",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/fire_station.png",
            "audio": "/audio/level-1/words/fire_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hospital",
            "name": "Hospital",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/hospital.png",
            "audio": "/audio/level-1/words/hospital.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "hotel",
            "name": "Hotel",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/hotel.png",
            "audio": "/audio/level-1/words/hotel.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "library",
            "name": "Library",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/library.png",
            "audio": "/audio/level-1/words/library.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "market",
            "name": "Market",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/market.png",
            "audio": "/audio/level-1/words/market.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "mosque",
            "name": "Mosque",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/mosque.png",
            "audio": "/audio/level-1/words/mosque.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "museum",
            "name": "Museum",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/museum.png",
            "audio": "/audio/level-1/words/museum.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "park",
            "name": "Park",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/park.png",
            "audio": "/audio/level-1/words/park.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "playground",
            "name": "Playground",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/playground.png",
            "audio": "/audio/level-1/words/playground.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "police_station",
            "name": "Police Station",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/police_station.png",
            "audio": "/audio/level-1/words/police_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "post_office",
            "name": "Post Office",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/post_office.png",
            "audio": "/audio/level-1/words/post_office.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "railway_station",
            "name": "Railway Station",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/railway_station.png",
            "audio": "/audio/level-1/words/railway_station.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "restaurant",
            "name": "Restaurant",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/restaurant.png",
            "audio": "/audio/level-1/words/restaurant.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "school",
            "name": "School",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/school.png",
            "audio": "/audio/level-1/words/school.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "shopping_centre",
            "name": "Shopping Centre",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/shopping_centre.png",
            "audio": "/audio/level-1/words/shopping_centre.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "stadium",
            "name": "Stadium",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/stadium.png",
            "audio": "/audio/level-1/words/stadium.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "supermarket",
            "name": "Supermarket",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/supermarket.png",
            "audio": "/audio/level-1/words/supermarket.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "swimming_pool",
            "name": "Swimming Pool",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/swimming_pool.png",
            "audio": "/audio/level-1/words/swimming_pool.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "temple",
            "name": "Temple",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/temple.png",
            "audio": "/audio/level-1/words/temple.mp3",
            "category": "places-around-us",
            "collectionId": "people-places-experiences",
            "ageGroup": "5-6"
          },
          {
            "id": "zoo",
            "name": "Zoo",
            "image": "/assets/vocabulary/level-1/people-places-experiences/places-around-us/zoo.png",
            "audio": "/audio/level-1/words/zoo.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/black.png",
        "items": [
          {
            "id": "black",
            "name": "Black",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/black.png",
            "audio": "/audio/level-1/words/black.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "blue",
            "name": "Blue",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/blue.png",
            "audio": "/audio/level-1/words/blue.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "brown",
            "name": "Brown",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/brown.png",
            "audio": "/audio/level-1/words/brown.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "checkerboard_pattern",
            "name": "Checkerboard Pattern",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/checkerboard_pattern.png",
            "audio": "/audio/level-1/words/checkerboard_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "circle",
            "name": "Circle",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/circle.png",
            "audio": "/audio/level-1/words/circle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cone",
            "name": "Cone",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/cone.png",
            "audio": "/audio/level-1/words/cone.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "crescent",
            "name": "Crescent",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/crescent.png",
            "audio": "/audio/level-1/words/crescent.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cube",
            "name": "Cube",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/cube.png",
            "audio": "/audio/level-1/words/cube.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cylinder",
            "name": "Cylinder",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/cylinder.png",
            "audio": "/audio/level-1/words/cylinder.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "diamond",
            "name": "Diamond",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/diamond.png",
            "audio": "/audio/level-1/words/diamond.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dotted_pattern",
            "name": "Dotted Pattern",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/dotted_pattern.png",
            "audio": "/audio/level-1/words/dotted_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "green",
            "name": "Green",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/green.png",
            "audio": "/audio/level-1/words/green.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "grey",
            "name": "Grey",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/grey.png",
            "audio": "/audio/level-1/words/grey.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heart",
            "name": "Heart",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/heart.png",
            "audio": "/audio/level-1/words/heart.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hexagon",
            "name": "Hexagon",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/hexagon.png",
            "audio": "/audio/level-1/words/hexagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "octagon",
            "name": "Octagon",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/octagon.png",
            "audio": "/audio/level-1/words/octagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "orange",
            "name": "Orange",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/orange.png",
            "audio": "/audio/level-1/words/orange.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "oval",
            "name": "Oval",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/oval.png",
            "audio": "/audio/level-1/words/oval.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pentagon",
            "name": "Pentagon",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/pentagon.png",
            "audio": "/audio/level-1/words/pentagon.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pink",
            "name": "Pink",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/pink.png",
            "audio": "/audio/level-1/words/pink.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "purple",
            "name": "Purple",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/purple.png",
            "audio": "/audio/level-1/words/purple.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "pyramid",
            "name": "Pyramid",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/pyramid.png",
            "audio": "/audio/level-1/words/pyramid.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rectangle",
            "name": "Rectangle",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/rectangle.png",
            "audio": "/audio/level-1/words/rectangle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "red",
            "name": "Red",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/red.png",
            "audio": "/audio/level-1/words/red.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sphere",
            "name": "Sphere",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/sphere.png",
            "audio": "/audio/level-1/words/sphere.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "spiral",
            "name": "Spiral",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/spiral.png",
            "audio": "/audio/level-1/words/spiral.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "square",
            "name": "Square",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/square.png",
            "audio": "/audio/level-1/words/square.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "star",
            "name": "Star",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/star.png",
            "audio": "/audio/level-1/words/star.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "straight_line",
            "name": "Straight Line",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/straight_line.png",
            "audio": "/audio/level-1/words/straight_line.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "striped_pattern",
            "name": "Striped Pattern",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/striped_pattern.png",
            "audio": "/audio/level-1/words/striped_pattern.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "triangle",
            "name": "Triangle",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/triangle.png",
            "audio": "/audio/level-1/words/triangle.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wavy_line",
            "name": "Wavy Line",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/wavy_line.png",
            "audio": "/audio/level-1/words/wavy_line.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "white",
            "name": "White",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/white.png",
            "audio": "/audio/level-1/words/white.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "yellow",
            "name": "Yellow",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/yellow.png",
            "audio": "/audio/level-1/words/yellow.mp3",
            "category": "colours-shapes",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "zigzag",
            "name": "Zigzag",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/colours-shapes/zigzag.png",
            "audio": "/audio/level-1/words/zigzag.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/asteroid.png",
        "items": [
          {
            "id": "asteroid",
            "name": "Asteroid",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/asteroid.png",
            "audio": "/audio/level-1/words/asteroid.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "astronaut",
            "name": "Astronaut",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/astronaut.png",
            "audio": "/audio/level-1/words/astronaut.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "black_hole",
            "name": "Black Hole",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/black_hole.png",
            "audio": "/audio/level-1/words/black_hole.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "comet",
            "name": "Comet",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/comet.png",
            "audio": "/audio/level-1/words/comet.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "constellation",
            "name": "Constellation",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/constellation.png",
            "audio": "/audio/level-1/words/constellation.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "earth",
            "name": "Earth",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/earth.png",
            "audio": "/audio/level-1/words/earth.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "galaxy",
            "name": "Galaxy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/galaxy.png",
            "audio": "/audio/level-1/words/galaxy.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "jupiter",
            "name": "Jupiter",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/jupiter.png",
            "audio": "/audio/level-1/words/jupiter.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lunar_rover",
            "name": "Lunar Rover",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/lunar_rover.png",
            "audio": "/audio/level-1/words/lunar_rover.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mars",
            "name": "Mars",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/mars.png",
            "audio": "/audio/level-1/words/mars.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mercury",
            "name": "Mercury",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/mercury.png",
            "audio": "/audio/level-1/words/mercury.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "meteor",
            "name": "Meteor",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/meteor.png",
            "audio": "/audio/level-1/words/meteor.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "milky_way",
            "name": "Milky Way",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/milky_way.png",
            "audio": "/audio/level-1/words/milky_way.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "moon",
            "name": "Moon",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/moon.png",
            "audio": "/audio/level-1/words/moon.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "neptune",
            "name": "Neptune",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/neptune.png",
            "audio": "/audio/level-1/words/neptune.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rocket",
            "name": "Rocket",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/rocket.png",
            "audio": "/audio/level-1/words/rocket.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "saturn",
            "name": "Saturn",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/saturn.png",
            "audio": "/audio/level-1/words/saturn.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "space_station",
            "name": "Space Station",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/space_station.png",
            "audio": "/audio/level-1/words/space_station.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "spacecraft",
            "name": "Spacecraft",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/spacecraft.png",
            "audio": "/audio/level-1/words/spacecraft.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "stars",
            "name": "Stars",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/stars.png",
            "audio": "/audio/level-1/words/stars.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sun",
            "name": "Sun",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/sun.png",
            "audio": "/audio/level-1/words/sun.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "telescope",
            "name": "Telescope",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/telescope.png",
            "audio": "/audio/level-1/words/telescope.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "uranus",
            "name": "Uranus",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/uranus.png",
            "audio": "/audio/level-1/words/uranus.mp3",
            "category": "sun-moon-earth",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "venus",
            "name": "Venus",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/sun-moon-earth/venus.png",
            "audio": "/audio/level-1/words/venus.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/weather/cloudy.png",
        "items": [
          {
            "id": "cloudy",
            "name": "Cloudy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/cloudy.png",
            "audio": "/audio/level-1/words/cloudy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dew",
            "name": "Dew",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/dew.png",
            "audio": "/audio/level-1/words/dew.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "drizzle",
            "name": "Drizzle",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/drizzle.png",
            "audio": "/audio/level-1/words/drizzle.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "foggy",
            "name": "Foggy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/foggy.png",
            "audio": "/audio/level-1/words/foggy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "frost",
            "name": "Frost",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/frost.png",
            "audio": "/audio/level-1/words/frost.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hail",
            "name": "Hail",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/hail.png",
            "audio": "/audio/level-1/words/hail.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heat",
            "name": "Heat",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/heat.png",
            "audio": "/audio/level-1/words/heat.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "heavy_rain",
            "name": "Heavy Rain",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/heavy_rain.png",
            "audio": "/audio/level-1/words/heavy_rain.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hurricane",
            "name": "Hurricane",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/hurricane.png",
            "audio": "/audio/level-1/words/hurricane.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lightning",
            "name": "Lightning",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/lightning.png",
            "audio": "/audio/level-1/words/lightning.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainbow",
            "name": "Rainbow",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/rainbow.png",
            "audio": "/audio/level-1/words/rainbow.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainy",
            "name": "Rainy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/rainy.png",
            "audio": "/audio/level-1/words/rainy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "snowy",
            "name": "Snowy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/snowy.png",
            "audio": "/audio/level-1/words/snowy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "stormy",
            "name": "Stormy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/stormy.png",
            "audio": "/audio/level-1/words/stormy.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "sunny",
            "name": "Sunny",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/sunny.png",
            "audio": "/audio/level-1/words/sunny.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "thermometer",
            "name": "Thermometer",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/thermometer.png",
            "audio": "/audio/level-1/words/thermometer.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "thunderstorm",
            "name": "Thunderstorm",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/thunderstorm.png",
            "audio": "/audio/level-1/words/thunderstorm.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tornado",
            "name": "Tornado",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/tornado.png",
            "audio": "/audio/level-1/words/tornado.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "weather_forecast",
            "name": "Weather Forecast",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/weather_forecast.png",
            "audio": "/audio/level-1/words/weather_forecast.mp3",
            "category": "weather",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "windy",
            "name": "Windy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/weather/windy.png",
            "audio": "/audio/level-1/words/windy.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/air_pollution.png",
        "items": [
          {
            "id": "air_pollution",
            "name": "Air Pollution",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/air_pollution.png",
            "audio": "/audio/level-1/words/air_pollution.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "clean_environment",
            "name": "Clean Environment",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/clean_environment.png",
            "audio": "/audio/level-1/words/clean_environment.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "composting",
            "name": "Composting",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/composting.png",
            "audio": "/audio/level-1/words/composting.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "coral_reef",
            "name": "Coral Reef",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/coral_reef.png",
            "audio": "/audio/level-1/words/coral_reef.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "deforestation",
            "name": "Deforestation",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/deforestation.png",
            "audio": "/audio/level-1/words/deforestation.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "desert",
            "name": "Desert",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/desert.png",
            "audio": "/audio/level-1/words/desert.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "earth_protection",
            "name": "Earth Protection",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/earth_protection.png",
            "audio": "/audio/level-1/words/earth_protection.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "forest",
            "name": "Forest",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/forest.png",
            "audio": "/audio/level-1/words/forest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "grassland",
            "name": "Grassland",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/grassland.png",
            "audio": "/audio/level-1/words/grassland.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "lake",
            "name": "Lake",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/lake.png",
            "audio": "/audio/level-1/words/lake.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mangrove",
            "name": "Mangrove",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/mangrove.png",
            "audio": "/audio/level-1/words/mangrove.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mountain_forest",
            "name": "Mountain Forest",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/mountain_forest.png",
            "audio": "/audio/level-1/words/mountain_forest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "ocean",
            "name": "Ocean",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/ocean.png",
            "audio": "/audio/level-1/words/ocean.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "rainforest",
            "name": "Rainforest",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/rainforest.png",
            "audio": "/audio/level-1/words/rainforest.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "recycling",
            "name": "Recycling",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/recycling.png",
            "audio": "/audio/level-1/words/recycling.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "reusable_bottle",
            "name": "Reusable Bottle",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/reusable_bottle.png",
            "audio": "/audio/level-1/words/reusable_bottle.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "river",
            "name": "River",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/river.png",
            "audio": "/audio/level-1/words/river.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "solar_energy",
            "name": "Solar Energy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/solar_energy.png",
            "audio": "/audio/level-1/words/solar_energy.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tree_planting",
            "name": "Tree Planting",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/tree_planting.png",
            "audio": "/audio/level-1/words/tree_planting.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "water_pollution",
            "name": "Water Pollution",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/water_pollution.png",
            "audio": "/audio/level-1/words/water_pollution.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "waterfall",
            "name": "Waterfall",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/waterfall.png",
            "audio": "/audio/level-1/words/waterfall.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wetland",
            "name": "Wetland",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/wetland.png",
            "audio": "/audio/level-1/words/wetland.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wildlife_protection",
            "name": "Wildlife Protection",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/wildlife_protection.png",
            "audio": "/audio/level-1/words/wildlife_protection.mp3",
            "category": "forest-ocean",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "wind_energy",
            "name": "Wind Energy",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/forest-ocean/wind_energy.png",
            "audio": "/audio/level-1/words/wind_energy.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/bay.png",
        "items": [
          {
            "id": "bay",
            "name": "Bay",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/bay.png",
            "audio": "/audio/level-1/words/bay.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "beach",
            "name": "Beach",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/beach.png",
            "audio": "/audio/level-1/words/beach.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "canyon",
            "name": "Canyon",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/canyon.png",
            "audio": "/audio/level-1/words/canyon.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cave",
            "name": "Cave",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/cave.png",
            "audio": "/audio/level-1/words/cave.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "cliff",
            "name": "Cliff",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/cliff.png",
            "audio": "/audio/level-1/words/cliff.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "coastline",
            "name": "Coastline",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/coastline.png",
            "audio": "/audio/level-1/words/coastline.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "delta",
            "name": "Delta",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/delta.png",
            "audio": "/audio/level-1/words/delta.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "dune",
            "name": "Dune",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/dune.png",
            "audio": "/audio/level-1/words/dune.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "glacier",
            "name": "Glacier",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/glacier.png",
            "audio": "/audio/level-1/words/glacier.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "hill",
            "name": "Hill",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/hill.png",
            "audio": "/audio/level-1/words/hill.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "island",
            "name": "Island",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/island.png",
            "audio": "/audio/level-1/words/island.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "mountain",
            "name": "Mountain",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/mountain.png",
            "audio": "/audio/level-1/words/mountain.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "ocean_trench",
            "name": "Ocean Trench",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/ocean_trench.png",
            "audio": "/audio/level-1/words/ocean_trench.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "peninsula",
            "name": "Peninsula",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/peninsula.png",
            "audio": "/audio/level-1/words/peninsula.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "plain",
            "name": "Plain",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/plain.png",
            "audio": "/audio/level-1/words/plain.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "plateau",
            "name": "Plateau",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/plateau.png",
            "audio": "/audio/level-1/words/plateau.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "riverbank",
            "name": "Riverbank",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/riverbank.png",
            "audio": "/audio/level-1/words/riverbank.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "valley",
            "name": "Valley",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/valley.png",
            "audio": "/audio/level-1/words/valley.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "volcano",
            "name": "Volcano",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/volcano.png",
            "audio": "/audio/level-1/words/volcano.mp3",
            "category": "rivers-mountains",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "waterfall",
            "name": "Waterfall",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/rivers-mountains/waterfall.png",
            "audio": "/audio/level-1/words/waterfall.mp3",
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
        "coverImage": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/camera.png",
        "items": [
          {
            "id": "camera",
            "name": "Camera",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/camera.png",
            "audio": "/audio/level-1/words/camera.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "charging_station",
            "name": "Charging Station",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/charging_station.png",
            "audio": "/audio/level-1/words/charging_station.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "digital_clock",
            "name": "Digital Clock",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/digital_clock.png",
            "audio": "/audio/level-1/words/digital_clock.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "drone",
            "name": "Drone",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/drone.png",
            "audio": "/audio/level-1/words/drone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "electric_car",
            "name": "Electric Car",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/electric_car.png",
            "audio": "/audio/level-1/words/electric_car.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "headphones",
            "name": "Headphones",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/headphones.png",
            "audio": "/audio/level-1/words/headphones.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "microphone",
            "name": "Microphone",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/microphone.png",
            "audio": "/audio/level-1/words/microphone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "printer",
            "name": "Printer",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/printer.png",
            "audio": "/audio/level-1/words/printer.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "projector",
            "name": "Projector",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/projector.png",
            "audio": "/audio/level-1/words/projector.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "robot",
            "name": "Robot",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/robot.png",
            "audio": "/audio/level-1/words/robot.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "satellite",
            "name": "Satellite",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/satellite.png",
            "audio": "/audio/level-1/words/satellite.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "scanner",
            "name": "Scanner",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/scanner.png",
            "audio": "/audio/level-1/words/scanner.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smart_home",
            "name": "Smart Home",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/smart_home.png",
            "audio": "/audio/level-1/words/smart_home.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smartphone",
            "name": "Smartphone",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/smartphone.png",
            "audio": "/audio/level-1/words/smartphone.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "smartwatch",
            "name": "Smartwatch",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/smartwatch.png",
            "audio": "/audio/level-1/words/smartwatch.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "solar_powered_device",
            "name": "Solar Powered Device",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/solar_powered_device.png",
            "audio": "/audio/level-1/words/solar_powered_device.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "speaker",
            "name": "Speaker",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/speaker.png",
            "audio": "/audio/level-1/words/speaker.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "tablet",
            "name": "Tablet",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/tablet.png",
            "audio": "/audio/level-1/words/tablet.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "television",
            "name": "Television",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/television.png",
            "audio": "/audio/level-1/words/television.mp3",
            "category": "basic-technology",
            "collectionId": "science-nature-concepts",
            "ageGroup": "5-6"
          },
          {
            "id": "virtual_reality_headset",
            "name": "Virtual Reality Headset",
            "image": "/assets/vocabulary/level-1/science-nature-concepts/basic-technology/virtual_reality_headset.png",
            "audio": "/audio/level-1/words/virtual_reality_headset.mp3",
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
