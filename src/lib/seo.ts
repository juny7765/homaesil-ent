import { CLINIC, DOCS, MAIN, MAPS, ORDER, PageEntry, TRACKS, REVIEWER } from "@/lib/content";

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

export function pageMeta(p: PageEntry) {
  const url = CLINIC.site + p.url;
  if (p.type === "intro") return { title: `${CLINIC.name} | 수면·어지럼증·성장·귀코목 클리닉`, description: "수원 권선구 호매실. 이비인후과 전문의 2인과 소아청소년과 전문의가 함께 진료합니다. 코골이·수면무호흡, 어지럼증, 소아 성장, 귀·코·목 질환.", url };
  if (p.type === "main") { const m = MAIN[p.track]; return { title: `${TRACKS[p.track].name} | 수원 호매실`, description: m.sub.slice(0, 150), url }; }
  if (p.type === "sub") return { title: `${p.title} | ${TRACKS[p.track].name}`, description: String(p.page.data.answer ?? "").slice(0, 155), url };
  const d: Record<string, string> = { about: "의료진 소개, 진료 방향, 장비와 공간, 언론보도.", visit: "진료시간, 휴진 안내, 예약 방법, 오시는 길과 주차.", health: "수면·어지럼증·성장·귀코목 질문형 건강정보와 공지사항.", location: "호매실연세이비인후과 오시는 길. 수원시 권선구 호매실로 104번길 24-43 중앙 파크뷰 A동 4층. 자가용·주차·대중교통 안내와 지도 길찾기." };
  return { title: p.title, description: d[p.type] ?? "", url };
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
