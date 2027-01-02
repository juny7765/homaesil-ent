import type { MetadataRoute } from "next";
import { PAGES, CLINIC } from "@/lib/content";
import { getNotices, getPosts } from "@/lib/cms";
import { kstDate, pageModified, postModified } from "@/lib/dates";
export const dynamic = "force-static";
/**
 * 수정일(lastmod)은 본문이 실제로 바뀐 날만 적는다. 배포 시각을 쓰면 모든 주소가 같은 날짜가 되어 검색엔진이 믿지 않는다.
 * 페이지 날짜는 src/data/lastmod.json(scripts/lastmod.mjs로 갱신), 글은 발행일 또는 고친 날, 목록은 가장 최근 글 날짜.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, notices] = await Promise.all([getPosts(), getNotices()]);
  const latest = (days: string[]) => days.sort().at(-1);
  const lists: Record<string, string | undefined> = {
    "/health/": latest([...posts.filter((p) => p.track !== "column").map((p) => p.published_at), ...notices.map((n) => n.published_at)]),
    "/column/": latest(posts.filter((p) => p.track === "column").map((p) => p.published_at)),
  };
  const entry = (url: string, day?: string) => ({ url: CLINIC.site + url, ...(day ? { lastModified: kstDate(day) } : {}) });
  return [
    ...PAGES.map((p) => entry(p.url, lists[p.url] ?? pageModified(p.url))),
    entry("/sleep/selfcheck/", pageModified("/sleep/selfcheck/")),
    entry("/fees/", pageModified("/fees/")),
    ...posts.map((p) => entry(`/health/${p.slug}/`, postModified(p))),
  ];
}
