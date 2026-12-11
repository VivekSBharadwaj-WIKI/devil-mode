# Final deployment report

**Audit/build date:** 2026-12-11  
**Package:** `DEVIL_MODE/web_github_pages/`  
**Repository:** [VivekSBharadwaj-WIKI/devil-mode](https://github.com/VivekSBharadwaj-WIKI/devil-mode)
**Public URL:** [https://viveksbharadwaj-wiki.github.io/devil-mode/](https://viveksbharadwaj-wiki.github.io/devil-mode/)
**Deployed commit:** `612f69cc9693082bf878adceb47b0a78d2a5e1af`
**Pages workflow:** [Run 48784282915](https://github.com/VivekSBharadwaj-WIKI/devil-mode/actions/runs/48784282915) — success.

## Release verification

- The release was exported with Godot 4.3 stable (`77dcf97d8`) using the Web release template. Headless editor
  parsing and `tests/test_core.gd` passed. The game PCK excludes generated deployment directories; the resulting
  build loaded and reached gameplay.
- `index.wasm`: 35,376,909 bytes, SHA-256
  `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9`.
- `index.pck`: 81,904 bytes, SHA-256
  `DA140F548A09A0A7B7BCE345D91D4B7E3D1D1F8A0BE0DD1B029C2D051A1F5EDE`.
- Public GETs returned HTTP 200 for HTML, JavaScript, WASM, PCK, manifest, worker, worklet, and icons. WASM is served
  as `application/wasm`, PCK as `application/octet-stream`, and the manifest as `application/manifest+json`.
  Public streamed downloads of WASM, PCK, and JS matched expected byte counts; WASM and PCK SHA-256 matched the
  local package.
- The public browser was first found controlled by the r3 worker, which had cached stale same-URL HTML/PCK. The r4
  worker fetches each install asset with a version query and `cache: "reload"`, then stores it under the canonical
  URL. After the update, only the r4 cache remained; it contained the current shell and 81,904-byte PCK.
- Public browser gameplay loaded Normal Mode at the project URL with no console/page errors or failed requests.
  At 1280 x 800, the centered canvas measured 450 x 800 and matched the shell. Local exported-build measurements
  also passed at 1366 x 768, 1920 x 1080, and 390 x 844.
- The WASM is committed as a regular Git blob (35,376,909 bytes); no Git LFS filter applies.

## Remaining limitations

- Physical iPhone/Safari testing, including touch/drag, rotation, persistence, Add to Home Screen, and offline
  behavior, was not performed. Desktop-browser mobile emulation is not a device test.
- Public offline reload was not tested. Offline reload succeeded on a preceding local export, and the final worker
  passed offline-cache fallback and cache-write failure simulations.
- Devil Mode progression/unlock, full menu/shop QA, long-run performance, and comprehensive device testing remain
  incomplete.
- The game has no audio playback, web advertising provider, web purchase provider, or payment processing.
- Full runtime third-party license review remains outstanding.

GitHub Pages serves the repository `main` branch at the project-site root. It does not use Cloudflare
`_headers`; thread support is disabled, so cross-origin isolation headers are not required.
