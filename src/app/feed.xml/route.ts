import { CLINIC } from "@/lib/content";
import { getPosts } from "@/lib/cms";
import { kstDate } from "@/lib/dates";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (day: string) => new Date(kstDate(day)).toUTCString();
/** 본문 전체. 사이트 안 주소(/img, /health …)는 피드에서도 열리도록 절대 주소로 바꾼다 */
const full = (html: string) => html.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${CLINIC.site}/`).replace(/]]>/g, "]]]]><![CDATA[>");
export async function GET() {
  const posts = (await getPosts()).slice(0, 50);
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>${CLINIC.site}/health/${p.slug}/</link><guid isPermaLink="true">${CLINIC.site}/health/${p.slug}/</guid><pubDate>${rfc822(p.published_at)}</pubDate><description>${esc(p.summary)}</description><content:encoded><![CDATA[<p>${esc(p.summary)}</p>${full(p.body)}]]></content:encoded><author>${esc(CLINIC.email)} (${esc(CLINIC.name)})</author></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>${esc(CLINIC.name)} 건강정보·칼럼</title><link>${CLINIC.site}/health/</link><atom:link href="${CLINIC.site}/feed.xml" rel="self" type="application/rss+xml"/><description>수면·어지럼증·성장·귀코목 건강정보와 의료진 칼럼</description><language>ko</language>${posts[0] ? `<lastBuildDate>${rfc822(posts[0].published_at)}</lastBuildDate>` : ""}${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
