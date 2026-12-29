# EdTechra Kids Academy — Alphabet Illustration Audit (A–Z)

**Status:** Audit complete — **awaiting approval before generating images or modifying app code.**  
**Scope:** All 26 alphabet sections (A–Z), 78 vocabulary illustrations, sample images, and colouring outlines used in **Alphabet Adventure**.  
**No existing files were deleted and no application source code was modified during this audit.**

---

## Key Technical Findings

1. **Two rendering sources currently exist in Alphabet Adventure:**
   - **9 inline closed-region SVG artworks** in `public/assets/alphabets/magicFillArt.js`: `apple`, `banana`, `ball`, `cat`, `dog`, `fish`, `flower`, `leaf`, `orange`.
     - Format: Inline SVG (`viewBox="0 0 320 320"`).
     - Sample & outline share **identical geometry** and support true region-based Magic Fill with zero CORS issues.
   - **69 remote JPEG sample/outline pairs** hosted on Cloudflare R2:
     - Sample base URL: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/alphabet/img/{stem}.jpg`
     - Outline base URL: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/alphabet/line/{stem}.jpg`
     - Format: Raster `.jpg` (lossy compression — introduces soft grey edges around black outlines, NOT transparent).
2. **Critical CORS blocker on remote R2 JPEGs:**
   - R2 currently serves `images/alphabet/line/*.jpg` **without** `Access-Control-Allow-Origin` headers.
   - Because of this, browser pixel-level flood-fill (`getImageData()`) fails with a `SecurityError`, forcing the fallback brush canvas for non-SVG words.
3. **Why replacing with local PNG pairs solves everything:**
   - Storing crisp matching `*-sample.png` and `*-outline.png` pairs inside `public/images/colouring/{A-Z}/` eliminates CORS errors, removes JPEG compression artifacts, guarantees identical alignment between sample and outline, and makes pixel-exact Magic Fill and offline PWA caching reliable.
4. **Word palettes coverage:**
   - `public/assets/alphabets/magicFillArt.js` currently defines picture-matched palettes (`WORD_PALETTES`) for 29 words. The remaining 49 words fall back to the generic 9-colour palette until paired with their approved sample PNGs.

---

## 1. Complete A–Z Illustration Inventory (All 78 Vocabulary Items)

