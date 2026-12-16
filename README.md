# VIDI Motion Studio 0.7.0-rc.1
Local, frame-driven motion graphics and campaign video production. RC1 is not a production release.

## Quick start
Requires Node 22, FFmpeg (including ffprobe and SVG decoder for synthetic fixtures), Chrome Headless Shell and npm registry access.

```sh
npm ci
npm run check
node scripts/fixtures.mjs
npm test
npm run campaign -- examples/food-rc1.json square out/food.mp4
npm run campaign -- examples/commerce-rc1.json vertical out/commerce.mp4
npm run campaign -- examples/sports-rc1.json wide out/sports.mp4
npm run studio
```

Campaign JSON defines text, colors, layout, local image or video, optional audio and timed captions. Three formats, 6/15/30s. All demo artwork is synthetic; no customer material. The sports demo uses an FFmpeg-generated clip and a quiet test tone, not a finished soundtrack.

Private jobs: put assets in ignored public/jobs/ and JSON in ignored private/. Do not upload private jobs, assets, credentials, or their renders to public CI. Only render approved assets locally. The script validates asset paths and contrast; the output QA JSON verifies technical properties, not legal rights, copy accuracy, logo fidelity or aesthetics. Human approval is required.

See docs/tool-registry.md for all 20 tools and integration status. The existing Promo compositions remain available.
