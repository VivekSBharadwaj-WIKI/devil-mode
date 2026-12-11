# Final deployment report

**Audit/build date:** 2026-12-11  
**Package:** `DEVIL_MODE/web_github_pages/`  
**Repository:** [VivekSBharadwaj-WIKI/devil-mode](https://github.com/VivekSBharadwaj-WIKI/devil-mode)
**Public URL:** [https://viveksbharadwaj-wiki.github.io/devil-mode/](https://viveksbharadwaj-wiki.github.io/devil-mode/)
**Status:** Commit `9ea1f2e` deployed successfully. Public testing found its r3 service-worker cache served stale
HTML/PCK. The r4 cache-busting fix is locally verified but not yet pushed; it needs another Pages deployment and
live verification.

## What was independently checked

- The deployment folder contains the custom HTML shell, JavaScript, WASM, PCK, audio worklet, manifest, icons, and
  service worker. HTML, manifest, and worker references are relative and support a project-site subpath.
- Godot 4.3 stable headless editor parse and `tests/test_core.gd` passed; a fresh release export completed.
- WASM is 35,376,909 bytes with SHA-256
  `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9`. PCK is 81,904 bytes with SHA-256
  `DA140F548A09A0A7B7BCE345D91D4B7E3D1D1F8A0BE0DD1B029C2D051A1F5EDE`.
- The package was served locally over HTTP. The exported build loaded WebGL 2, Normal Mode gameplay started, and
  no page errors, console errors, or failed requests were observed.
- Frame and canvas matched at 1366 x 768 (432 x 768), 1920 x 1080 (607.5 x 1080), 1280 x 800 (450 x 800), and
  390 x 844 (390.4 x 694.0). Gameplay was reached in desktop and mobile-sized browser viewports.
- The service worker installed its versioned cache, precached the runtime, and passed repeat-visit and online-reload
  checks. A cache-write failure simulation confirmed the game response still resolves. Offline cache startup was
  separately verified on the preceding local export; this revision uses the same worker logic with an updated
  cache key.
- The public browser was controlled by the r3 worker and returned a 3,938-byte cached shell and 145,920-byte PCK.
  Cache-busted public asset requests returned the new 4,277-byte HTML and 81,904-byte PCK. Public HEAD checks
  reported `application/wasm` for WASM and `application/octet-stream` for PCK.
- The package's WASM is stored as a normal Git file; no Git LFS filter applies.

## Not verified

- The r4 worker has not yet been pushed or deployed. Repeat public browser loading, cache-update behavior,
  project-subpath loading, and gameplay checks after its Pages deployment completes.
- No physical iPhone or Safari session was performed. A 390 x 844 desktop-browser viewport is not a device test.
- Devil Mode progression/unlock, comprehensive shop/menu coverage, long-run performance, and every gameplay edge
  case remain unverified.
- This build has no audio playback, ad provider, web purchase provider, or payment processing.

GitHub Pages is static HTTPS hosting and does not apply Cloudflare `_headers` configuration. Thread support is
disabled, and the custom shell disables the cross-origin-isolation helper. Verify the live WASM MIME type and PCK
response after deployment.

## Publish from Windows

The local `origin` is already set to the repository above. Commit and push the verified r4 follow-up from this folder:

```powershell
git push origin main
```

Check the repository **Actions** tab for the Pages deployment, then verify the URL above and the root page,
`index.js`, `index.wasm`, `index.pck`, `manifest.webmanifest`, and `sw.js`. In **Settings > Pages**, confirm
deployment from `main` and `/(root)`.

Do not treat localhost QA as verification of the updated public build.