| Letter | Vocabulary | Current Image | File Path / Source | Format | Current Quality & Magic Fill Fit | Recommendation |
|---|---|---|---|---|---|---|
| A | Apple | Apple (SVG + R2) | `magicFillArt.js` (`apple`) / R2 `.../img/apple.jpg`, `.../line/apple.jpg` | SVG / JPG | Good (SVG works); R2 JPG has CORS issue | **Replace with PNG pair** (optional: keep SVG fallback) |
| A | Ant | Ant illustration | R2 `.../img/ant.jpg`, `.../line/ant.jpg` | JPG | Poor for Magic Fill (thin legs, small segments, CORS) | **Replace** |
| A | Alligator | Alligator illustration | R2 `.../img/alligator.jpg`, `.../line/alligator.jpg` | JPG | Poor for Magic Fill (scales/teeth too detailed, CORS) | **Replace** |
| B | Ball | Ball (SVG + R2) | `magicFillArt.js` (`ball`) / R2 `.../img/ball.jpg`, `.../line/ball.jpg` | SVG / JPG | Good (SVG works, 5 clean regions) | **Replace with PNG pair** |
| B | Banana | Banana (SVG + R2) | `magicFillArt.js` (`banana`) / R2 `.../img/banana.jpg`, `.../line/banana.jpg` | SVG / JPG | Good (SVG works, 4 clean regions) | **Replace with PNG pair** |
| B | Bird | Bird illustration | R2 `.../img/bird.jpg`, `.../line/bird.jpg` | JPG | Poor for Magic Fill (feather detail, CORS) | **Replace** |
| C | Cake | Cake illustration | R2 `.../img/cake.jpg`, `.../line/cake.jpg` | JPG | Medium shape, CORS blocks Magic Fill | **Replace** |
| C | Car | Car illustration | R2 `.../img/car.jpg`, `.../line/car.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| C | Cat | Cat (SVG + R2) | `magicFillArt.js` (`cat`) / R2 `.../img/cat.jpg`, `.../line/cat.jpg` | SVG / JPG | Good (SVG works, clean regions) | **Replace with PNG pair** |
| D | Dog | Dog (SVG + R2) | `magicFillArt.js` (`dog`) / R2 `.../img/dog.jpg`, `.../line/dog.jpg` | SVG / JPG | Good (SVG works, exact golden retriever palette) | **Replace with PNG pair** |
| D | Drum | Drum illustration | R2 `.../img/drum.jpg`, `.../line/drum.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| D | Duck | Duck illustration | R2 `.../img/duck.jpg`, `.../line/duck.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| E | Eagle | Eagle illustration | R2 `.../img/eagle.jpg`, `.../line/eagle.jpg` | JPG | Poor for beginners (complex wings/feathers, CORS) | **Replace** |
| E | Egg | Egg illustration | R2 `.../img/egg.jpg`, `.../line/egg.jpg` | JPG | Too simple visually; CORS blocks Magic Fill | **Replace** |
| E | Elephant | Elephant illustration | R2 `.../img/elephant.jpg`, `.../line/elephant.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| F | Fish | Fish (SVG + R2) | `magicFillArt.js` (`fish`) / R2 `.../img/fish.jpg`, `.../line/fish.jpg` | SVG / JPG | Good (SVG works, 6 clean regions) | **Replace with PNG pair** |
| F | Flower | Flower (SVG + R2) | `magicFillArt.js` (`flower`) / R2 `.../img/flower.jpg`, `.../line/flower.jpg` | SVG / JPG | Good (SVG works, 9 clean regions) | **Replace with PNG pair** |
| F | Frog | Frog illustration | R2 `.../img/frog.jpg`, `.../line/frog.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| G | Goat | Goat illustration | R2 `.../img/goat.jpg`, `.../line/goat.jpg` | JPG | Poor/detailed fur & legs, CORS | **Replace** |
| G | Grapes | Grapes illustration | R2 `.../img/grapes.jpg`, `.../line/grapes.jpg` | JPG | Poor (many tiny overlapping berries, CORS) | **Replace** |
| G | Guitar | Guitar illustration | R2 `.../img/guitar.jpg`, `.../line/guitar.jpg` | JPG | Poor (strings/tuning pegs too small, CORS) | **Replace** |
| H | Hat | Hat illustration | R2 `.../img/hat.jpg`, `.../line/hat.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| H | Horse | Horse illustration | R2 `.../img/horse.jpg`, `.../line/horse.jpg` | JPG | Poor (mane/hooves/legs complex, CORS) | **Replace** |
| H | House | House illustration | R2 `.../img/house.jpg`, `.../line/house.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| I | Ice cream | Ice cream illustration | R2 `.../img/ice_cream.jpg`, `.../line/ice_cream.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| I | Igloo | Igloo illustration | R2 `.../img/igloo.jpg`, `.../line/igloo.jpg` | JPG | Medium (many small ice bricks), CORS | **Replace** |
| I | Insect | Insect illustration | R2 `.../img/insect.jpg`, `.../line/insect.jpg` | JPG | Poor (too generic & thin legs, CORS) | **Replace** |
| J | Jaguar | Jaguar illustration | R2 `.../img/jaguar.jpg`, `.../line/jaguar.jpg` | JPG | Poor (spots are hard for young kids, CORS) | **Replace** |
| J | Jellyfish | Jellyfish illustration | R2 `.../img/jellyfish.jpg`, `.../line/jellyfish.jpg` | JPG | Medium (keep tentacles thick), CORS | **Replace** |
| J | Jug | Jug illustration | R2 `.../img/jug.jpg`, `.../line/jug.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| K | Kangaroo | Kangaroo illustration | R2 `.../img/kangaroo.jpg`, `.../line/kangaroo.jpg` | JPG | Medium, CORS blocks Magic Fill | **Replace** |
| K | Key | Key illustration | R2 `.../img/key.jpg`, `.../line/key.jpg` | JPG | Good simple shape, CORS | **Replace** |
| K | Kite | Kite illustration | R2 `.../img/kite.jpg`, `.../line/kite.jpg` | JPG | Good simple shape, CORS | **Replace** |
| L | Lamp | Lamp illustration | R2 `.../img/lamp.jpg`, `.../line/lamp.jpg` | JPG | Good simple shape, CORS | **Replace** |
| L | Leaf | Leaf (SVG + R2) | `magicFillArt.js` (`leaf`) / R2 `.../img/leaf.jpg`, `.../line/leaf.jpg` | SVG / JPG | Good (SVG works, 4 clean regions) | **Replace with PNG pair** |
| L | Lion | Lion illustration | R2 `.../img/lion.jpg`, `.../line/lion.jpg` | JPG | Good concept (simplify mane), CORS | **Replace** |
| M | Mango | Mango illustration | R2 `.../img/mango.jpg`, `.../line/mango.jpg` | JPG | Good simple shape, CORS | **Replace** |
| M | Monkey | Monkey illustration | R2 `.../img/monkey.jpg`, `.../line/monkey.jpg` | JPG | Medium, CORS blocks Magic Fill | **Replace** |
| M | Moon | Moon illustration | R2 `.../img/moon.jpg`, `.../line/moon.jpg` | JPG | Good simple shape, CORS | **Replace** |
| N | Nest | Nest illustration | R2 `.../img/nest.jpg`, `.../line/nest.jpg` | JPG | Poor (twig texture very cluttered, CORS) | **Replace** |
| N | Nose | Nose illustration | R2 `.../img/nose.jpg`, `.../line/nose.jpg` | JPG | Poor (isolated body part less fun to colour) | **Replace** |
| N | Notebook | Notebook illustration | R2 `.../img/notebook.jpg`, `.../line/notebook.jpg` | JPG | Good concept, CORS blocks Magic Fill | **Replace** |
| O | Octopus | Octopus illustration | R2 `.../img/octopus.jpg`, `.../line/octopus.jpg` | JPG | Medium (cute with thick arms), CORS | **Replace** |
| O | Orange | Orange (SVG + R2) | `magicFillArt.js` (`orange`) / R2 `.../img/orange.jpg`, `.../line/orange.jpg` | SVG / JPG | Good (SVG works, 4 clean regions) | **Replace with PNG pair** |
| O | Owl | Owl illustration | R2 `.../img/owl.jpg`, `.../line/owl.jpg` | JPG | Medium, CORS blocks Magic Fill | **Replace** |
| P | Parrot | Parrot illustration | R2 `.../img/parrot.jpg`, `.../line/parrot.jpg` | JPG | Medium (simplify feathers), CORS | **Replace** |
| P | Pencil | Pencil illustration | R2 `.../img/pencil.jpg`, `.../line/pencil.jpg` | JPG | Good simple shape, CORS | **Replace** |
| P | Penguin | Penguin illustration | R2 `.../img/penguin.jpg`, `.../line/penguin.jpg` | JPG | Good simple shape, CORS | **Replace** |
| Q | Queen | Queen illustration | R2 `.../img/queen.jpg`, `.../line/queen.jpg` | JPG | Poor (crown/dress details too complex, CORS) | **Replace** |
| Q | Question mark | Question mark | R2 `.../img/question_mark.jpg`, `.../line/question_mark.jpg` | JPG | Simple but low appeal | **Replace** |
| Q | Quilt | Quilt illustration | R2 `.../img/quilt.jpg`, `.../line/quilt.jpg` | JPG | Good geometric regions, CORS | **Replace** |
| R | Rabbit | Rabbit illustration | R2 `.../img/rabbit.jpg`, `.../line/rabbit.jpg` | JPG | Good concept, CORS | **Replace** |
| R | Rainbow | Rainbow illustration | R2 `.../img/rainbow.jpg`, `.../line/rainbow.jpg` | JPG | Good (thick arcs + clouds), CORS | **Replace** |
| R | Robot | Robot illustration | R2 `.../img/robot.jpg`, `.../line/robot.jpg` | JPG | Good geometric regions, CORS | **Replace** |
| S | Snake | Snake illustration | R2 `.../img/snake.jpg`, `.../line/snake.jpg` | JPG | Good concept (bold stripes), CORS | **Replace** |
| S | Star | Star illustration | R2 `.../img/star.jpg`, `.../line/star.jpg` | JPG | Good simple shape, CORS | **Replace** |
| S | Sun | Sun illustration | R2 `.../img/sun.jpg`, `.../line/sun.jpg` | JPG | Good simple shape, CORS | **Replace** |
| T | Tiger | Tiger illustration | R2 `.../img/tiger.jpg`, `.../line/tiger.jpg` | JPG | Poor (tiny stripes hard to tap), CORS | **Replace** |
| T | Train | Train illustration | R2 `.../img/train.jpg`, `.../line/train.jpg` | JPG | Good geometric regions, CORS | **Replace** |
| T | Turtle | Turtle illustration | R2 `.../img/turtle.jpg`, `.../line/turtle.jpg` | JPG | Good shell regions, CORS | **Replace** |
| U | Umbrella | Umbrella illustration | R2 `.../img/umbrella.jpg`, `.../line/umbrella.jpg` | JPG | Good bold sections, CORS | **Replace** |
| U | Unicorn | Unicorn illustration | R2 `.../img/unicorn.jpg`, `.../line/unicorn.jpg` | JPG | Medium (simplify mane), CORS | **Replace** |
| U | Uniform | Uniform illustration | R2 `.../img/uniform.jpg`, `.../line/uniform.jpg` | JPG | Low child appeal, CORS | **Replace** |
| V | Van | Van illustration | R2 `.../img/van.jpg`, `.../line/van.jpg` | JPG | Good simple shape, CORS | **Replace** |
| V | Vase | Vase illustration | R2 `.../img/vase.jpg`, `.../line/vase.jpg` | JPG | Good simple shape, CORS | **Replace** |
| V | Violin | Violin illustration | R2 `.../img/violin.jpg`, `.../line/violin.jpg` | JPG | Poor (strings/pegs too thin, CORS) | **Replace** |
| W | Watch | Watch illustration | R2 `.../img/watch.jpg`, `.../line/watch.jpg` | JPG | Medium (keep dial simple), CORS | **Replace** |
| W | Watermelon | Watermelon illustration | R2 `.../img/watermelon.jpg`, `.../line/watermelon.jpg` | JPG | Good simple slice, CORS | **Replace** |
| W | Whale | Whale illustration | R2 `.../img/whale.jpg`, `.../line/whale.jpg` | JPG | Good simple shape, CORS | **Replace** |
| X | Box with X | Box with X | R2 `.../img/box_with_x.jpg`, `.../line/box_with_x.jpg` | JPG | Awkward vocabulary for kids | **Replace** |
| X | X-ray | X-ray hand | R2 `.../img/x_ray_hand.jpg`, `.../line/x_ray_hand.jpg` | JPG | Poor (bones too detailed for colouring) | **Replace** |
| X | Xylophone | Xylophone illustration | R2 `.../img/xylophone.jpg`, `.../line/xylophone.jpg` | JPG | Good bold rainbow bars, CORS | **Replace** |
| Y | Yacht | Yacht illustration | R2 `.../img/yacht.jpg`, `.../line/yacht.jpg` | JPG | Good simple sails, CORS | **Replace** |
| Y | Yak | Yak illustration | R2 `.../img/yak.jpg`, `.../line/yak.jpg` | JPG | Poor (shaggy fur messy, CORS) | **Replace** |
| Y | Yo-yo | Yo-yo illustration | R2 `.../img/yo_yo.jpg`, `.../line/yo_yo.jpg` | JPG | Good simple shape, CORS | **Replace** |
| Z | Zebra | Zebra illustration | R2 `.../img/zebra.jpg`, `.../line/zebra.jpg` | JPG | Medium (keep stripes wide), CORS | **Replace** |
| Z | Zipper | Zipper illustration | R2 `.../img/zipper.jpg`, `.../line/zipper.jpg` | JPG | Poor (teeth too small for Magic Fill) | **Replace** |
| Z | Zoo | Zoo entrance | R2 `.../img/zoo_entrance.jpg`, `.../line/zoo_entrance.jpg` | JPG | Poor (scene too busy/complex) | **Replace** |

---

## 2. Alternative Vocabulary Suggestions, Difficulty & Recommended Selection (A–Z)

Difficulty scale:
- **Easy:** 3–6 large closed colouring regions
- **Medium:** 7–12 clearly separated colouring regions
- **Advanced:** 13–20 regions *(avoid unless simplified)*

| Letter | 5 Child-Friendly Alternatives (with Difficulty) | Recommended Best 3–4 |
|---|---|---|
| **A** | Apple (Easy), Airplane (Easy), Ant (Medium), Anchor (Easy), Alligator (Medium) | **Apple, Airplane, Anchor** *(+ Alligator)* |
| **B** | Ball (Easy), Banana (Easy), Bus (Medium), Bird (Easy), Butterfly (Medium) | **Ball, Banana, Bus, Butterfly** |
| **C** | Cat (Medium), Car (Medium), Cake (Easy), Cup (Easy), Crab (Medium) | **Cat, Car, Cake** |
| **D** | Dog (Medium), Duck (Easy), Drum (Easy), Donut (Easy), Dolphin (Easy) | **Dog, Duck, Drum** *(+ Donut)* |
| **E** | Elephant (Medium), Egg (Easy), Envelope (Easy), Eagle (Advanced), Earth (Easy) | **Elephant, Earth, Egg** |
| **F** | Fish (Easy), Flower (Medium), Frog (Easy), Flag (Easy), Fox (Medium) | **Fish, Flower, Frog** |
| **G** | Gift box (Easy), Guitar (Advanced), Grapes (Advanced), Giraffe (Medium), Ghost (Easy) | **Gift box, Giraffe, Ghost** |
| **H** | House (Medium), Hat (Easy), Heart (Easy), Helicopter (Medium), Horse (Advanced) | **House, Hat, Heart** |
| **I** | Ice cream (Easy), Igloo (Medium), Island (Easy), Iron (Easy), Inchworm (Medium) | **Ice cream, Island, Igloo** |
| **J** | Jellyfish (Medium), Jug (Easy), Jam jar (Easy), Jet (Medium), Jacket (Medium) | **Jellyfish, Jug, Jam jar** |
| **K** | Kite (Easy), Key (Easy), Kettle (Easy), Koala (Medium), Kangaroo (Medium) | **Kite, Key, Koala** |
| **L** | Leaf (Easy), Lion (Medium), Lamp (Easy), Ladybird (Easy), Lollipop (Easy) | **Leaf, Lion, Ladybird** |
| **M** | Moon (Easy), Mango (Easy), Mug (Easy), Mushroom (Easy), Monkey (Medium) | **Moon, Mango, Mushroom** |
| **N** | Notebook (Easy), Nut/Acorn (Easy), Net (Medium), Necklace (Medium), Narwhal (Easy) | **Notebook, Acorn/Nut, Narwhal** |
| **O** | Orange (Easy), Owl (Medium), Octopus (Medium), Onion (Easy), Ostrich (Medium) | **Orange, Owl, Octopus** |
| **P** | Penguin (Easy), Pencil (Easy), Pizza slice (Medium), Parrot (Medium), Pear (Easy) | **Penguin, Pencil, Pear** |
| **Q** | Quilt (Medium), Queen crown (Easy), Quail (Medium), Question mark (Easy), Quarter (Easy) | **Quilt, Queen crown, Quail** |
| **R** | Rainbow (Medium), Rocket (Medium), Rabbit (Easy), Robot (Medium), Ring (Easy) | **Rainbow, Rocket, Rabbit** |
| **S** | Sun (Easy), Star (Easy), Strawberry (Easy), Snail (Medium), Snake (Medium) | **Sun, Star, Snail** |
| **T** | Train (Medium), Turtle (Medium), Tree (Easy), Teapot (Easy), Tent (Easy) | **Train, Turtle, Tree** |
| **U** | Umbrella (Easy), Unicorn (Medium), Utensil/Spoon (Easy), Urn (Easy), UFO (Easy) | **Umbrella, Unicorn, UFO** |
| **V** | Van (Medium), Vase (Easy), Volcano (Easy), Vest (Easy), Violin (Advanced) | **Van, Vase, Volcano** |
| **W** | Watermelon (Easy), Whale (Easy), Wagon (Medium), Watch (Medium), Windmill (Medium) | **Watermelon, Whale, Wagon** |
| **X** | Xylophone (Medium), X-ray fish (Easy), Xmas tree (Medium), X-mark badge (Easy), X-wing toy (Medium) | **Xylophone, X-ray fish, Xmas tree** |
| **Y** | Yacht (Easy), Yo-yo (Easy), Yarn ball (Easy), Yak (Medium), Yogurt cup (Easy) | **Yacht, Yo-yo, Yarn ball** |
| **Z** | Zebra (Medium), Zipper pouch (Easy), Zero balloon (Easy), Zucchini (Easy), Zoo sign (Medium) | **Zebra, Zero balloon, Zucchini** |

---

## 3. Priority Replacement List

### Highest Priority (Too complicated / poor Magic Fill fit / low appeal)
- **A:** Ant, Alligator
- **E:** Eagle
- **G:** Goat, Grapes, Guitar
- **H:** Horse
- **I:** Insect
- **J:** Jaguar
- **N:** Nest, Nose
- **Q:** Queen (use a simple **Queen crown** instead), Question mark
- **T:** Tiger (wide bold stripes or swap to **Tree** / **Tent**)
- **U:** Uniform
- **V:** Violin
- **X:** Box with X, X-ray hand
- **Y:** Yak
- **Z:** Zipper, Zoo entrance

### Medium Priority (Good concept, replace R2 JPG to remove CORS & add crisp PNG pairs)
- All remaining 58 items (including the 9 that currently have inline SVG prototypes, so the entire visual style matches cohesively!).

---

## 4. Recommended Asset Structure

```text
public/
  images/
    colouring/
      A/
        apple-sample.png
        apple-outline.png
        airplane-sample.png
        airplane-outline.png
        anchor-sample.png
        anchor-outline.png
      B/
        ball-sample.png
        ball-outline.png
        banana-sample.png
        banana-outline.png
        bus-sample.png
        bus-outline.png
      ...
      Z/
        zebra-sample.png
        zebra-outline.png
        zero-balloon-sample.png
        zero-balloon-outline.png
        zucchini-sample.png
        zucchini-outline.png
