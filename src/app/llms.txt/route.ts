import { CLINIC, DOCS, MAIN, MAPS, ORDER, PAGES, TRACKS } from "@/lib/content";
import { getPosts } from "@/lib/cms";
export const dynamic = "force-static";
export async function GET() {
  const posts = await getPosts();
  const cols = posts.filter((p) => p.track === "column");
  const L: string[] = [];
  L.push(`# ${CLINIC.name}`, "", `> 경기도 수원시 권선구 호매실에 있는 의원입니다. 이비인후과 전문의 2인과 소아청소년과 전문의 1인이 귀·코·목 진료와 수면클리닉·어지럼증클리닉·성장클리닉을 한곳에서 진료합니다.`, "");
  L.push("## 기본 정보", `- 주소: ${CLINIC.address}`, `- 대표번호: ${CLINIC.tel}`, `- 진료시간: ${CLINIC.hours.join(" / ")}`, `- 홈페이지: ${CLINIC.site}/`, `- 카카오맵: ${MAPS.kakao}`, "");
  L.push("## 의료진", ...Object.values(DOCS).map((d) => `- ${d.name}: ${d.spec}. ${d.lines.join(" / ")}. 담당: ${d.tracks}`), "");
  L.push("## 클리닉", ...ORDER.map((k) => `- [${TRACKS[k].name}](${CLINIC.site}${TRACKS[k].url}): ${MAIN[k].sub}`), "");
  for (const k of ORDER) L.push(`## ${TRACKS[k].name} 진료 안내`, ...PAGES.filter((p) => p.type === "sub" && p.track === k).map((p) => `- [${p.title}](${CLINIC.site}${p.url})`), ...(k === "sleep" ? [`- [수면무호흡증 자가진단(10문항 체크)](${CLINIC.site}/sleep/selfcheck/): 코골이·숨 멎음·낮 졸림 등 문항으로 가능성을 확인하는 병원 자체 체크리스트. 진단이 아니며 확진은 수면다원검사로 함`] : []), "");
  L.push("## 병원 안내", ...PAGES.filter((p) => p.type !== "sub" && p.type !== "main" && p.type !== "intro").map((p) => `- [${p.title}](${CLINIC.site}${p.url})`), `- [비급여 진료비용 안내](${CLINIC.site}/fees/)`, "");
  L.push("## 의료진 칼럼", ...cols.map((p) => `- [${p.title}](${CLINIC.site}/health/${p.slug}/): ${p.summary} (검토 ${p.reviewer}, ${p.published_at})`), "");
  L.push("## 건강 Q&A", `- 질문형 건강정보 ${posts.length - cols.length}건: ${CLINIC.site}/health/`, `- 전체 주소 목록: ${CLINIC.site}/sitemap.xml`, `- 최신 글 피드: ${CLINIC.site}/feed.xml`, "");
  L.push("## 이용 안내", "- 이 사이트의 의학 정보는 의료진이 검토한 일반 안내이며 개별 진료를 대신하지 않습니다.", "");
  return new Response(L.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
