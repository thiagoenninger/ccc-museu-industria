const CACHE = "possibilidades-__VERSAO__";
const ARQUIVOS = __ARQUIVOS__;

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" }))),
      ),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(
          nomes
            .filter((n) => n.startsWith("possibilidades-") && n !== CACHE)
            .map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (evento) => {
  if (evento.data === "APLICAR_ATUALIZACAO") self.skipWaiting();
});

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  )
    return;
  evento.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const salvo = await cache.match(request, {
        ignoreSearch: true,
        ignoreVary: true,
      });
      if (salvo) return salvo;
      try {
        return await fetch(request);
      } catch (erro) {
        if (request.mode === "navigate")
          return (await cache.match("./index.html")) ?? Response.error();
        throw erro;
      }
    }),
  );
});
