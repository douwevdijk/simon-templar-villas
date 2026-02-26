# Simon Templar Villas — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a standalone cinematic website for Simon Templar Villas — 3 luxury villas in Bali — using the ERAISE project as technical blueprint.

**Architecture:** Single-file React app in `/simon-templar-villas/`. GSAP preloader with halo animation, Framer Motion scroll reveals, Lenis smooth scroll. All sections in one `index.tsx`. Standalone Vite project with its own `package.json`.

**Tech Stack:** React 19, Vite 6, GSAP, Framer Motion 10, Lenis, Lucide React, Tailwind CSS (CDN), TypeScript

---

### Task 1: Scaffold standalone project

**Files:**
- Create: `simon-templar-villas/package.json`
- Create: `simon-templar-villas/tsconfig.json`
- Create: `simon-templar-villas/vite.config.ts`
- Create: `simon-templar-villas/index.html`
- Create: `simon-templar-villas/index.css`

**Step 1: Create `package.json`**

```json
{
  "name": "simon-templar-villas",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@studio-freight/lenis": "1.0.29",
    "framer-motion": "10.16.4",
    "gsap": "^3.14.2",
    "lucide-react": "0.292.0",
    "react": "^19.2.3",
    "react-dom": "^19.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}
```

**Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["."]
}
```

**Step 3: Create `vite.config.ts`**

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: { port: 3001, host: '0.0.0.0' },
  plugins: [react()],
});
```

Note: port 3001 to avoid conflict with ERAISE on 3000.

**Step 4: Create `index.html`**

