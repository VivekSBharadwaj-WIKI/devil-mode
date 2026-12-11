# GitHub Pages production checklist

- [ ] Copy this folder's contents to the repository root.
- [ ] Commit and push using Git, not the browser file uploader.
- [ ] Enable GitHub Pages for `main` / root.
- [ ] Confirm the Pages deployment succeeds.
- [ ] Open the published HTTPS root URL.
- [ ] Confirm `index.wasm` has `application/wasm` MIME type.
- [ ] Confirm PCK and JavaScript load successfully.
- [ ] Check browser console for WebAssembly, CORS or resource errors.
- [ ] Test navigation, gameplay, persistence and touch on iPhone Safari.
- [ ] Test Add to Home Screen and relaunch.
- [ ] Test an update after changing the service-worker cache version.
- [ ] Do not claim publication until the live URL is verified.
