# Gameplay QA report

**Date:** 2026-12-11  
**Test surface:** Local HTTP server, integrated browser, 390 x 844 viewport. This is not a public-host or iPhone test.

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
- No live GitHub Pages deployment exists, so public resource delivery, MIME types, service-worker updates, and
  public-host errors remain unverified.

The first audit pass found a save deserialization bug and a broken Play Again action. Both were fixed, rebuilt, and
retested locally. This report does not certify full gameplay QA.
