# Gameplay QA report

**Date:** 2026-12-11  
**Test surface:** Local HTTP server and integrated browser, plus limited public-host browser smoke testing. Desktop
viewports and a 390 x 844 mobile-sized viewport were checked. No physical iPhone test was performed.

## Passed

- Godot 4.3 release loads and renders with WebGL 2; loading screen disappears.
- No console errors, page errors, or failed network requests during final local browser smoke tests.
- Normal Mode starts and runs; score and time advance; a normal run reached game-over.
- Play Again was tested after the restart fix and started a new run instead of returning to the main menu.
- Daily reward currency and integer fields were stored in the browser's `/userfs` IndexedDB and survived a page reload.
- A synthetic CDP touch sequence was dispatched while playing and moved the player. This only checks browser touch-event handling.
- The versioned service-worker cache was installed and Cache Storage contained the shell, JavaScript, full WASM/PCK,
  worklet, icons, manifest, and privacy notice. The worker now serves cached same-origin files before attempting
  network access.
- With the browser network explicitly offline, a page reload loaded the game shell and reached the WebGL canvas
  from Cache Storage without console errors or failed requests. This is a local desktop-browser test, not an iPhone
  Safari test.
- Service-worker first install, repeat visit, and online reload completed on the r4 exported candidate. Offline
  reload reached the canvas on the preceding local export; r4 passed offline-cache fallback and cache-write failure
  simulations. Public testing found the r3 worker cached stale same-URL files from the host's 10-minute HTTP cache;
  r4 precaching uses versioned query URLs and stores responses under canonical URLs. The local r4 cache contained
  the current 4,363-byte shell and 81,904-byte PCK under canonical, query-free cache keys.
- Desktop frame/canvas measurements matched at 1366 x 768 (432 x 768), 1920 x 1080 (607.5 x 1080), and
  1280 x 800 (450 x 800). The Normal Mode menu and gameplay rendered at 1280 x 800; gameplay was also reached at
  1366 x 768 and 1920 x 1080. The 390 x 844 viewport retained a centered 9:16 frame and reached gameplay.
- No page errors, console errors, or failed requests were observed during these responsive-layout checks.
- The in-game privacy menu opened `PLAYER_PRIVACY_NOTICE.md` on the same origin.

## Not tested or incomplete

- Devil Mode gameplay and the 300-point Normal Mode unlock progression were not completed. Devil Mode remains
  locked in this test profile.
- No full gameplay balance, long-session, crash, performance, or device matrix was run.
- Shop cosmetic purchases, achievements, settings, daily streak edge cases, revive, rewarded ads, and payment
  callbacks were not exhaustively tested.
- No real iPhone, iPad, or Safari session was available. Synthetic touch and a 390 x 844 viewport do not replace
  device testing.
- No actual audio assets or playback functions exist in this build; audio behavior could not be validated.
- Extended offline gameplay and physical iPhone Safari offline behavior were not tested.
- Public root and assets return HTTP 200; WASM is `application/wasm`, and PCK is `application/octet-stream`.
  Public WASM/PCK downloads match the package hashes. The r4 worker replaced the stale r3 cache, and the public
  browser loaded Normal Mode at 1280 x 800 without observed console errors or failed requests.

The first audit pass found a save deserialization bug and a broken Play Again action. Both were fixed, rebuilt, and
retested locally. This report does not certify full gameplay QA.
