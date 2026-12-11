# Release build report

**Build date:** 2026-12-11  
**Engine:** Godot 4.3 stable (`77dcf97d8`)  
**Preset:** Web, release template; Compatibility renderer; extension and thread support disabled.

## Final exported runtime

| File | Bytes | SHA-256 |
|---|---:|---|
| `index.wasm` | 35,376,909 (33.738 MiB) | `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9` |
| `index.pck` | 145,920 | `846855C6D8B32D0696D04FC7385E89F09CC9B68251D4F3956F5AAC5E407B7444` |

The WASM is a standard file, not a Git LFS pointer. It is below GitHub's 100 MiB per-file hard limit and above
Cloudflare Pages' 25 MiB dashboard upload limit. No features or engine modules were removed to reduce size.

The final PCK contains the tracking-hazard type fix, numeric save-load fix, accurate web privacy copy, and restart
flow fix. `index.html` declares the exact PCK/WASM byte lengths. The service-worker cache key includes the WASM and
PCK SHA-256 prefixes: `devil-mode-cache-fe5cebc59075-846855c6d8b3`.

The earlier release-template size reduction compared with the debug deploy was measured before this final source
update; see [EXPORT_REPORT.md](./EXPORT_REPORT.md) for template/optimization details. Binaryen optimization remains
unavailable because Windows Application Control blocked the executable. No custom template or module pruning was
used.

## Validation

- Headless editor parse: passed.
- Core test script: passed, including compilation of all 15 project scripts and integer/float save round-trip checks.
- Headless release export: passed.
- Local HTTP browser load and normal-mode runtime smoke test: passed without console, page, or request failures.
- Service worker precached the full runtime, and offline page reload reached the WebGL canvas in local browser testing.
- Public hosting, public MIME headers, and iPhone Safari: not tested.

See [GAMEPLAY_QA_REPORT.md](./GAMEPLAY_QA_REPORT.md) and [FINAL_KNOWN_ISSUES.md](./FINAL_KNOWN_ISSUES.md) for scope
and remaining release blockers.
