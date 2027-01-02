import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { Intro, SubTemplate, TrackMain } from "@/components/templates";
import { About, Column, Equipment, Health, Location, Tour, VisitPage } from "@/components/common-pages";
import { JsonLd } from "@/components/jsonld";
import { CLINIC, PAGES, findPage, MAIN, REVIEWER } from "@/lib/content";
import { getPosts } from "@/lib/cms";
import { carouselLd } from "@/lib/carousel";
import { postsFor } from "@/lib/related";
import { breadcrumbLd, clinicLd, crumbsOf, faqLd, pageMeta, webPageLd, physiciansLd, HOME_FAQ, FEED } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ path: p.url === "/" ? [] : p.url.split("/").filter(Boolean) }));
}
export async function generateMetadata({ params }: { params: Promise<{ path?: string[] }> }): Promise<Metadata> {
  const { path = [] } = await params; const p = findPage(path); if (!p) return {};
  const m = pageMeta(p);
  // 홈 제목은 사용자 지정 문구 그대로(병원명 접미사 없이), 나머지는 " | 병원명" 접미사 유지(og·twitter 제목은 기존처럼 접미사 없이)
  const title = p.type === "intro" ? { absolute: m.title } : m.title;
  const ogTitle = m.title;
  return { title, description: m.description, twitter: { card: "summary_large_image", title: ogTitle, description: m.description }, alternates: { canonical: m.url, types: FEED }, openGraph: { type: "website", locale: "ko_KR", siteName: CLINIC.name, title: ogTitle, description: m.description, url: m.url, images: [{ url: ogImage(p), width: 1200, height: 675 }] } };
}
function ogImage(p: ReturnType<typeof findPage>) {
  if (!p) return "/og/hero_about.jpg";
  if (p.type === "main") return `/og/hero_${p.track}.jpg`;
  if (p.type === "sub") return `/og/sub_${p.page.slug}.jpg`;
  if (p.type === "column" || p.type === "health") return "/og/hero_health.jpg";
  if (p.type === "visit") return "/og/hero_visit.jpg";
  return "/og/hero_about.jpg";
}

export default async function Page({ params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const p = findPage(path); if (!p) notFound();
  const m = pageMeta(p);
  const ld: object[] = [webPageLd(p, m.title, m.description)];
  const crumbs = crumbsOf(p); if (crumbs) ld.push(breadcrumbLd(crumbs));
  if (p.type === "intro") { ld.unshift(clinicLd()); ld.push(...physiciansLd(), faqLd(HOME_FAQ)); }
  if (p.type === "about") ld.push(...physiciansLd());
  if (p.type === "main") ld.push(faqLd(MAIN[p.track].faq));
  if (p.type === "sub" && p.page.data.faq) ld.push(faqLd(p.page.data.faq));

  const homePosts = p.type === "intro" ? (await getPosts()).slice(0, 3) : [];
  const related = p.type === "main" || p.type === "sub" ? postsFor(p.url, await getPosts()) : [];
  const current = p.type === "main" || p.type === "sub" ? p.track : p.url;
  return (
    <div className={p.type === "intro" ? "intro-page" : undefined}>
      <Header current={current} />
      <main>
        <JsonLd data={ld} />
        {/* 네이버 이미지 칸용 목록은 안내 예제와 같은 모양으로 따로 내보낸다(@graph에 묶지 않음) */}
        {p.type === "intro" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(carouselLd()) }} />}
        {p.type === "intro" && <Intro posts={homePosts} />}
        {p.type === "main" && <TrackMain k={p.track} posts={related} />}
        {p.type === "sub" && <SubTemplate track={p.track} page={p.page} url={p.url} parent={p.parent} posts={related} />}
        {p.type === "about" && <About />}
        {p.type === "tour" && <Tour />}
        {p.type === "equipment" && <Equipment />}
        {p.type === "location" && <Location />}
        {p.type === "column" && <Column />}
        {p.type === "visit" && <VisitPage />}
        {p.type === "health" && <Health />}
      </main>
      <Footer review={p.type === "main" || p.type === "sub" ? `${REVIEWER[p.track]} · 검토일 2026.11` : undefined} />
    </div>
  );
}
