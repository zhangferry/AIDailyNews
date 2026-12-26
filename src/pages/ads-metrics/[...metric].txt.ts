// 预构建固定的空响应。计数使用 Cloudflare 的 HEAD 请求数，不设置 Cookie。
export const prerender = true;
export function getStaticPaths() {
  const placements = ["home-bottom", "home-sidebar", "article-bottom", "article-sidebar"];
  const events = ["init", "viewport", "filled", "unfilled", "optimized", "pending", "load-error", "push-error"];
  return placements.flatMap((placement) =>
    events.map((event) => ({ params: { metric: `${placement}/${event}` } }))
  );
}
export function GET() {
  return new Response("ok\n");
}
