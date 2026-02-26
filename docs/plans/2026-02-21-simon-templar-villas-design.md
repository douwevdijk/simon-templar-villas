# Simon Templar Villas — Design Document

## Concept

Simon Templar — "The Saint" — was a fictional gentleman adventurer who was never caught and always left a halo calling card behind. The website IS that mystery. The visitor arrives in darkness, discovers traces, and ultimately finds three villas hidden on the coast of Bali. The story IS the experience.

**Creative Direction:** The Ghost of The Saint
**Audience:** Luxury travelers looking to book a villa in Bali
**Action:** Inquire via WhatsApp / contact form

---

## Site Flow

### 1. PRELOADER
Black screen. A thin gold line slowly draws a halo circle (The Saint's calling card). Below it, letter by letter: **SIMON TEMPLAR**. Everything fades except the halo, which dissolves into the hero.

### 2. HERO — Full screen, cinematic
**Visual:** Black slowly reveals brutalist concrete overgrown with tropical green. Morning light through palm leaves on raw concrete. A stone entrance with a name carved into it.

**Text (phased, scroll-reveal):**
> *A familiar name etched into the entrance stone — no explanation.*
>
> **SIMON TEMPLAR VILLAS**
>
> *Pantai Lima, Bali*

### 3. THE STORY — Scroll-based reveal
Alternating image and text, parallax, fragments appearing on scroll. The heart of the mystery.

**Copy:**
> *Was he the owner? A guest? A ghost? No one really knows.*

> *The villas lie tucked into Pantai Lima, just steps from the sea, hidden in plain sight near the heart of Pererenan.*

> *Concrete and calm. Leather and linen. Ironwood everywhere. Urban, but wild. Brutalist, but tropical.*

> *They don't boast — they observe.*

> *Individual and private, yet something ties them together. A scent of salt and timber. A curve in a wall that wasn't on the drawing. Details that weren't planned, but feel inevitable.*

> *The work of Templar?*

> *Some say Simon Templar still lives around here. Or maybe he never existed at all. But these villas… this place… something is special.*

Each sentence gets its own scroll moment, alternating with mood imagery (concrete, ironwood details, tropical shadow, ocean).

### 4. THE 3 VILLAS

Each villa is its own world, connected by Templar's invisible hand.

#### Villa 1 — "The Alibi"
> *The one closest to the sea. You hear the waves before you see them. Raw concrete frames an infinity edge that dissolves into the Indian Ocean. Ironwood louvers filter the light into patterns that shift with the hour. Two bedrooms. Both face the water. Neither has curtains — there's nothing to hide from here.*
>
> *Templar's favorite, they say. Though no one can confirm he ever slept here.*

#### Villa 2 — "The Halo"
> *Set slightly higher than the others, The Halo catches the first light. A circular opening in the roof casts a perfect ring of sun across the living floor each morning — an accident of architecture, or something more deliberate. Three bedrooms. A courtyard garden you'll never want to leave. The ironwood staircase was carved from a single tree.*
>
> *The locals call it 'the one with the eye.' They mean the roof. Probably.*

#### Villa 3 — "The Calling Card"
> *The most private of the three. Walled on all sides, entered through a corridor of frangipani that narrows before it opens. Inside: double-height ceilings, polished concrete, a plunge pool surrounded by volcanic stone. Two bedrooms upstairs, a studio below that could be anything you need it to be.*
>
> *A stick figure with a halo was found scratched into the concrete during construction. The workers didn't do it. The architect swears she didn't either.*

Each villa gets:
- Large mood photo/video
- Written text above
- Compact specs (bedrooms, pool, distance to sea)
- "Inquire about this villa" button

### 5. LOCATION — Pantai Lima, Pererenan

> *Pantai Lima is not where the tourists go. It's where the surfers disappear to, where the rice fields still reach the coast, where Pererenan keeps its last secrets. Five minutes to the black sand. Ten minutes to the best warungs in Bali. Zero minutes to silence.*
>
> *The villas sit between the sacred and the sea — exactly where Templar would have wanted them.*

Imagery of surroundings, subtle map indication, no Google Maps embed.

### 6. FOOTER / CONTACT

> *Some say Simon Templar still lives around here. Or maybe he never existed at all. But if you're reading this… you've already found what he left behind.*

**Action:** WhatsApp button + simple inquiry form (name, dates, which villa)

---

## Visual System

| Element | Choice |
|---------|--------|
| Background | Very dark green-black (#0A0F0A) |
| Accent | Aged gold (#C9A84C) — weathered, not shiny |
| Text | Warm white (#E8E4DC) |
| Heading font | Cinzel |
| Body font | Cormorant Garamond |
| Grain overlay | Yes, subtle film grain |
| Halo motif | Thin gold circle, recurring as section divider |

---

## Technical Stack (standalone project)

- React + Vite, single-file architecture
- GSAP for preloader + hero timeline
- Framer Motion for scroll reveals
- Lenis smooth scroll
- Tailwind CSS via CDN
- Particle cursor (adapted to gold dust)
- Ambient audio (Balinese gamelan / ocean)
- Own folder with own `package.json`, fully independent

---

## Image Generation Prompts

### Simon Templar Portrait
```
Cinematic portrait of a mysterious man in his 50s, seen from behind or in deep shadow, only the silhouette and jawline visible. He stands on a brutalist concrete terrace overlooking a tropical coastline at golden hour. Wearing a linen shirt, slightly weathered. Balinese frangipani petals on the ground. The light catches a thin gold ring on his hand. Film grain, Kodak Portra 400 aesthetic. No face visible — only presence. Shot by Gregory Crewdson.
```

### Hero Image — Entrance
```
Brutalist concrete entrance gate overgrown with tropical vegetation, Bali. A name carved into raw concrete stone, barely visible. Morning golden hour light filtering through palm fronds onto the concrete. Ironwood door slightly ajar. Frangipani flowers on the ground. Cinematic, moody, film grain. Shot on medium format, shallow depth of field. Gregory Crewdson meets Tadao Ando.
```

### Villa 1 — The Alibi
```
Brutalist concrete villa infinity pool dissolving into Indian Ocean, Bali coast. Raw concrete walls, ironwood louvers casting geometric shadow patterns. Golden hour, warm light. Minimal furniture, linen daybed. Black volcanic sand beach visible below. Architectural photography, cinematic mood. Dwell Magazine aesthetic.
```

### Villa 2 — The Halo
```
Interior of a brutalist tropical villa, Bali. A perfect circular opening in the concrete roof casting a ring of sunlight on polished concrete floor. Courtyard garden visible through floor-to-ceiling openings. Ironwood staircase carved from single tree. Leather and linen furniture. Morning light. Architectural Digest meets wabi-sabi. Medium format film aesthetic.
```

### Villa 3 — The Calling Card
```
Private walled tropical villa entrance, Bali. Narrow corridor of frangipani trees leading to an opening revealing double-height concrete interior. Plunge pool surrounded by volcanic stone. Polished concrete floors reflecting light. Minimal, monastic, powerful. Shot from the corridor looking in. Cinematic depth, film grain. Tadao Ando tropical brutalism.
```

### Location — Pantai Lima / Pererenan
```
Aerial view of Bali coastline where rice terraces meet black sand beach. Pererenan area, morning mist. Three concrete structures barely visible among tropical canopy. Indian Ocean waves. Cinematic drone shot, golden hour. Film grain, desaturated greens and warm golds.
```

### Atmosphere Details (for story section)
```
Close-up of ironwood grain texture with morning light, tropical setting. Minimal, abstract, warm tones.
```
```
Concrete wall detail with tropical plant shadow cast on it. Brutalist texture, Bali. Warm golden light, film grain.
```
```
Leather and linen textures on concrete surface. Frangipani flower. Minimal still life, wabi-sabi. Kodak Portra colors.
```
```
Ocean view through brutalist concrete frame, Bali. Black sand beach, morning mist. Cinematic, minimal.
```
