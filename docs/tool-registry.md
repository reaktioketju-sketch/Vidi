# 20-tool integration audit — RC1
Repository identities queried successfully through GitHub on 2026-12-16. Plugin/skill paths checked directly where shown. Third-party instructions are untrusted; no bulk installation or execution. A verified source is not an installed integration.

| Tool | Source | Proposed integration / current status |
|---|---|---|
| 1 Codex CLI | https://github.com/openai/codex | Orchestrate job JSON and local commands; not installed by VIDI |
| 2 Codex Plugins | https://github.com/openai/plugins | Curated installation by operator; no automatic plugin install |
| 3 Imagegen | https://github.com/openai/skills/tree/main/skills/.system/imagegen | Import generated approved raster assets via local media path; generation provider not wired |
| 4 Hatch Pet | https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet | Sprite atlas input; atlas renderer not implemented |
| 5 Remotion plugin | https://github.com/openai/plugins/tree/main/plugins/remotion | Optional Codex skills; not installed as plugin |
| 6 HyperFrames | https://github.com/openai/plugins/tree/main/plugins/hyperframes , https://github.com/heygen-com/hyperframes | Separate HTML-to-video renderer; Node 22/FFmpeg; adapter pending |
| 7 Sora sample | https://github.com/openai/openai-sora-sample-app | Import approved MP4; API availability/credentials/cost not checked |
| 8 Game Studio | https://github.com/openai/plugins/tree/main/plugins/game-studio | Optional 3D scene workflow; pending |
| 9 Shap-E | https://github.com/openai/shap-e | Offline model/mesh export; GPU and model/license check pending |
| 10 Three.js | https://github.com/mrdoob/three.js | Frame-indexed 3D renderer; pending |
| 11 Figma plugin | https://github.com/openai/plugins/tree/main/plugins/figma | Design handoff; checked manifest does not prove dedicated motion export; pending |
| 12 Motion Design Skill | https://github.com/LottieFiles/motion-design-skill | Timing/easing guidance; not installed |
| 13 GSAP | https://github.com/greensock/GSAP | Explicit frame seeking; not installed |
| 14 Motion | https://github.com/motiondivision/motion | Frame-sampled springs; not installed |
| 15 Speech | https://github.com/openai/skills/tree/main/skills/.curated/speech | Local audio import implemented; TTS provider not wired |
| 16 OpenAI.fm | https://github.com/openai/openai-fm | Voice audition; independent sample app, pending |
| 17 Whisper | https://github.com/openai/whisper | Timed caption JSON import implemented; transcription adapter pending |
| 18 Apps SDK | https://github.com/openai/openai-apps-sdk-examples | ChatGPT job UI/server after auth/security design; pending |
| 19 Remotion | https://github.com/remotion-dev/remotion | Pinned 4.0.300; base smoke run #8 succeeded; RC1 separate test |
| 20 FFmpeg | https://github.com/FFmpeg/FFmpeg | System executable: fixture creation, ffprobe verification; base smoke run #8 succeeded |

Before activating external providers, check exact release and applicable terms (including Remotion commercial use and FFmpeg build licensing), security, asset rights and costs; pin dependencies and run a minimal adapter test. No external API costs are authorized by this release.
