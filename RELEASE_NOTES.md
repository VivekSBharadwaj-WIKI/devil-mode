# Release notes

**Build date:** 2026-12-11  
**Status:** Deployed to GitHub Pages at commit `612f69c`; public Normal Mode smoke test passed.

## Audit build

- Godot 4.3 stable Web release export, Compatibility renderer, threads and extension support disabled.
- Fixed runtime parsing of the tracking hazard.
- Fixed save reload so JSON integer-valued fields (currency, score, streak, progression) are retained, and malformed
  saves are not silently replaced.
- Fixed Play Again to restart the selected mode instead of returning to the main menu.
- Updated in-game privacy text to state that the Web build has no audio playback, ads, or Web payments.
- Added a direct in-game route to the full player privacy notice.
- Versioned service-worker cache to the final WASM/PCK hashes; precaches the full runtime and uses cache-first
  fallback for same-origin assets. Local offline startup was verified.
- Fixed service-worker response cloning by cloning the successful network response before returning it; cache-write
  failures are logged without disrupting the game response. First install, repeat visit, and online reload passed
  on r4; offline reload passed on the preceding local export, and r4's offline-cache fallback and cache-write
  failure isolation were simulated.
- Fixed desktop canvas clipping by keeping the logical 540 x 960 canvas inside a centered, aspect-preserving frame.
  Checked 1366 x 768, 1920 x 1080, 1280 x 800, and 390 x 844 browser viewports.
- Public testing identified stale same-URL HTML/PCK in the previous worker cache under GitHub Pages' 10-minute
  HTTP caching. The worker now fetches install assets with a cache-version query before caching canonical URLs.
- Added script-load and save numeric round-trip checks to the core test script.
- Excluded generated Web deployment packages from the next export's PCK; the clean candidate was re-exported and
  verified to load and reach gameplay.

## Known limitations

- The public r4 worker replaced stale cached assets; public asset, MIME, cache-update, and Normal Mode checks passed.
- Physical iPhone/Safari testing, Devil Mode progression, and full menu/shop QA remain incomplete.
- No game audio, advertising provider, Web purchase provider, or payment processing.
- Devil Mode and the full progression/unlock route have not been fully QA-tested.

See [PRODUCTION_SIGNOFF.md](./PRODUCTION_SIGNOFF.md) for the release verdict.
