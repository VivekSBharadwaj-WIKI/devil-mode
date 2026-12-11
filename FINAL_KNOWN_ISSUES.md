# Final known issues

**Status:** Open; public release is blocked.

## Release blockers

1. **Candidate deployment pending.** The existing GitHub repository and Pages site currently serve the prior
   commit. This candidate still needs to be pushed, deployed, and checked at the public URL, including live MIME,
   cache-update, and resource responses.
2. **No physical Safari validation.** The game was locally tested in an integrated browser at 390 x 844. Godot's
   WebGL 2 compatibility and Safari-specific behavior still require testing on the supported iPhone/iOS matrix.
3. **No implemented audio.** `AudioManager` sound methods are stubs and there are no audio files. The web interaction
   only unmutes the audio bus; it does not provide game sounds.
4. **No web monetization.** There is no banner, interstitial, or rewarded-ad provider, no web billing SDK, and no
   payment processor. Shop premium buttons cannot complete purchases. Do not market or enable these as working.
5. **Incomplete game QA.** Devil Mode gameplay, the Normal-to-Devil unlock route, all menus/shop paths, longer
   sessions, and device performance have not been comprehensively tested.
6. **License review incomplete.** The project contains procedural visuals and no imported audio/font assets, but the
   full notice obligations for the Godot 4.3 engine and any compiled third-party runtime components have not been
   independently reconciled into this package. See `THIRD_PARTY_NOTICES.md`.

## Resolved during this audit

- Tracking hazard script failed to parse when first instantiated; its direction is now explicitly typed.
- JSON integer values were being discarded on reload; saved numeric fields are now normalized and browser persistence
  was verified across reload.
- Corrupt/unreadable save files are no longer silently overwritten with defaults.
- Play Again previously reloaded the main menu scene; it now routes through the selected mode's start flow.
- Web privacy copy no longer implies audio or active AdMob/Google Play Billing integrations.

## Remaining minor/operational cautions

- GitHub Pages does not support custom `_headers`; confirm live `application/wasm` and PCK content types after deploy.
- Browser storage can be cleared or evicted, and private browsing may not retain saves. Saves are local to the
  browser/device and have no cloud backup.
- Daily reward streak edge cases and the wider progression/economy need dedicated QA.
