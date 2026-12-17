import { CLINIC, DOCS, MAIN, MAPS, ORDER, TRACKS, REVIEWER, type PageEntry, type TrackKey } from "@/lib/content";

/** 홈 화면 하단 안내 문답 — 화면 표시와 FAQPage 구조화 데이터에 같이 쓴다 */
export const HOME_FAQ: [string, string][] = [
  [`${CLINIC.name}는 어떤 진료를 하나요?`, `이비인후과 전문의 2인과 소아청소년과 전문의 1인이 귀·코·목 진료와 수면클리닉, 어지럼증클리닉, 성장클리닉을 한곳에서 진료합니다.`],
  ...ORDER.map((k): [string, string] => [`${TRACKS[k].name}에서는 무엇을 진료하나요?`, MAIN[k].sub]),
  ["진료시간은 어떻게 되나요?", `${CLINIC.hours.join(", ")}입니다. 휴진과 변경 사항은 공지사항에서 확인하실 수 있습니다.`],
  ["병원 위치는 어디인가요?", `${CLINIC.address}입니다. 대표번호는 ${CLINIC.tel}입니다.`],
];
export function physiciansLd() {
  return (Object.keys(DOCS) as (keyof typeof DOCS)[]).map((k) => {
    const d = DOCS[k]; const [name, ...rest] = d.name.split(" ");
    return { "@type": ["Person", "Physician"], "@id": `${CLINIC.site}/about/#${k}`, name, jobTitle: rest.join(" ") || "원장", description: `${d.spec}. ${d.lines.join(" / ")}`,
      medicalSpecialty: k === "kim" ? "Pediatric" : "Otolaryngologic", image: `${CLINIC.site}/img/doc_${k}.jpg`, url: `${CLINIC.site}/about/`,
      worksFor: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site } };
  });
}

/** 사용자 지정 홈 제목(병원명 자동 접미사 없이 그대로 쓴다) */
export const HOME_TITLE = `${CLINIC.name} | 수원 호매실 수면·어지럼증·귀코목 클리닉`;

/** 클리닉 메인 제목·설명 — 제목 뒤에는 " | 병원명"이 자동으로 붙는다 */
const MAIN_META: Record<TrackKey, { title: string; description: string }> = {
  sleep: { title: "수원 수면클리닉 | 코골이·수면무호흡·수면다원검사", description: `수원 호매실 수면클리닉. ${MAIN.sleep.sub} 이비인후과 전문의 진료와 수면다원검사를 한곳에서 받으실 수 있습니다.` },
  dizziness: { title: "수원 어지럼증클리닉 | 이석증·메니에르병·전정신경염 검사와 치료", description: "수원 호매실 어지럼증클리닉. 비디오안진검사(VNG)·자동평형검사 등 평형·안진·청력 검사로 이석증, 메니에르병, 전정신경염 등 어지럼의 원인을 구분하고 이석치환술·전정재활 등 원인에 맞는 치료와 재발 관리를 안내합니다." },
  growth: { title: "수원 성장클리닉 | 키 성장 평가·성조숙증·성장판 검사", description: `수원 호매실 성장클리닉. ${MAIN.growth.sub}` },
  ent: { title: "귀·코·목 클리닉 | 수원 호매실 중이염·비염·축농증·편도 진료", description: "수원 호매실 귀·코·목 클리닉. 중이염·비염·편도부터 난청·갑상선·삼킴 문제까지, 이비인후과 전문의가 증상에 맞는 검사와 치료 과정을 안내합니다. 소아 귀·코·목 진료와 코 수술 상담도 함께 합니다." },
};

