# Production sign-off

**Audit date:** 2026-12-11  
**Build:** Godot 4.3 stable Web release; WASM SHA-256 `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9`; PCK SHA-256 `DA140F548A09A0A7B7BCE345D91D4B7E3D1D1F8A0BE0DD1B029C2D051A1F5EDE`.

## Final verdict

**C. NOT READY FOR RELEASE**

## Evidence

- The local package builds and passes headless parse/core checks. A local browser at 390 x 844 loads WebGL 2 and
  completed targeted Normal Mode/game-over/restart and save-reload checks without observed browser errors. The
  service worker precached the runtime; offline reload reached the canvas on the preceding local export.
- The candidate export also passed service-worker cache failure isolation and responsive-frame checks across
  desktop dimensions (1280 x 800, 1366 x 768, and 1920 x 1080) plus a 390 x 844 mobile-sized viewport.
- Commit `612f69c` deployed successfully. Public testing confirmed r4 replaced stale r3 cached HTML/PCK, the
  deployed WASM/PCK hashes match the package, and Normal Mode runs without observed console or request errors.
- No physical iPhone/Safari test was performed.
- Devil Mode gameplay, the progression unlock route, and broader device/game QA remain incomplete.
- Audio playback is absent. Ads, purchases, and payment processing are not integrated.
- Full runtime third-party license verification is incomplete.

The deployment has passed a public-browser smoke test, but it is suitable only for continued public testing, not
public release approval. Physical iPhone/Safari testing and broader gameplay/legal review are still outstanding.

## Monetization status

| Feature | Implemented and tested? |
|---|---|
| Banner advertisements | No |
| Interstitial advertisements | No web provider |
| Rewarded advertisements | No web provider |
| In-game purchases | No web purchase provider; premium purchase controls unavailable |
| Payment processing | No |

## Manual actions required

1. Run physical iPhone Safari and complete gameplay/progression QA, including Devil Mode.
2. Complete runtime license/third-party notices review.
3. Resolve any findings and update the sign-off before announcing a public release.
