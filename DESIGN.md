# DESIGN.md — NADIKA Coffee & Eatery

Spesifikasi sistem desain & koreografi animasi untuk **NADIKA Coffee & Eatery** (*Dandenong Ranges, Olinda, Melbourne, Australia*) berdasarkan standar **SELF-anti-slop-frontend v2**.

---

## 1. Visual World & Identitas
- **Tipe Bisnis:** Tipe C (*Brand Story / F&B / Hospitality*)
- **Surface Mode:** *Experience + Persuade*
- **Visual World:** **W7 (*Serene Botanical / Architectural Luxury*) × W2 (*Warm Editorial Craft*)** — estetika *Moody 35mm Editorial Dusk*.
- **Materiality & Radius:** Kartu editorial `16px–24px`, Frosted Acrylic Slab (`surface-acrylic`) dengan bevel specular atas `1px`, Architectural Underline-Only form inputs, transisi seksi kurva kontur perbukitan, serta tekstur analog film grain PNG lokal (`public/images/film-grain.png`).

---

## 2. Multi-Band Chromatic Rhythm (WCAG-AA Verified)

| Band | Token Scope | Latar Utama | Permukaan | Tinta Utama | Aksen |
|---|---|---|---|---|---|
| **Hero & Sky Dusk** | `:root` | `#1D1410` -> `#362318` | `#261A14` | `#F4EFE6` | `#A83226` / `#E5A052` |
| **Warm Cream Menu** | `[data-band="cream"]` | `#F4EFE6` | `#FAF7F2` | `#1D1410` | `#A83226` |
| **Espresso Dusk Gallery** | `[data-band="dusk"]` | `#211612` | `#281C16` | `#F4EFE6` | `#E5A052` |
| **Hilltop Forest Location** | `[data-band="forest"]` | `#1F281E` | `#263325` | `#F4EFE6` | `#E5A052` |

---

## 3. Tipografi Monumental & Editorial Typecraft
- **Display / Editorial Serif:** `Playfair Display` (`400`, `500`, `600`, `italic 400`) — memanfaatkan *Mixed Upright + Italic Emphasis* (`.type-italic-accent`).
- **UI & Body Sans:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`).
- **Handwritten Atmosphere Note:** `Caveat` (`500`, `600`) khusus tagar `#NadikaDiAtasAwan` dan catatan personal.
- **Fluid Scale:**
  - `--text-display`: `clamp(2.45rem, 5.2vw, 4.45rem)`
  - `--text-h2`: `clamp(1.9rem, 3.5vw, 3.1rem)`
  - `--text-statement`: `clamp(1.5rem, 3.05vw, 2.65rem)`
  - `h1, h2 { text-wrap: balance; }`, `tabular-nums` pada angka indeks & waktu.

---

## 4. Archetype Komponen
- **Navbar:** Floating Glass Pill (`is-scrolled`) + Scroll-Spy hairline underline + Sibling Dimming + **Live Melbourne Presence Badge** (`Australia/Melbourne` jam lokal & status buka / Golden Hour) + Procedural Web Audio Hill-Breeze Synth + Focus-Trapped Mobile Drawer.
- **Form:** **W7 Frosted Acrylic Slab + Architectural Underline-Only Inputs** + 3-stage celebration feedback (tactile ripple + loading -> particle burst + SVG checkmark draw -> accessible toast + popup-blocked recovery).
- **Footer:** Balanced 3-Column Grid (`5-3-4`) + `FooterHorizonScene` (parallax setting sun, monumental italic `Nadika` watermark, drifting clouds, 3-layer Dandenong Ranges ridges).
- **Ikon:** 100% single-family `lucide-react` (`strokeWidth: 1.5`) + matching `1.5px` custom `TikTokIcon`.

---

## 5. Section-by-Section Motion Choreography Sheet

| Seksi | Pola v2 | Trigger / Scrub | Fallback `prefers-reduced-motion` |
|---|---|---|---|
| **Global Scroll** | Tuned Lenis (`lerp: 0.14`, `wheelMultiplier: 1.05`) + `ScrollProgressBar` + `ContextualCursor` (`S13`) | Synced `gsap.ticker` + `ScrollTrigger.update` | Native scroll; cursor & parallax dinonaktifkan |
| **Hero** | LCP-safe masked lines (`< 0.65s`) + **S2** weighted depth scrub (`scrub: 0.45`) + drifting mist + fine-pointer mouse parallax | Load + `top top -> bottom top` | Konten langsung `opacity: 1`; mist statis |
| **Cerita & Atmosfer** | **S1** Scroll-Scrubbed Text Illumination (`scrub: true`) + scrubbed golden-to-espresso sky + bidirectional clip-path curtain + Interactive Golden-Hour Mood Preview | `top 84% -> bottom 42%` (`S1`) + `clamp(top 92%)` | Manifesto & foto langsung `opacity: 1` |
| **Menu Nadika** | Master-Detail Spotlight + `quickTo` 3D tilt & golden sheen + sliding pill (`ResizeObserver`) + **S14** Sibling Dimming + `data-cursor-label="Detail"` | Bidirectional `clamp(top 92%)` + pointer/keyboard/swipe | Transisi instan tanpa tilt |
| **Galeri & `/galeri`** | Horizontal filmstrip + GPU `scaleX` progress hairline + **S13** `"Lihat"`/`"Jelajahi"` cursor + **S15** View Transitions API + **S7** 35mm Optical Rack-Focus (`blur(9px) -> 0`) di `/galeri` | Bidirectional + `scrub: 0.35` (`S7`) | Foto langsung tajam `blur(0)` |
| **Lokasi & Reservasi** | Bidirectional reveals + 3-stage burst/SVG checkmark/toast + error recovery | `clamp(top 92%)` + form submit | Loading `60ms`, checkmark langsung penuh |