The full HTML shell with:
- Tailwind CDN
- Google Fonts (Cinzel + Cormorant Garamond)
- Film grain overlay via CSS
- Custom styles (Lenis, body, fonts, nav-link, selection)
- Color scheme: bg #0A0F0A, accent #C9A84C, text #E8E4DC
- `<div id="root">` + `<script type="module" src="/index.tsx">`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Simon Templar Villas | Pantai Lima, Bali</title>
    <meta name="description" content="Three villas hidden in plain sight near the heart of Pererenan, Bali. Concrete and calm. Leather and linen. Ironwood everywhere." />
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&display=swap" rel="stylesheet" />
    <style>
      html.lenis { height: auto; }
      .lenis.lenis-smooth { scroll-behavior: auto; }
      .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
      .lenis.lenis-stopped { overflow: hidden; }
      .lenis.lenis-scrolling iframe { pointer-events: none; }

      body {
        font-family: "Cormorant Garamond", serif;
        background-color: #0A0F0A;
        color: #E8E4DC;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        overflow-x: hidden;
        margin: 0;
        width: 100%;
      }

      h1, h2, h3, h4, .font-display {
        font-family: "Cinzel", serif;
      }

      .bg-noise {
        position: fixed;
        top: 0; left: 0;
        width: 100vw; height: 100vh;
        pointer-events: none;
        z-index: 50;
        opacity: 0.04;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      }

      .nav-link::after {
        content: "";
        display: block;
        width: 0;
        height: 1px;
        background: #C9A84C;
        transition: width 0.3s;
      }
      .nav-link:hover::after { width: 100%; }

      ::selection { background: #C9A84C; color: #000; }
    </style>
    <link rel="stylesheet" href="/index.css" />
  </head>
  <body>
    <div id="root"></div>
    <div class="bg-noise"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>
```

**Step 5: Create empty `index.css`**

```css
/* Simon Templar Villas — custom styles */
```

**Step 6: Install dependencies**

Run: `cd simon-templar-villas && npm install`
Expected: `node_modules/` created, no errors

**Step 7: Commit**

```bash
git add simon-templar-villas/package.json simon-templar-villas/tsconfig.json simon-templar-villas/vite.config.ts simon-templar-villas/index.html simon-templar-villas/index.css
git commit -m "feat: scaffold simon-templar-villas standalone project"
```

---

### Task 2: Create placeholder images folder + prompts file

**Files:**
- Create: `simon-templar-villas/public/images/.gitkeep`
- Create: `simon-templar-villas/prompts/image-prompts.md`

**Step 1: Create image directories**

```bash
mkdir -p simon-templar-villas/public/images
touch simon-templar-villas/public/images/.gitkeep
```

**Step 2: Create `prompts/image-prompts.md`**

This file contains ALL image generation prompts for nano banana. Copy the prompts from the design doc:

```markdown
# Simon Templar Villas — Image Generation Prompts

Use these prompts with nano banana to generate all site imagery.

## 1. Simon Templar Portrait (`simon-portrait.jpg`)
Cinematic portrait of a mysterious man in his 50s, seen from behind or in deep shadow, only the silhouette and jawline visible. He stands on a brutalist concrete terrace overlooking a tropical coastline at golden hour. Wearing a linen shirt, slightly weathered. Balinese frangipani petals on the ground. The light catches a thin gold ring on his hand. Film grain, Kodak Portra 400 aesthetic. No face visible — only presence. Shot by Gregory Crewdson.

## 2. Hero — Entrance (`hero.jpg`)
Brutalist concrete entrance gate overgrown with tropical vegetation, Bali. A name carved into raw concrete stone, barely visible. Morning golden hour light filtering through palm fronds onto the concrete. Ironwood door slightly ajar. Frangipani flowers on the ground. Cinematic, moody, film grain. Shot on medium format, shallow depth of field. Gregory Crewdson meets Tadao Ando.

## 3. Villa 1 — The Alibi (`villa-alibi.jpg`)
Brutalist concrete villa infinity pool dissolving into Indian Ocean, Bali coast. Raw concrete walls, ironwood louvers casting geometric shadow patterns. Golden hour, warm light. Minimal furniture, linen daybed. Black volcanic sand beach visible below. Architectural photography, cinematic mood. Dwell Magazine aesthetic.

## 4. Villa 2 — The Halo (`villa-halo.jpg`)
Interior of a brutalist tropical villa, Bali. A perfect circular opening in the concrete roof casting a ring of sunlight on polished concrete floor. Courtyard garden visible through floor-to-ceiling openings. Ironwood staircase carved from single tree. Leather and linen furniture. Morning light. Architectural Digest meets wabi-sabi. Medium format film aesthetic.

## 5. Villa 3 — The Calling Card (`villa-calling-card.jpg`)
Private walled tropical villa entrance, Bali. Narrow corridor of frangipani trees leading to an opening revealing double-height concrete interior. Plunge pool surrounded by volcanic stone. Polished concrete floors reflecting light. Minimal, monastic, powerful. Shot from the corridor looking in. Cinematic depth, film grain. Tadao Ando tropical brutalism.

## 6. Location — Aerial (`location-aerial.jpg`)
Aerial view of Bali coastline where rice terraces meet black sand beach. Pererenan area, morning mist. Three concrete structures barely visible among tropical canopy. Indian Ocean waves. Cinematic drone shot, golden hour. Film grain, desaturated greens and warm golds.

## 7-10. Atmosphere Details (for story section)

### `detail-ironwood.jpg`
Close-up of ironwood grain texture with morning light, tropical setting. Minimal, abstract, warm tones.

### `detail-concrete.jpg`
Concrete wall detail with tropical plant shadow cast on it. Brutalist texture, Bali. Warm golden light, film grain.

### `detail-materials.jpg`
Leather and linen textures on concrete surface. Frangipani flower. Minimal still life, wabi-sabi. Kodak Portra colors.

### `detail-ocean-frame.jpg`
Ocean view through brutalist concrete frame, Bali. Black sand beach, morning mist. Cinematic, minimal.
```

**Step 3: Commit**

```bash
git add simon-templar-villas/public/images/.gitkeep simon-templar-villas/prompts/
git commit -m "feat: add image generation prompts for nano banana"
```

---

### Task 3: Build the core app — Preloader + App shell

**Files:**
- Create: `simon-templar-villas/index.tsx`

**Step 1: Create `index.tsx` with imports, data, animation utilities, Preloader, and App shell**

This is the foundation. Build these components:

1. **Imports** — React, ReactDOM, Framer Motion, GSAP, Lenis, Lucide icons
2. **Villa data array** — 3 villas with id, name, tagline, description, templarNote, specs, image path
3. **Animation utilities** — `RevealHeading`, `FadeIn`, `slowTransition` (copy pattern from ERAISE)
4. **ScrollProgress** — thin gold bar at top
5. **ParticleCursor** — gold dust particles on mouse move (adapt ERAISE, use #C9A84C)
6. **Preloader** — GSAP timeline:
   - SVG halo circle draws itself (stroke-dashoffset animation)
   - "SIMON TEMPLAR" text fades in letter by letter
   - Progress bar
   - Exit fade
7. **App shell** — Lenis init, loading state, AnimatePresence for preloader, renders all sections

**Villa data structure:**

```ts
const villas = [
  {
    id: "the-alibi",
    name: "The Alibi",
    tagline: "The one closest to the sea",
    description: "You hear the waves before you see them. Raw concrete frames an infinity edge that dissolves into the Indian Ocean. Ironwood louvers filter the light into patterns that shift with the hour. Two bedrooms. Both face the water. Neither has curtains — there's nothing to hide from here.",
    templarNote: "Templar's favorite, they say. Though no one can confirm he ever slept here.",
    specs: { bedrooms: 2, pool: "Infinity edge", sea: "30 meters" },
    image: "/images/villa-alibi.jpg",
  },
  {
    id: "the-halo",
    name: "The Halo",
    tagline: "The one that catches the first light",
    description: "Set slightly higher than the others, The Halo catches the first light. A circular opening in the roof casts a perfect ring of sun across the living floor each morning — an accident of architecture, or something more deliberate. Three bedrooms. A courtyard garden you'll never want to leave. The ironwood staircase was carved from a single tree.",
    templarNote: "The locals call it 'the one with the eye.' They mean the roof. Probably.",
    specs: { bedrooms: 3, pool: "Private plunge", sea: "50 meters" },
    image: "/images/villa-halo.jpg",
  },
  {
    id: "the-calling-card",
    name: "The Calling Card",
    tagline: "The most private of the three",
    description: "Walled on all sides, entered through a corridor of frangipani that narrows before it opens. Inside: double-height ceilings, polished concrete, a plunge pool surrounded by volcanic stone. Two bedrooms upstairs, a studio below that could be anything you need it to be.",
    templarNote: "A stick figure with a halo was found scratched into the concrete during construction. The workers didn't do it. The architect swears she didn't either.",
    specs: { bedrooms: 2, pool: "Volcanic stone plunge", sea: "40 meters" },
    image: "/images/villa-calling-card.jpg",
  },
];
```

**Step 2: Verify dev server starts**

Run: `cd simon-templar-villas && npm run dev`
Expected: Vite starts on http://localhost:3001, preloader animates, app shell renders

**Step 3: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add app shell with preloader and animation utilities"
```

---

### Task 4: Build Navbar + Hero section

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add Navbar component**

- Fixed nav, transparent → backdrop-blur on scroll
- Logo: "SIMON TEMPLAR" in Cinzel, gold halo circle SVG inline
- Desktop nav: The Story, The Villas, Location, Inquire (border button)
- Mobile: hamburger menu, full-screen overlay
- Scroll-to-section on click

**Step 2: Add Hero component**

- Full-screen, black background
- GSAP master timeline:
  1. Black fades to reveal hero image (brutalist entrance)
  2. Parallax on scroll
  3. Text reveals in sequence:
     - `"A familiar name etched into the entrance stone — no explanation."`
     - `SIMON TEMPLAR VILLAS` (large, Cinzel)
     - `Pantai Lima, Bali`
  4. Scroll indicator at bottom → points to "the-story"
- Use placeholder gradient/color block if image not yet generated

**Step 3: Verify hero loads and animates**

Run: `npm run dev`
Expected: Hero fades in, text reveals, scroll indicator appears

**Step 4: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add navbar and cinematic hero section"
```

---

### Task 5: Build The Story section

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add Story component**

Section id: `the-story`

Scroll-reveal fragments, alternating left/right with image placeholders:

Fragment 1: *"Was he the owner? A guest? A ghost? No one really knows."*
Fragment 2: *"The villas lie tucked into Pantai Lima, just steps from the sea, hidden in plain sight near the heart of Pererenan."*
Fragment 3: *"Concrete and calm. Leather and linen. Ironwood everywhere. Urban, but wild. Brutalist, but tropical."*
Fragment 4: *"They don't boast — they observe."*
Fragment 5: *"Individual and private, yet something ties them together. A scent of salt and timber. A curve in a wall that wasn't on the drawing. Details that weren't planned, but feel inevitable."*
Fragment 6: *"The work of Templar?"*
Fragment 7: *"Some say Simon Templar still lives around here. Or maybe he never existed at all. But these villas… this place… something is special."*

Each fragment uses `FadeIn` or `RevealHeading`. Atmosphere images (ironwood, concrete, materials, ocean) alternate between text blocks in a 2-column layout. On mobile: single column, text + image stacked.

Thin gold halo circle SVG as section divider before and after this section.

**Step 2: Verify scroll animations**

Run: `npm run dev`
Expected: Each fragment reveals on scroll, images fade in

**Step 3: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add story section with scroll-reveal fragments"
```

---

### Task 6: Build The Villas section

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add VillaItem component**

Each villa is a full-height section (similar to ERAISE's `CollectionItem`):
- Alternating layout (image left/right)
- Large image (aspect 3:4 on mobile, 4:5 on desktop)
- Content side:
  - Gold label: villa name
  - Tagline in italic serif
  - Description paragraph
  - Templar note in italic, slightly dimmer
  - Specs row: bedrooms | pool | distance to sea (small, uppercase, tracking)
  - "Inquire about this villa" button with arrow icon

**Step 2: Add Villas wrapper component**

Section id: `the-villas`

- Heading: "THE VILLAS" with `RevealHeading`
- Maps over `villas` array, renders `VillaItem` for each
- Gold halo divider between villas

**Step 3: Verify villa sections render**

Run: `npm run dev`
Expected: 3 villa sections with alternating layout, scroll reveals

**Step 4: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add villas section with 3 villa presentations"
```

---

### Task 7: Build Location section

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add Location component**

Section id: `location`

- Large atmospheric image (aerial Pererenan/Pantai Lima)
- Text overlay or below:

> *Pantai Lima is not where the tourists go. It's where the surfers disappear to, where the rice fields still reach the coast, where Pererenan keeps its last secrets. Five minutes to the black sand. Ten minutes to the best warungs in Bali. Zero minutes to silence.*
>
> *The villas sit between the sacred and the sea — exactly where Templar would have wanted them.*

- Simple location indicators (text, not Google Maps):
  - Pantai Lima Beach — 2 min walk
  - Pererenan center — 5 min
  - Canggu — 15 min
  - Ngurah Rai Airport — 45 min

**Step 2: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add location section"
```

---

### Task 8: Build Footer / Contact section

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add Footer component**

Section id: `inquire`

- Closing text:
> *Some say Simon Templar still lives around here. Or maybe he never existed at all. But if you're reading this… you've already found what he left behind.*

- Inquiry form:
  - Name (text input)
  - Email (email input)
  - Villa preference (select: The Alibi / The Halo / The Calling Card / Not sure yet)
  - Preferred dates (text input)
  - Message (textarea)
  - Submit button: "Send Inquiry" (gold border, hover fill)

- WhatsApp button: fixed bottom-right or in footer
- Bottom bar: copyright "Simon Templar Villas" + Instagram link

Style: dark bg (#050605), gold accents, minimal

**Step 2: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add footer with contact form and WhatsApp"
```

---

### Task 9: Add ambient audio controller

**Files:**
- Modify: `simon-templar-villas/index.tsx`

**Step 1: Add AudioController component**

Adapted from ERAISE:
- Ambient ocean/gamelan sound (find royalty-free Bali/ocean audio URL from Pixabay)
- Fixed button bottom-right (above WhatsApp if both exist)
- Gold icon, mute/unmute toggle
- Starts muted (respect autoplay policy)

**Step 2: Commit**

```bash
git add simon-templar-villas/index.tsx
git commit -m "feat: add ambient audio controller"
```

---

### Task 10: Polish and final integration

**Files:**
- Modify: `simon-templar-villas/index.tsx`
- Modify: `simon-templar-villas/index.css`

**Step 1: Add gold halo SVG section dividers**

A thin gold circle (~60px) with opacity 0.3 used between major sections.

**Step 2: Ensure all scroll-to navigation works**

Test all nav links scroll to correct sections.

**Step 3: Verify responsive design**

Check mobile (375px), tablet (768px), desktop (1440px).

**Step 4: Test production build**

Run: `cd simon-templar-villas && npm run build && npm run preview`
Expected: Clean build, no errors, preview works on port 4173

**Step 5: Commit**

```bash
git add simon-templar-villas/
git commit -m "feat: polish simon templar villas site — final integration"
```

---

## File Structure (final)

```
simon-templar-villas/
├── docs/plans/
│   ├── 2026-02-21-simon-templar-villas-design.md
│   └── 2026-02-21-simon-templar-implementation.md
├── prompts/
│   └── image-prompts.md
├── public/
│   └── images/
│       ├── .gitkeep
│       └── (generated images go here)
├── index.html
├── index.css
├── index.tsx          ← entire app
├── package.json
├── tsconfig.json
└── vite.config.ts
```
