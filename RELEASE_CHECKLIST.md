# Release checklist

## Build and package

- [x] Godot 4.3 release-template export generated.
- [x] Compatibility renderer; Web threads/extensions disabled.
- [x] WASM/PCK sizes and SHA-256 recorded in `RELEASE_BUILD_REPORT.md`.
- [x] Core tests and headless parse passed.
- [x] Package resource references and project-subpath-relative paths checked.
- [x] Service-worker installation cache contains the runtime JS, WASM, PCK, worklet, shell, icons, manifest, and privacy notice.
- [x] Offline page navigation and game startup from the populated cache tested on the preceding local export.
- [x] Final service-worker first install, repeat visit, online reload, offline-cache fallback simulation, and
  cache-write failure isolation tested.
- [x] Responsive exported canvas measured at 1280 x 800, 1366 x 768, 1920 x 1080, and 390 x 844.
- [x] Thread support disabled; no cross-origin isolation headers required.
- [ ] Complete review of all Godot/runtime third-party license notices.

## Repository and publication

- [x] Deployment-only folder prepared at `DEVIL_MODE/web_github_pages/`.
- [x] WASM is a normal file under 100 MiB (not an LFS pointer).
- [x] Existing `VivekSBharadwaj-WIKI/devil-mode` repository is configured as `origin`; remote `main` matches the
  prior local release commit.
- [x] Push the initial tested candidate; Pages workflow succeeded for commit `9ea1f2e`.
- [x] Confirm the public URL and live WASM/PCK MIME types and lengths.
- [ ] Push the locally verified r4 cache-busted worker and verify Pages uses `main` / `/(root)`.
- [ ] Verify updated public assets, cache/update behavior, and project-subpath loading.

## Game and devices

- [x] Local browser load at 390 x 844; WebGL 2 initialized with no observed console/page/request errors.
- [x] Normal Mode start, game-over, and Play Again smoke-tested locally.
- [x] Browser-local save survived a reload after the integer parsing fix.
- [x] Synthetic browser touch events moved the player.
- [ ] Devil Mode gameplay and unlock progression.
- [ ] Full shop, daily reward, achievement, pause/revive, and long-run QA.
- [ ] Physical iPhone Safari testing, including touch/drag, rotation, audio policy, storage, and Add to Home Screen.
- [ ] Physical iPhone Safari offline behavior.
- [ ] Public-host browser QA after publication.

## Product and legal

- [x] Web ads and payments remain unavailable; no fake confirmations are shown.
- [x] Player privacy notice describes current local save/network behavior.
- [ ] Verify Godot and bundled runtime license obligations and ownership of project branding/assets.
- [ ] Do not announce public release until all mandatory items above are complete.

See [FINAL_DEPLOYMENT_REPORT.md](./FINAL_DEPLOYMENT_REPORT.md) for Windows GitHub Pages setup steps.
