# FOUR DAYS

> *Four days. One ordinary life. Too many barriers.*

An interactive, illustrated indie narrative game following **Yukta**, an Indian schoolgirl, through four ordinary days of menstruation — exploring affordability, school washroom access, water, soap, privacy, stigma, friendship, and hope.

## Highlights

- **Illustrated Storybook Art Direction**: Hand-painted watercolor/gouache scenes (`public/assets/scenes/`) paired with custom animated SVG backdrops for Yukta's sunlit bedroom and the quiet school washroom corridor.
- **Expressive Animated Characters**: Articulated `Yukta`, companion `Meera Didi` (older-sister tutor), `Ananya`, `Shalini Ma'am`, `Dadi`, `Riya`, and the neighborhood shopkeeper with smooth walking transitions, breathing cycles, blinking, lip-sync, and scene-adaptive rim lighting.
- **Complete Guest Demo + 4 Playable Days**:
  - Guest Demo (`A Morning Like Any Other`) with interactive tutorial and resource preview.
  - Day 1 (`The Ordinary Morning`) · Day 2 (`Between Two Bells`) · Day 3 (`What Nobody Says Out Loud`) · Day 4 (`The Last Bell`).
  - Dynamic resources starting at **₹40 Money**, **72% Comfort**, **70% Privacy**, and **100% Attendance**.
  - Cross-day consequence flags leading to **4 distinct endings** (`A Shared Shelf`, `Carried Quietly`, `An Empty Desk`, `Small Light, Long Road`).
- **Complete Multilingual Support & Female Voice Narration**: English, Nepali (`नेपाली`), and Hindi (`हिन्दी`) across the entire story, hotspots, tutor guidance, choices, endings, and UI. Uses the browser's free Web Speech API with intelligent female voice matching, anti-overlap lifecycle control, and graceful subtitle-only fallback.
- **Procedural Web Audio Soundscape**: Scene-specific warm indie chords, ambient cues (morning birds, dripping washroom tap, dusk crickets), and tactile interaction SFX — zero external audio dependencies.
- **Local-First Persistence (Backend Ready)**: Guest demo progress is strictly isolated from local player profiles in `localStorage`. Clean adapter in `src/services/progressService.js` + ready-to-run PostgreSQL/RLS schema in `supabase/migrations/001_initial_schema.sql` for wiring Supabase Auth later.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying to Vercel

`vercel.json` is preconfigured with SPA rewrites. Import the repository into Vercel and deploy with default Vite settings (`npm run build` → `dist`).

## Connecting Supabase Later

1. Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor.
2. Copy `.env.example` to `.env` and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (never expose a `service_role` key).
3. Install `@supabase/supabase-js` and swap the adapter functions inside `src/services/progressService.js`.

## Voice Narration Notes

The game uses the browser's built-in **Web Speech API** (zero cost, no API keys required):
- **English**: selects `en-IN` / `en-GB` / `en-US` natural female voices.
- **Hindi**: selects `hi-IN` female voices (e.g., Swara / Kalpana / Google हिन्दी).
- **Nepali**: selects `ne-NP` female voice when installed on the OS; gracefully falls back to a Devanagari `hi-IN` female voice or subtitle mode if absent.
- Optional paid upgrade later: Azure AI Speech Neural TTS (`en-IN-NeerjaNeural`, `hi-IN-SwaraNeural`, `ne-NP-HemkalaNeural` — ~$16 per 1M characters after the free 0.5M chars/month tier).
