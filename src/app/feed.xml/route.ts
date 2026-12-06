import { CLINIC } from "@/lib/content";
import { getPosts } from "@/lib/cms";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export async function GET() {
  const posts = (await getPosts()).slice(0, 50);
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>${CLINIC.site}/health/${p.slug}/</link><guid isPermaLink="true">${CLINIC.site}/health/${p.slug}/</guid><pubDate>${new Date(`${p.published_at}T09:00:00+09:00`).toUTCString()}</pubDate><description>${esc(p.summary)}</description><author>${esc(CLINIC.email)} (${esc(p.reviewer)})</author></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(CLINIC.name)} 건강정보·칼럼</title><link>${CLINIC.site}/health/</link><atom:link href="${CLINIC.site}/feed.xml" rel="self" type="application/rss+xml"/><description>수면·어지럼증·성장·귀코목 건강정보와 의료진 칼럼</description><language>ko</language>${posts[0] ? `<lastBuildDate>${new Date(`${posts[0].published_at}T09:00:00+09:00`).toUTCString()}</lastBuildDate>` : ""}${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
