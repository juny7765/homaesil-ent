import type { MetadataRoute } from "next";
import { execSync } from "node:child_process";
import { PAGES, CLINIC } from "@/lib/content";
import { getPosts } from "@/lib/cms";
export const dynamic = "force-static";
/** 페이지 수정일 = 마지막 배포(커밋) 시각. git을 쓸 수 없으면 빌드 시각 */
function lastDeploy(): string {
  try { return new Date(execSync("git log -1 --format=%cI", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()).toISOString(); }
  catch { return new Date().toISOString(); }
}
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts(); const built = lastDeploy();
  return [
    ...PAGES.map((p) => ({ url: CLINIC.site + p.url, lastModified: built, changeFrequency: "monthly" as const, priority: p.type === "intro" ? 1 : p.type === "main" ? 0.9 : 0.7 })),
    { url: `${CLINIC.site}/sleep/selfcheck/`, lastModified: built, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${CLINIC.site}/fees/`, lastModified: built, changeFrequency: "yearly" as const, priority: 0.5 },
    ...posts.map((p) => ({ url: `${CLINIC.site}/health/${p.slug}/`, lastModified: new Date(`${p.published_at}T09:00:00+09:00`).toISOString(), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
