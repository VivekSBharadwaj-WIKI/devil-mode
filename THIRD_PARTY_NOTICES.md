# Third-party notices and licensing audit

## Project assets

The source project was inspected for common imported asset types and local license files. Its gameplay visuals are
procedural; no imported audio or font files or local third-party asset license files were found. This inspection
does not establish ownership of the DEVIL MODE name, project source, or original SVG branding; the publisher must
confirm those rights before release.

## Godot Engine

The exported runtime is built with Godot Engine 4.3. Godot Engine is distributed under the MIT license. The official
license and engine copyright/third-party notices should be reviewed and reproduced as required for the exact engine
build used:

- Godot license: <https://godotengine.org/license>
- Godot 4.3 source notices: <https://github.com/godotengine/godot/tree/4.3>

The exported WASM contains the engine runtime, but this deployment folder does not include the full Godot source
`COPYRIGHT.txt` or a separately audited list of all compiled third-party components. This is an open release
checklist item: obtain and include the applicable notices from the exact official Godot 4.3 distribution/export
template and verify any third-party license obligations before publication.

No other runtime SDK, ad network, payment provider, analytics library, or external script is configured in the Web
package.
