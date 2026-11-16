export async function onRequest({ request }) {
  // ========= 改成你自己的Worker地址 =========
  const upstream = "https://noname.yeesite.workers.dev";
  // =========================================

  const upgrade = request.headers.get("Upgrade");
  if (upgrade?.toLowerCase() !== "websocket") {
    return new Response("仅支持WebSocket联机", { status: 404 });
  }

  const url = new URL(request.url);
  const targetUrl = new URL(upstream + url.pathname + url.search);

  // 复制全部头部，保留WS握手必需头
  const headers = new Headers(request.headers);

  // 把真实客户端IP透传过去（给你的大厅代码用）
  const realIp = request.headers.get("CF-Connecting-IP");
  if (realIp) {
    headers.set("X-Forwarded-For", realIp);
  }

  const newReq = new Request(targetUrl, {
    method: request.method,
    headers: headers,
    body: request.body,
    redirect: "manual",
  });

  const res = await fetch(newReq);
  return res;
}
