# DEVIL MODE — GitHub Pages deployment

This folder contains a Godot 4.3 Web **release-template** export and is the fallback because its WASM exceeds
Cloudflare Pages' 25 MiB per-file upload limit.

## GitHub Pages deployment

Repository: [VivekSBharadwaj-WIKI/devil-mode](https://github.com/VivekSBharadwaj-WIKI/devil-mode).
The published site is [https://viveksbharadwaj-wiki.github.io/devil-mode/](https://viveksbharadwaj-wiki.github.io/devil-mode/).
Commit `612f69c` is live. Public testing confirmed that the r4 worker replaced stale r3 cached HTML/PCK and that
Normal Mode loads from the project-site URL.

For a future update:

1. Review `git status` from this folder and commit the tested package changes.
2. Push the existing `main` branch with `git push origin main`. Do not use GitHub's browser file uploader.
3. Check the repository's **Actions** tab for a successful Pages deployment.
4. Open repository **Settings > Pages** and confirm deployment from `main` and `/(root)`.
5. Verify the root page and `/index.js`, `/index.wasm`, `/index.pck`, `/manifest.webmanifest`, and `/sw.js`.

GitHub Pages is static HTTPS hosting and does not apply Cloudflare `_headers` configuration. Confirm the live
`.wasm` response uses `application/wasm` and the PCK is served as a binary resource after deployment. `.nojekyll`
ensures all files are served as-is.

Game resource URLs and the service worker are relative, so a repository project-site subpath is supported.

## Cache and updates

`sw.js` uses `devil-mode-cache-fe5cebc59075-da140f548a09-r4`, based on the release WASM/PCK SHA-256 prefixes and a
cache revision. On install it precaches the shell, JavaScript, WASM, PCK, worklet, icons, manifest, and privacy
notice. Same-origin requests use a cache-first strategy; successful misses are cached for later offline use. The
network response is cloned before being returned to the game, and cache-write failures do not block that response.
Install fetches use a versioned query and `cache: "reload"` to avoid stale same-URL responses from the host, then
store each response under its canonical URL. A new export gets a new cache key; activation removes only earlier
`devil-mode-cache-*` caches. Unrelated caches on the shared origin are preserved.

First install, repeat visit, and online reload were verified on the local r4 candidate. The public browser upgraded
to r4 and retained only the r4 cache. Offline reload was verified on the preceding local export; r4 also passed
offline-cache fallback and failed-cache-write simulations. Physical iPhone offline behavior has not been tested.

For each new export, compute new WASM and PCK SHA-256 prefixes and update the cache constant in `sw.js`. Increment
the revision when changing cache behavior without changing either binary. The shell requests service-worker updates
with `updateViaCache: "none"` and calls `registration.update()`.

## Responsive layout

The Godot canvas retains its 540 x 960 logical portrait size and is fitted uniformly inside a centered 9:16 frame,
up to 720 x 1280. The HTML shell, not Godot's window-resize policy, controls the displayed canvas size; this avoids
desktop clipping while preserving input coordinates and the mobile portrait layout. Local exported-build checks
covered 1366 x 768, 1920 x 1080, 1280 x 800, and a 390 x 844 mobile-sized viewport. No physical iPhone test has
been performed.

## iPhone Safari

- Safari with WebGL 2 support is required.
- Test actual target iPhone/iOS versions; physical iPhone testing has not been performed.
- This build has no audio playback; its audio bus is merely unmuted after interaction.
- Use portrait orientation. Standalone-mode behavior and storage quotas vary by iOS version.
- Use Safari Share > Add to Home Screen to install.
- Offline mode requires a successful first online load and sufficient device storage.

Commit `612f69c` is live and passed public asset, cache-update, MIME, and Normal Mode smoke checks. Physical iPhone
Safari testing, Devil Mode progression QA, and full license review are still pending; audio and web monetization
are not implemented.

## Audit documents

- [Player privacy notice](./PLAYER_PRIVACY_NOTICE.md)
- [Production sign-off](./PRODUCTION_SIGNOFF.md)
- [Final deployment report](./FINAL_DEPLOYMENT_REPORT.md)
- [Release build report](./RELEASE_BUILD_REPORT.md)
- [Gameplay QA report](./GAMEPLAY_QA_REPORT.md)
- [Release checklist](./RELEASE_CHECKLIST.md)
- [Known issues](./FINAL_KNOWN_ISSUES.md)
- [Third-party notices](./THIRD_PARTY_NOTICES.md)
