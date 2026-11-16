export async function onRequest({ request }) {
  const upstream = "https://你的worker名字.xxx.workers.dev";
  const upgrade = request.headers.get("Upgrade");

  if (upgrade !== "websocket") {
    return new Response("仅支持WebSocket联机", { status: 404 });
  }

  const url = new URL(request.url);
  const targetUrl = new URL(upstream + url.pathname + url.search);
  const newReq = new Request(targetUrl, {
    method: request.method,
    headers: new Headers(request.headers),
    body: request.body,
  });
  return fetch(newReq);
}
