import LASTMOD from "@/data/lastmod.json";

/** 날짜만 있는 값(2026-12-26)을 한국 시각으로 적는다 */
export const kstDate = (day: string) => `${day.slice(0, 10)}T09:00:00+09:00`;

const PAGES: Record<string, string> = LASTMOD.pages;
const POSTS: Record<string, string> = LASTMOD.posts;
/** 페이지 본문이 실제로 바뀐 날. 모르면 undefined(사이트맵에서 수정일을 뺀다) */
export const pageModified = (url: string): string | undefined => PAGES[url];
/** 글을 고친 날(고친 적이 없으면 발행일) */
export function postModified(p: { slug: string; published_at: string }): string {
  const edited = POSTS[p.slug]; return edited && edited > p.published_at ? edited : p.published_at;
}
