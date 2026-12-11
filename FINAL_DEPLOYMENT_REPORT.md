# Final deployment report

**Audit/build date:** 2026-12-11  
**Package:** `DEVIL_MODE/web_github_pages/`  
**Deployment status:** Not published; no public URL or GitHub repository was available to verify.

## What was independently checked

- The deployment folder contains the Godot Web release, custom `index.html`, JavaScript, WASM, PCK, audio worklet,
  manifest, icons, and service worker. Relative references use the site root or `./`, including project-site
  subpaths.
- The final release was rebuilt from the current Godot source with the Godot 4.3 stable release template.
- Headless Godot project parsing and `tests/test_core.gd` passed.
- The final package was served locally over HTTP at `http://127.0.0.1:8083/` and opened in the integrated browser at
  a 390 x 844 viewport. WebGL 2 initialized, the loading overlay cleared, the versioned service-worker cache was
  active, and no console, page, or failed-request errors were observed.
- Normal Mode gameplay, game-over, the corrected Play Again flow, and a daily reward save surviving reload were
  exercised locally. These are local automated-browser checks, not public-host or physical-device tests.
- The in-game privacy menu successfully opened the packaged privacy notice on the same origin.
- Service-worker installation populated Cache Storage with the full same-origin runtime (including 35,376,909-byte
  WASM and 145,920-byte PCK). With the browser network explicitly offline, reloading the page loaded the game shell
  and reached the WebGL canvas without console errors or failed requests. This was a local desktop-browser test;
  offline behavior on iPhone Safari remains unverified.

## Not verified

- This folder has not been pushed to GitHub. There is no configured Git remote and no repository URL.
- No GitHub Pages URL, deployment status, live response headers/MIME types, CDN caching, or public-browser requests
  could be tested.
- No physical iPhone or Safari testing was performed. Synthetic touch events were exercised in the integrated
  browser; they do not establish iOS compatibility.
- Devil Mode gameplay, the score-based unlock path, comprehensive progression, long-run performance, and every menu
  and shop path remain unverified.

GitHub Pages is the selected static host, but it does not read Cloudflare `_headers` files. The package does not
enable WebAssembly threads, so cross-origin isolation headers are not required. Verify `application/wasm` and PCK
responses after publication; those live headers cannot be confirmed locally.

## Publish from Windows

1. On GitHub, create an empty repository named `devil-mode` (do not initialize it with a README or license).
2. In PowerShell, run these commands from this folder:

   ```powershell
   git remote add origin https://github.com/<YOUR-USERNAME>/devil-mode.git
   git push -u origin main
   ```

3. In repository **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save.
4. Wait for the Pages deployment to finish. Open the URL GitHub displays and verify `/`, `index.js`, `index.wasm`,
   `index.pck`, `manifest.webmanifest`, and `sw.js`.
5. Complete the unchecked items in [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) before announcing any release.

Do not treat the localhost QA URL as a public deployment URL.
