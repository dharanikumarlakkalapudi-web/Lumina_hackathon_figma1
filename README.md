# Lumina — Intelligent Safety Navigation (Frontend)

A clean, standalone, interactive frontend for **Lumina**, built directly from the Figma design system with zero backend setup, no API keys, and no cloud billing required.

- **Figma Design File:** https://www.figma.com/design/WF6QjByDVKR1qBBvHgoyKp
- **Stack:** React 19 + TypeScript + Vite + Lucide Icons + `Plus Jakarta Sans`

## Screens Included

1. **Sign In & Demo Mode** — Instant local login or one-click interactive demo mode.
2. **Home & Live Safety Map** — Stylized interactive Bengaluru safety map, searchable origin & destination autocomplete, saved quick places (`Home`, `Work`, `Campus`), AI Safety banner, and quick actions.
3. **Route Options** — Transport modes (`Walk`, `Cycle`, `2-Wheel`, `Car`, `Transit`), live **Safest First / Fastest First** sorting toggle, and ranked safety-scored route cards.
4. **Route Details & Safe Navigation** — Interactive route map with Safe Haven pins, Safety Score ring (`92/100`), 4-factor safety breakdown, live simulated navigation with Route Deviation alert modal, and Safe Havens on route.
5. **Emergency SOS & Safe Havens** — Pulsing SOS button with 3-second cancellable countdown, Motion Disturbance Guard, quick emergency call/GPS share actions, and filterable 24/7 verified Safe Havens.
6. **Community Reports** — Filterable Bengaluru hazard feed, community confirmation upvotes, and an interactive **Report Unsafe Area** form.
7. **Profile & Settings** — Emergency contacts manager, Saved Places editor, Safe-First default toggle, Motion Guard toggle, Journey History, and Light/Dark theme switch.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
