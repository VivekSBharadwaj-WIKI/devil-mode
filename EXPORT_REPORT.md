# Release export size and verification

Godot 4.3 Web release template; thread support is disabled.

| File | Bytes | MiB |
|---|---:|---:|
| `index.wasm` | 35,376,909 | 33.738 |
| `index.pck` | 81,904 | 0.078 |
| `index.js` | 331,495 | 0.316 |
| `index.html` | 4,363 | 0.004 |
| `index.audio.worklet.js` | 7,298 | 0.007 |
| `index.png` | 21,443 | 0.020 |
| `index.icon.png` | 3,876 | 0.004 |
| `index.apple-touch-icon.png` | 10,048 | 0.010 |
| `manifest.webmanifest` | 403 | 0.0004 |
| `sw.js` | 1,922 | 0.002 |
| `.nojekyll` | 0 | 0 |

SHA-256:

- WASM: `FE5CEBC590758C10BC4469BE5A591E28EDBDE5EC8F458F21BAEB83DB50D028B9`
- PCK: `DA140F548A09A0A7B7BCE345D91D4B7E3D1D1F8A0BE0DD1B029C2D051A1F5EDE`

Release template output reduced WASM from 43,016,933 bytes (41.024 MiB) in the existing debug deploy to
35,376,909 bytes (33.738 MiB), a 7,640,024-byte (17.76%) reduction. The debug WASM contains a `name` custom
section; the release WASM has no custom sections, including no name/debug section. The reduction reflects the
release template versus debug template; it should not be attributed solely to symbol stripping. This remains above
Cloudflare Pages' stated 25 MiB per-file limit and below GitHub's 100 MiB regular Git file limit.

The release WASM has a valid WebAssembly v1 header and no custom/name/debug sections. The release template therefore
does not carry separate WASM debug-symbol sections. Project export uses Compatibility rendering, extension support
off and thread support off. Engine modules were not removed; Godot's standard release template does not expose
per-project module pruning, and no custom template was built.

Binaryen's upstream `wasm-opt -Oz` was attempted on a separate copy. Windows Application Control blocked execution,
so no post-link optimizer modified the export. No project functionality or engine modules were removed. The project
already uses Compatibility rendering, has extension support disabled for Web, and has thread support disabled.

The Web export preset excludes generated `release/`, `web_deploy/`, `web_github_pages/`, and `web_release/`
directories from the PCK. This prevents deployment artifacts from being repackaged as game resources; no gameplay
resources or engine modules were removed.

Godot release export completed. Headless project parsing, startup and core tests passed before export. The exported
page was then loaded in the integrated browser at a local HTTP origin: the canvas initialized, the loading overlay
disappeared, WebGL 2 was available, required requests completed, and no console/page/request errors were observed.
This is not a physical iPhone Safari test.

Interactive testing found and fixed a runtime-only GDScript type inference error in the tracking hazard. A later
browser reload test found that persisted JSON integer fields were reset to defaults; save deserialization now accepts
integer-valued JSON numerics and leaves malformed save files untouched. The in-game privacy text now accurately
describes the current web build. A browser test also found the restart action returned to the main menu; it now uses
the normal start-run path. The post-fix release PCK is the one in this package, and core tests load all project
scripts and verify numeric save round trips. The privacy menu links directly to the full privacy notice.
