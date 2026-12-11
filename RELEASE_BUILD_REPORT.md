# Release build report

**Build date:** 2026-12-11  
**Engine:** Godot 4.3 stable (`77dcf97d8`)  
**Preset:** Web, release template; Compatibility renderer; extension and thread support disabled.

## Final exported runtime

| File | Bytes | SHA-256 |
|---|---:|---|
| `index.wasm` | 35,376,909 (33.738 MiB) | `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9` |
| `index.pck` | 81,904 | `DA140F548A09A0A7B7BCE345D91D4B7E3D1D1F8A0BE0DD1B029C2D051A1F5EDE` |

The WASM is a standard file, not a Git LFS pointer. It is below GitHub's 100 MiB per-file hard limit and above
Cloudflare Pages' 25 MiB dashboard upload limit. No features or engine modules were removed to reduce size.

The PCK contains the tracking-hazard type fix, numeric save-load fix, accurate web privacy copy, and restart flow
fix. `index.html` declares the exact PCK/WASM byte lengths. The service-worker cache key includes the WASM and PCK
SHA-256 prefixes plus a behavior revision: `devil-mode-cache-fe5cebc59075-da140f548a09-r4`.

The earlier release-template size reduction compared with the debug deploy was measured before this final source
update; see [EXPORT_REPORT.md](./EXPORT_REPORT.md) for template/optimization details. Binaryen optimization remains
unavailable because Windows Application Control blocked the executable. No custom template or module pruning was
used.

## Validation

- Headless editor parse: passed.
- Core test script: passed, including compilation of all 15 project scripts and integer/float save round-trip checks.
- Headless release export: passed.
- Local HTTP browser load and normal-mode runtime smoke test: passed without console, page, or request failures.
- The r4 candidate service worker precached the full runtime and passed first-install/repeat/online-reload tests.
  Offline reload reached the canvas on the preceding local export; r4 passed offline-cache fallback and
  cache-write failure simulations. Install fetches bypass same-URL host HTTP caches with a version query, and
  browser checks confirmed the cache contains the current 4,363-byte shell and 81,904-byte PCK.
- Exported shell keeps a 540 x 960 canvas in a centered, aspect-preserving desktop/mobile frame; measured at
  1366 x 768, 1920 x 1080, 1280 x 800, and 390 x 844.
- Service-worker response cloning, online reload, repeat visit, offline fallback, and cache-write failure isolation
  passed local exported-build/browser checks; offline page reload was tested on the preceding local export.
- Web export exclusions keep generated deployment/export folders out of the game PCK; the final candidate loads
  and runs without those packaging artifacts.
- Public WASM and PCK MIME types and lengths were checked. Public testing found the deployed r3 worker cached stale
  same-URL HTML/PCK; the locally verified r4 follow-up must be pushed and verified publicly. iPhone Safari is not
  tested.

See [GAMEPLAY_QA_REPORT.md](./GAMEPLAY_QA_REPORT.md) and [FINAL_KNOWN_ISSUES.md](./FINAL_KNOWN_ISSUES.md) for scope
and remaining release blockers.
