const CACHE = "devil-mode-cache-fe5cebc59075-846855c6d8b3";
const CORE = ["./", "./manifest.webmanifest", "./index.icon.png", "./index.apple-touch-icon.png"];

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
	event.respondWith(
		fetch(new Request(event.request, {cache: "no-cache"})).then(response => {
			if (response.ok && new URL(event.request.url).origin === self.location.origin) {
				caches.open(CACHE)
					.then(cache => cache.put(event.request, response.clone()))
					.catch(() => {});
			}
			return response;
		}).catch(() => {
			return caches.match(event.request).then(cached => cached || Response.error());
		})
	);
});
