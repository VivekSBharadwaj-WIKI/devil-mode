# DEVIL MODE — GitHub Pages deployment

This folder contains a Godot 4.3 Web **release-template** export and is the fallback because its WASM exceeds
Cloudflare Pages' 25 MiB per-file upload limit.

## Publish using GitHub Pages

1. Create an empty GitHub repository you control. The WASM is 33.74 MiB, under GitHub's 100 MiB regular Git file limit.
2. From this folder, run `git remote add origin https://github.com/<YOUR-USERNAME>/devil-mode.git` and
   `git push -u origin main`. Do not use GitHub's browser file uploader.
3. Open repository **Settings > Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
5. Wait for the deployment to finish and open the URL shown in Settings > Pages.
6. Verify the root page and `/index.js`, `/index.wasm`, `/index.pck`, `/manifest.webmanifest`, and `/sw.js`.

GitHub Pages is static HTTPS hosting and does not apply Cloudflare `_headers` configuration. Confirm the live
`.wasm` response uses `application/wasm` and the PCK is served as a binary resource after deployment. `.nojekyll`
ensures all files are served as-is.

Game resource URLs and the service worker are relative, so a repository project-site subpath is supported.

## Cache and updates

`sw.js` uses `devil-mode-cache-fe5cebc59075-846855c6d8b3`, based on the release WASM and PCK SHA-256 prefixes.
On install it precaches the shell, JavaScript, WASM, PCK, worklet, icons, manifest, and privacy notice. Same-origin
requests use a cache-first strategy; successful misses are cached for later offline use. A new export with updated
WASM/PCK hashes gets a new cache, and activation removes only earlier `devil-mode-cache-*` caches. Unrelated caches
on the shared origin are preserved.

Offline cache population and an offline page/game startup were verified in the local browser. Physical iPhone
offline behavior has not been tested.

For each new export, compute new WASM and PCK SHA-256 prefixes and update the cache constant in `sw.js`. The shell requests
service-worker updates with `updateViaCache: "none"` and calls `registration.update()`.

## iPhone Safari

- Safari with WebGL 2 support is required.
- Test actual target iPhone/iOS versions; physical iPhone testing has not been performed.
- This build has no audio playback; its audio bus is merely unmuted after interaction.
- Use portrait orientation. Standalone-mode behavior and storage quotas vary by iOS version.
- Use Safari Share > Add to Home Screen to install.
- Offline mode requires a successful first online load and sufficient device storage.

No public URL exists until a repository owner publishes this folder.

## Audit documents

- [Player privacy notice](./PLAYER_PRIVACY_NOTICE.md)
- [Production sign-off](./PRODUCTION_SIGNOFF.md)
- [Final deployment report](./FINAL_DEPLOYMENT_REPORT.md)
- [Release build report](./RELEASE_BUILD_REPORT.md)
- [Gameplay QA report](./GAMEPLAY_QA_REPORT.md)
- [Release checklist](./RELEASE_CHECKLIST.md)
- [Known issues](./FINAL_KNOWN_ISSUES.md)
- [Third-party notices](./THIRD_PARTY_NOTICES.md)
