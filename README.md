# Museum Zero

A fully interactive digital museum of East African history, built in the browser with React Three Fiber.

Walk through themed 3D galleries, examine artefacts up close, hear their stories narrated, and follow the trail of human history from the first stone tools to independence.

## Hall 1: Cradle of Humankind (live)

- **Turkana Boy:** a 1.5-million-year-old Homo erectus skeleton from Lake Turkana
- **Lomekwi Stone Tools:** the oldest known stone tools, about 3.3 million years old
- **Laetoli Footprints:** a trail of early human footprints across the gallery floor

## Features

- First-person walking (WASD, mouse to look, Shift to walk faster)
- Look at an exhibit and press **E** or click to examine it: it lifts and turns while the story panel opens
- Narration of each story using the browser's built-in voice
- Generated ambient sound, plus a tone for each exhibit that grows louder as you approach
- Spotlights that brighten when you look at an exhibit
- Progress tracker for the exhibits you've explored
- All content lives in `src/data/halls.js`, so new halls are mostly data

## Run it

```bash
npm install
npm run dev
```

## Project structure

```
src/
  data/halls.js          content for every hall and exhibit
  store.js               app state (zustand)
  audio.js               ambient sound, proximity tones, narration
  components/
    Gallery.jsx          room, lighting, footprint trail
    Exhibit.jsx          plinth, spotlight, label, examine animation
    models.jsx           procedural 3D artefacts
    Player.jsx           walking, collisions, focus detection
    UI.jsx               intro screen, HUD, story panel
```

## Roadmap

- [ ] Hall 2: The Swahili Coast (dhow trade, Gedi ruins, Kilwa coins, Fort Jesus)
- [ ] Hall 3: The Iron Snake (Uganda Railway, Tsavo man-eaters, Nairobi's birth)
- [ ] Hall 4: The Road to Uhuru (Mau Mau, Dedan Kimathi, 12 December 1963)
- [ ] Real 3D artefact scans (Smithsonian Open Access, Sketchfab CC0)
- [ ] Recorded narration and positional audio
- [ ] Guided tour mode with camera fly-throughs
- [ ] Touch controls for phones
- [ ] Minimap and shareable links to exhibits
- [ ] Performance pass: baked lighting, level of detail, code splitting
