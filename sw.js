const CACHE = "devil-mode-cache-fe5cebc59075-846855c6d8b3";
const CORE = [
	"./",
	"./index.js",
	"./index.wasm",
	"./index.pck",
	"./index.audio.worklet.js",
	"./index.png",
	"./manifest.webmanifest",
	"./index.icon.png",
	"./index.apple-touch-icon.png",
	"./PLAYER_PRIVACY_NOTICE.md",
];

self.addEventListener("install", event => {
	event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));
	self.skipWaiting();
});

self.addEventListener("activate", event => {
	event.waitUntil(
		caches.keys().then(keys => Promise.all(
			keys.filter(key => key.startsWith("devil-mode-cache-") && key !== CACHE)
				.map(key => caches.delete(key))
		))
	);
	self.clients.claim();
});

self.addEventListener("fetch", event => {
	if (event.request.method !== "GET") return;
	const request = event.request;
	if (new URL(request.url).origin !== self.location.origin) return;

	const responsePromise = caches.open(CACHE).then(cache =>
		cache.match(request).then(cached => cached
			? {response: cached, fromCache: true}
			: fetch(new Request(request, {cache: "no-cache"})).then(response =>
				({response, fromCache: false})
			)
		)
	);
	event.respondWith(responsePromise.then(result => result.response));
	event.waitUntil(responsePromise.then(result => {
		if (!result.fromCache && result.response.ok) {
			return caches.open(CACHE).then(cache =>
				cache.put(request, result.response.clone())
			);
		}
	}).catch(error => console.warn("DEVIL MODE cache update failed:", error)));
});
