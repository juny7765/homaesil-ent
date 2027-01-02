import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { PostPage } from "@/components/common-pages";
import { JsonLd } from "@/components/jsonld";
import { colThumb, getPosts } from "@/lib/cms";
import { CLINIC } from "@/lib/content";
import { FEED, breadcrumbLd, clinicRef, doctorRef } from "@/lib/seo";
import { kstDate, postModified } from "@/lib/dates";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getPosts()).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = (await getPosts()).find((p) => p.slug === slug); if (!post) return {};
  const th = post.track === "column" ? colThumb(slug) : null;
  return { title: post.title, description: post.summary, alternates: { canonical: `${CLINIC.site}/health/${slug}/`, types: FEED }, openGraph: { type: "article", locale: "ko_KR", siteName: CLINIC.name, publishedTime: kstDate(post.published_at), modifiedTime: kstDate(postModified(post)), title: post.title, description: post.summary, url: `${CLINIC.site}/health/${slug}/`, images: [{ url: th ? th.og : "/og/hero_health.jpg", width: 1200, height: 675 }] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = (await getPosts()).find((p) => p.slug === slug); if (!post) notFound();
  const url = `${CLINIC.site}/health/${slug}/`;
  const th = post.track === "column" ? colThumb(slug) : null;
  // 화면에는 감수한 의료진만 적혀 있으므로 글쓴이는 병원, 의료진은 감수자(reviewedBy)로 적는다. name에는 이름만 넣는다
  const dates = { datePublished: kstDate(post.published_at), dateModified: kstDate(postModified(post)) };
  const page = { "@type": "MedicalWebPage", "@id": `${url}#webpage`, name: post.title, description: post.summary, url, inLanguage: "ko", ...dates, lastReviewed: post.published_at, reviewedBy: doctorRef(post.reviewer), publisher: clinicRef() };
  const crumb = post.track === "column"
    ? breadcrumbLd([["칼럼", "/column/"], [post.title, `/health/${slug}/`]])
    : breadcrumbLd([["건강정보", "/health/"], [post.title, `/health/${slug}/`]]);
  const ld = post.track === "column"
    ? [{ "@type": "Article", headline: post.title, description: post.summary, url, mainEntityOfPage: { "@id": `${url}#webpage` }, inLanguage: "ko", ...dates, author: clinicRef(), publisher: clinicRef(), image: `${CLINIC.site}${th ? th.og : "/og/hero_health.jpg"}` }, page, crumb]
    : [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: post.title, acceptedAnswer: { "@type": "Answer", text: post.summary } }] }, page, crumb];
  return (<><Header current="/health/" /><main><JsonLd data={ld} /><PostPage post={post} /></main><Footer review={`${post.reviewer} · ${post.published_at}`} /></>);
}
