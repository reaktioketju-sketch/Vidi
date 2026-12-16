# Local smoke test

Requires Node.js 20+ and a supported Chromium environment.

```sh
npm install
npm run check
npm run studio
npm run render
```

Other formats: `npx remotion render src/index.tsx PromoVertical out/vertical.mp4` or use `PromoWide`.

This is a minimal 15-second text animation, not a finished production engine. Versions are provisional until installation and rendering pass. Keep client assets in private/ and secrets in .env.
