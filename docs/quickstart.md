# RC1 quick start

See README for CLI commands. Copy an examples/*-rc1.json to private/ and put approved assets in public/jobs/. Use relative paths such as jobs/product.png. Set duration to 6, 15 or 30; fit=contain avoids cropping, cover may crop. Brand colors are six-digit hex. A logo is optional, supplied as a local image; text/logo are never synthesized. The original source media stays unchanged. Video trim/loop and audio mix are limited; supply footage at least as long as the chosen campaign. Captions are an ordered array of {start,end,text} in seconds.

Render one job in each format with npm run campaign -- private/job.json square out/square.mp4 (repeat vertical/wide). Do not use CI for private jobs. CHROMIUM_PATH may point to a compatible local Chrome binary.

Review video and frame previews before publication. QA validates only the supplied JSON, contrast, asset paths, codec, duration and resolution. A PASS does not certify visual quality.
