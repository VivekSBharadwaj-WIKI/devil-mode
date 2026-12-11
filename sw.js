const CACHE = "devil-mode-cache-fe5cebc59075-da140f548a09-r4";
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
	event.waitUntil((async () => {
		const cache = await caches.open(CACHE);
		await Promise.all(CORE.map(async resource => {
			const url = new URL(resource, self.registration.scope);
			const updateUrl = new URL(url);
			updateUrl.searchParams.set("_devil_mode_cache", CACHE);
			const response = await fetch(new Request(updateUrl, {cache: "reload"}));
			if (!response.ok) throw new Error(`Failed to precache ${url.pathname}: ${response.status}`);
			await cache.put(new Request(url), response);
		}));
		await self.skipWaiting();
	})());
});

self.addEventListener("activate", event => {
	event.waitUntil(
		caches.keys().then(keys => Promise.all(
			keys.filter(key => key.startsWith("devil-mode-cache-") && key !== CACHE)
				.map(key => caches.delete(key))
		)).then(() => self.clients.claim())
	);
});

async function getResponse(request) {
	try {
		const cache = await caches.open(CACHE);
		const cached = await cache.match(request);
		if (cached) return {response: cached, cacheResponse: null};
	} catch (error) {
		console.warn("DEVIL MODE cache lookup failed; using network:", error);
	}

	const response = await fetch(new Request(request, {cache: "no-cache"}));
	return {
		response,
		cacheResponse: response.ok ? response.clone() : null,
	};
}

self.addEventListener("fetch", event => {
	if (event.request.method !== "GET") return;
	const request = event.request;
	if (new URL(request.url).origin !== self.location.origin) return;

	const responsePromise = getResponse(request);
	event.respondWith(responsePromise.then(result => result.response));
	event.waitUntil(responsePromise.then(async result => {
		if (!result.cacheResponse) return;
		try {
			const cache = await caches.open(CACHE);
			await cache.put(request, result.cacheResponse);
		} catch (error) {
			console.warn("DEVIL MODE cache update failed; game response is unaffected:", error);
		}
	}).catch(error => console.warn("DEVIL MODE request failed:", error)));
});
