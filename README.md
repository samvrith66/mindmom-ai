# MindMom AI (frontend demo, CodeRed'26)

Maternal well-being and early-screening platform. **Frontend only.** Everything AI, voice, screening and alerting is simulated with synthetic data. MindMom is a screening and support tool, not a diagnostic or treatment system.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run lint       # type check (tsc --noEmit)
npm run build
```
Open `/login` and use **Demo Access**. "Reset demo data" is on the login page. Demo state persists only in this browser's localStorage (key `mindmom-demo-v1`).

## Demo workflows
1. **Mother -> Doctor -> ASHA -> Doctor.** As Mother: Companion, send a message or two, press Stop (saves a check-in and raises a mock alert). As Doctor: Alerts, Acknowledge/Review, "Assign ASHA follow-up". As ASHA: Tasks, add a note, "Mark visit completed". Back as Doctor: the alert shows Closed with the ASHA note.
2. **Mother -> Family -> Mother.** Mother: Talk to Someone, contact family. Family: Requests, "I will reach out". Mother: request shows Acknowledged. Revoke access in Mother Settings and the Family view empties immediately.
3. **ASHA offline sync.** ASHA: Offline, Go offline, submit an assisted check-in (queued), Restore connection (progress, then synced). Tick "Make the next sync fail" to see the failure and Retry states.

## Simulated vs working
| Simulated | Genuinely working (frontend) |
|---|---|
| AI companion replies, voice/mic, audio players | Forms, validation, navigation, all buttons |
| Authentication and roles (mock) | Shared state across all five roles |
| Screening questions (placeholders, not EPDS, unscored) | Breathing timer, journal CRUD, mood/charts |
| Alerts, concern levels, explainability bars | Consent toggles and revocation |
| Support requests, referrals, notifications | Tap-to-call 14416 / 112 (real numbers) |
| Offline queue and sync | Reduce motion / larger text settings |

## Visual stack (what is genuinely implemented)
- **ScrollCraft** (the installed skill's engine, vendored in `public/scrollcraft/`, mounted by `components/landing/ScrollCraftMount.tsx`): the landing page is five ScrollCraft acts (`pin`, `flow`, `pin`, `pan`, `pin`) using `data-sc-cue`, `data-sc-kinetic`, `data-sc-in`, `data-sc-parallax`, `data-sc-pan`, `data-sc-tilt`, `data-sc-magnet`, `data-sc-progress`. The 3D camera is driven by the `--sc-p` progress the engine publishes on each act.
- **Three.js / React Three Fiber**: `components/three/` holds the landing world (sky shader, terrain, lake with mirrored reflections, rocks, instanced swaying grass, lavender and blooming flowers, floating motes), the particle sculpture (up to 12,000 points morphing embrace -> orb -> blossom), `CompanionOrb` (dashboard orb, 6 states) and `MotherAtmosphere` (3D backdrop for Mother pages).
- **Adaptive quality** (`lib/webgl.ts`): fewer particles and no reflections on phones / low-memory devices, runtime DPR guard, reduced-motion freeze, render pause when off-screen, 2D fallbacks when WebGL is missing or throws.
- Screenshots: `docs/screenshots/`.

## Known gaps
No true bloom post-processing (an additive glow sprite stands in), the wellness garden page is still a 2D SVG, the Doctor/ASHA/Family/Admin screens have no 3D by design, no registration form, no interface translation (only the companion's replies), no doctor calendar grid, no ASHA home-visit scheduler / referral / doctor messaging, no admin system settings, no route guards, Hindi/Kannada text needs native review.

## Structure
`src/app` routes · `src/components` UI · `src/store` shared demo state · `src/services` mock + API config · `src/data` synthetic data · `src/types` interfaces · `docs/` integration notes.
