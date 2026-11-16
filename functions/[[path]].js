export async function onRequest({ request }) {
  const upstream = "https://noname.yeesite.workers.dev";
  const upgrade = request.headers.get("Upgrade");

  if (upgrade !== "websocket") {
    return new Response("仅支持WebSocket联机", { status: 404 });
  }

  const url = new URL(request.url);
  const targetUrl = new URL(upstream + url.pathname + url.search);

  // 复制全部请求头，保留 websocket 必须的头
  const headers = new Headers(request.headers);
  const newReq = new Request(targetUrl, {
    method: request.method,
    headers: headers,
    body: request.body,
    redirect: "manual"
  });

  const res = await fetch(newReq);
  // 必须把101握手响应原样返回给浏览器
  return res;
}
