# MindMom AI progress

## Done
- Foundation, store, mock services, Dock with More menu
- Mother (11 pages), Family (4), Doctor (4), ASHA (4), Admin (3), Login with Demo Access, docs
- **Cinematic overhaul (this round)**
  - ScrollCraft engine integrated on the landing page (5 acts, cues, kinetic text, pan rail, magnet CTA); camera path and sculpture morph are driven by the engine's `--sc-p`
  - Three.js world: sky, terrain, reflective lake with mirrored rocks/sculpture, instanced grass + lavender, blooming flowers in the finale, motes
  - Three.js particle sculpture (12k desktop / 4.5k mobile points) with shape morph; scripted companion demo drives its states from the landing page
  - Dashboard `CompanionOrb` is real Three.js (6.5k / 2.6k points): idle, listening (expands), processing (contracts into rings and swirls), speaking (pulses), muted, ended
  - `MotherAtmosphere` 3D backdrop on all Mother pages (skipped on low-power / reduced motion / no WebGL)
  - 2D fallbacks and error boundaries; adaptive DPR guard

## Verified (actually run)
- `npx tsc --noEmit` clean; `npx next build` succeeds
- Headless Chromium with software WebGL: landing, companion demo (voice click -> scripted replies), Mother home, Mother companion orb (listening state), 390px mobile landing. No console errors; no horizontal overflow on mobile landing
- ScrollCraft confirmed mounted (`sc-ready`, `--sc-p` advancing 0 to 1 per act)

## NOT verified
- Real GPU performance and frame rate (software renderer only), real phones
- Speaking/processing/muted/ended orb states visually (code paths exist; only idle and listening were screenshotted)
- Reduced-motion and no-WebGL fallbacks (code written, not exercised)
- Doctor/ASHA/Family/Admin pages and the three demo workflows in a browser; eslint; accessibility audit

## Known gaps
No true bloom pass (glow sprite instead). Wellness garden page is still 2D SVG. Flowers are simple instanced geometry, not photoreal botany. See README for the rest.

## Next step
Test on a real device for FPS; tune particle counts; upgrade the garden page to Three.js; walk the demo workflows in a browser.