/** 기타 페이지 제목·설명 */
const PAGE_META: Record<string, { title: string; description: string }> = {
  about: { title: "병원소개 | 수원 호매실 이비인후과 의료진·진료 방향·언론보도", description: `수원 권선구 호매실 ${CLINIC.name} 병원소개. 이유재 대표원장과 박중수 원장(이비인후과 전문의), 김수현 원장(소아청소년과 전문의)의 의료진 소개와 진료 방향, 장비와 공간, 언론보도를 안내합니다.` },
  visit: { title: "진료 및 방문안내 | 진료시간·예약·오시는 길·주차", description: `${CLINIC.name} 진료시간과 휴진 안내, 예약 방법, 오시는 길과 주차 안내. 진료시간: ${CLINIC.hours.join(", ")}. 대표번호 ${CLINIC.tel}.` },
  health: { title: "건강정보 | 수면·어지럼증·성장·귀코목 질문과 답, 칼럼", description: `수원 호매실 ${CLINIC.name} 전문의가 검토한 건강정보. 코골이·수면무호흡, 어지럼증, 소아 성장, 귀·코·목 질환에 대한 질문과 답, 건강 칼럼과 병원 공지사항을 한곳에서 보실 수 있습니다. 진료 전 궁금한 점을 미리 확인해 보세요.` },
  tour: { title: "병원 둘러보기 | 수면센터·검사실·수술실·진료실", description: `수원 호매실 ${CLINIC.name} 내부를 사진으로 둘러보세요. 수면다원검사를 하는 수면센터, 검사실, 수술실, 진료실과 내부 전경을 차례로 안내합니다. 실제 병원 사진으로 진료 동선과 공간을 미리 확인하실 수 있습니다.` },
  equipment: { title: "장비소개 | 수면다원검사·내시경·초음파·AI 골연령 판독", description: `${CLINIC.name} 장비소개. 수면다원검사·내시경·초음파·AI 골연령 판독 등 정확한 진단과 치료를 위해 쓰는 검사·치료 장비와 시설을 수면·어지럼증·성장·귀코목 진료별로 소개합니다. 검사가 이뤄지는 공간은 병원 둘러보기에서 보실 수 있습니다.` },
  location: { title: "오시는길 | 수원 권선구 호매실로 위치·주차·대중교통", description: `${CLINIC.name} 오시는 길. ${CLINIC.address.replace("경기도 ", "")}. 자가용·주차와 버스 등 대중교통 안내, 카카오맵·네이버 지도 길찾기를 확인하세요. 대표번호 ${CLINIC.tel}.` },
  column: { title: "건강 칼럼 | 수면·어지럼증·성장·귀코목 전문의 칼럼", description: `수원 호매실 ${CLINIC.name} 전문의가 검토한 건강 칼럼. 코골이·수면무호흡, 어지럼증, 소아 성장, 귀·코·목 질환을 진료실에서 자주 받는 질문 중심으로 풀어 설명합니다. 질환별 증상과 검사, 치료, 생활 관리 방법을 정리했습니다.` },
};

/** 설명문: 줄바꿈을 정리하고 160자 안에서 문장 단위로 자른다(문장으로 자르면 너무 짧아질 때는 155자에서 자르고 …) */
function clip(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const sentences = t.match(/[^.]+(?:\.(?=\s|$)|$)/g) ?? [t];
  let out = "";
  for (const raw of sentences) { const s = raw.trim(); if (!s) continue; const next = out ? `${out} ${s}` : s; if (next.length > max) break; out = next; }
  if (out.length >= 110) return out;
  const cut = t.slice(0, max - 4); const sp = cut.lastIndexOf(" ");
  return (sp > 100 ? cut.slice(0, sp) : cut).replace(/[,·(]$/, "") + "…";
}

export function pageMeta(p: PageEntry) {
  const url = CLINIC.site + p.url;
  if (p.type === "intro") return { title: HOME_TITLE, description: `수원 권선구 호매실 ${CLINIC.name}. 이비인후과 전문의 2인과 소아청소년과 전문의 1인이 코골이·수면무호흡(수면다원검사), 어지럼증, 소아 성장, 귀·코·목 질환을 한곳에서 진료합니다. 대표번호 ${CLINIC.tel}.`, url };
  if (p.type === "main") { const m = MAIN_META[p.track]; return { title: m.title, description: clip(m.description), url }; }
  if (p.type === "sub") {
    const track = TRACKS[p.track].name;
    const base = clip(String(p.page.data.answer ?? ""));
    const description = base.length < 120 && !base.endsWith("…") ? `${base} 수원 호매실 ${CLINIC.name} ${track}에서 진료합니다.` : base;
    return { title: `${p.title} | 수원 호매실 ${track}`, description, url };
  }
  const m = PAGE_META[p.type] ?? { title: p.title, description: "" };
  return { title: m.title, description: clip(m.description), url };
}

export function clinicLd() {
  return {
    "@context": "https://schema.org", "@type": "MedicalClinic", "@id": `${CLINIC.site}/#clinic`, name: CLINIC.name, url: CLINIC.site, telephone: CLINIC.tel, email: CLINIC.email,
    image: `${CLINIC.site}/og/hero_about.jpg`, logo: `${CLINIC.site}/img/logo.png`, hasMap: MAPS.kakao, sameAs: [MAPS.kakao, MAPS.naver],
    address: { "@type": "PostalAddress", streetAddress: "호매실로 104번길 24-43 중앙 파크뷰 A동 4층", addressLocality: "수원시 권선구", addressRegion: "경기도", addressCountry: "KR" },
    medicalSpecialty: ["Otolaryngologic", "Pediatric"],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
    ],
    department: Object.values(TRACKS).map((t) => ({ "@type": "MedicalClinic", name: t.name, url: CLINIC.site + t.url })),
  };
}
export function faqLd(items: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}
export function webPageLd(p: PageEntry, title: string, description: string) {
  const reviewer = p.type === "main" || p.type === "sub" ? REVIEWER[p.track] : undefined;
  return { "@context": "https://schema.org", "@type": "MedicalWebPage", name: title, description, url: CLINIC.site + p.url, inLanguage: "ko",
    ...(reviewer ? { reviewedBy: { "@type": "Physician", name: reviewer.split("(")[0] } } : {}),
    publisher: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site } };
}

export const FEED = { "application/rss+xml": [{ url: "/feed.xml", title: `${CLINIC.name} 건강정보·칼럼` }] };
