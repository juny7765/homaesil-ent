import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { PostPage } from "@/components/common-pages";
import { JsonLd } from "@/components/jsonld";
import { colThumb, getPosts } from "@/lib/cms";
import { CLINIC } from "@/lib/content";
import { FEED } from "@/lib/seo";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getPosts()).map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = (await getPosts()).find((p) => p.slug === slug); if (!post) return {};
  const th = post.track === "column" ? colThumb(slug) : null;
  return { title: post.title, description: post.summary, alternates: { canonical: `${CLINIC.site}/health/${slug}/`, types: FEED }, openGraph: { type: "article", title: post.title, description: post.summary, url: `${CLINIC.site}/health/${slug}/`, images: [{ url: th ? th.og : "/og/hero_health.jpg", width: 1200, height: 675 }] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = (await getPosts()).find((p) => p.slug === slug); if (!post) notFound();
  const url = `${CLINIC.site}/health/${slug}/`;
  const th = post.track === "column" ? colThumb(slug) : null;
  const reviewer = { "@type": ["Person", "Physician"], name: post.reviewer.split(" ")[0], jobTitle: post.reviewer.split(" ").slice(1).join(" ") || "원장", worksFor: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site } };
  const publisher = { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site };
  const ld = post.track === "column"
    ? [{ "@type": "Article", headline: post.title, description: post.summary, url, mainEntityOfPage: url, inLanguage: "ko", datePublished: post.published_at, dateModified: post.published_at, author: reviewer, publisher, image: `${CLINIC.site}${th ? th.og : "/og/hero_health.jpg"}` }]
    : [{ "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: post.title, acceptedAnswer: { "@type": "Answer", text: post.summary } }] },
       { "@type": "MedicalWebPage", name: post.title, description: post.summary, url, inLanguage: "ko", datePublished: post.published_at, reviewedBy: reviewer, publisher }];
  return (<><Header current="/health/" /><main><JsonLd data={ld} /><PostPage post={post} /></main><Footer review={`${post.reviewer} · ${post.published_at}`} /></>);
}