```

*(Recommended total: 3–4 approved items per letter = **78–104 illustration pairs**.)*

---

## 5. Image Generation Requirements (For Your PNG Assets)

Every illustration must be delivered as a **matched pair**:
1. **`{slug}-sample.png`** — Fully coloured, flat/soft cel-shaded reference illustration.
2. **`{slug}-outline.png`** — Exact matching black-and-white line drawing.

Strict quality checklist for Magic Fill compatibility:
- **Identical dimensions:** `1024 × 1024 px` (or `800 × 800 px`), 1:1 square aspect ratio.
- **Pixel-identical alignment:** Outline must be generated directly from (or layered identically with) the sample — zero shifting or resizing.
- **Clean enclosed outlines:** Solid black `#1F2937` / `#000000` strokes (`8–12 px` thick at `1024px`), **zero gaps** in paths.
- **Background:** Pure solid white (`#FFFFFF`) or transparent background — NO gradients, NO shadows, NO grass/sky clutter.
- **Colour simplicity:** 3–7 flat, distinct, child-friendly colours per picture so the Magic Fill colour palette stays clean and obvious for ages 5–10.
- **No tiny textures:** No cross-hatching, fur stippling, thin guitar strings, or microscopic spots.

---

## Next Steps (Waiting for Your Approval)

Please review the table above and confirm:
1. Which **3–4 illustrations per letter** you approve (or any swaps you'd like).
2. Whether you'd like to keep the **9 existing inline SVG Magic Fill artworks** as instant fallbacks while your PNG pairs are being supplied.
3. Once approved, I will prepare the asset manifest and wire the same-origin PNG Magic Fill loader.
