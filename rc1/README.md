# VIDI 1.0 RC1

Local renderer in its own package. The root 0.7 Remotion workflows remain available.
Run from rc1/ on Linux with Node 24, Python 3, numpy, FFmpeg (libx264, AAC),
ffprobe, DejaVu Sans and a working Chrome with WebGL2 and SwiftShader.
Use trusted local inputs only. No model endpoints, stock asset APIs or cloud rendering.

    npm ci --ignore-scripts
    export HYPERFRAMES_BROWSER_PATH=/absolute/path/to/chrome
    export PETTERI_HOME=/absolute/path/to/unpacked-PETTERI-25
    python run.py
    python test_local.py

PETTERI_HOME is optional for video production. It contains core/ and parts/
with the user's installed Python dependencies including openai-agents (tested 0.28.0).
The bridge runs core25.Local with tracing off, checks zero model tokens,
uses check15 language rules, hashes reports, job specs and videos via core.py,
and creates a quality.packet and checkpoint locally. No synthetic review or release.
Run python petteri.py Veturin Alcocentrum Trade again to verify existing renders.
Keep private inputs, review data and builds outside version control.

Edit jobs.json to change timed chapter titles, background, accent, brand or score.
Shot times are absolute seconds within 15s. Preserve template keys. Portrait,
square and wide overrides work with node build.mjs Trade vertical followed by
python finish.py Trade. PREVIEW=1 python run.py creates stills in build/previews.
Set VIDI_CONTAINER=1 only in a dedicated isolated environment without Chrome sandbox support.
Use HF to override the local HyperFrames binary path if necessary.

    python edit.py Trade 3 "STORM SIIRTYY" "WEST BAY   /   #91"

Zero-based shot index. Renders only that interval, re-encodes the joined output,
creates a separate build/Trade-edit and refuses to replace an existing edit.
For a custom mesh use Blender 4.3 with --background product.blend --python blender.py
-- /absolute/path/product.obj, then set VIDI_OBJ to that file for the build.
This imports static geometry in a single brand material. No texture or rig import.
Keep the same environment when editing. For an optional Remotion handoff run
node remotion.mjs Trade. It copies a local demo to ../public/jobs and validates
build/Trade/remotion.json for the root campaign script. Check licensing before rendering.

QA checks decoded audio and frame variation, geometry, codec and timing.
The JS bundle includes third party timer, random and animation functions flagged by
HyperFrames lint. The scene uses a seeded layout and the GSAP clock. No claim
of cross-platform pixel equivalence. Human review of text, branding, motion and rights is required.
Demos are stylized mockups. The food offer is historical. No official sports assets.
