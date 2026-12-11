# Player privacy notice

**Last updated:** 2026-12-11  
**Applies to:** DEVIL MODE Web release package in this folder.

## Information handled by the game

- The game does not require an account and does not include analytics, advertising SDKs, payment processing, or
  game-server communication in this Web build.
- Progress, currency, achievements, settings, and other save fields are stored locally by Godot in the browser's
  `user://` storage (IndexedDB-backed on the Web). The save is not uploaded by the game.
- The game shell registers a service worker and stores the game shell, JavaScript, WebAssembly, game data, and other
  same-origin release files in browser cache storage during installation. Offline launch was verified in a local
  desktop browser after cache population; iPhone Safari offline behavior has not been tested. Cache storage consumes
  device space and can be removed by clearing site data or browser eviction.
- The game does not set a gameplay account cookie. Browser/platform storage behavior and retention vary; private
  browsing may not preserve saves.

## Hosting and browser requests

When the site is published, the static host and network providers necessarily receive requests for the page and its
game files. Their servers may process connection metadata (such as IP address, user agent, request time, and requested
URL) under their own privacy policies. The game code does not send those details to a separate analytics endpoint.

This package is not yet published, so no public host's logging, retention, or privacy terms have been assessed. The
publisher must link the host's current privacy information alongside this notice.

## Monetization and future changes

There are no active banner, interstitial, or rewarded advertisements and no active Web purchases or payment
processing. Android-only integrations are not available in this Web release. If a provider is added later, this
notice, consent requirements, data flow, and any required age/region disclosures must be reviewed before enabling it.

## Player choices

Players can remove local save/cache data through browser site settings. Doing so deletes local progression. There is
currently no cloud backup or account-based recovery.

## Contact

No publisher contact address is configured in this package. Before public release, the publisher should add an
appropriate contact method and link this notice from the public game page.
