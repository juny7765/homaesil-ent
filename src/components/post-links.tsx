import Link from "next/link";
import { TRACK_LABEL } from "@/lib/cms";

/** 글 제목 목록(진료 페이지의 관련 글, 글 아래의 함께 볼 글) */
export function PostLinks({ posts }: { posts: { slug: string; track: string; title: string }[] }) {
  return <ul className="plist">{posts.map((p) => <li key={p.slug}><span>{TRACK_LABEL[p.track] ?? "건강정보"}</span><Link href={`/health/${p.slug}/`}>{p.title}</Link></li>)}</ul>;
}
