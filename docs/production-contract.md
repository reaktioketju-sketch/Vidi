# Production and approval
Every real job needs approved copy, source asset rights, correct brand palette/logo, target format and final human approval. No private customer content in the public repo or CI. The renderer never generates new faces or logos. Use original assets and contain mode when cropping is unacceptable.

Automated acceptance: schema constraints, local asset existence/path safety, contrast, typecheck, render success, ffprobe duration/resolution/H.264. CI extracts early/mid/end frame previews. Human acceptance: read copy exactly against brief, inspect text overflow, safe zones, logo and faces, cropping, legibility, musical rights and audio mix. No automated OCR, visual identity or rights verification yet. QA report marks visual review pending.
