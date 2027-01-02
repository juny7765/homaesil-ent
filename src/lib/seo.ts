import { CLINIC, DOCS, MAIN, MAPS, ORDER, TRACKS, REVIEWER, type PageEntry, type TrackKey } from "@/lib/content";
import { LOCAL } from "@/lib/local";
import { SUB_DESCRIPTION } from "@/lib/descriptions";

/** 홈 첫 소개 문단 — 화면 표시와 FAQPage 첫 답에 같이 쓴다 */
export const HOME_INTRO = `${CLINIC.name}는 수원시 권선구 호매실에 있는 이비인후과 의원으로, 호매실동·금곡동·당수동 등 서수원 지역에서 편하게 다니실 수 있습니다. 이비인후과 전문의 2인과 소아청소년과 전문의 1인이 귀·코·목 진료와 수면·어지럼증·성장 클리닉을 한곳에서 진료합니다. 원내에 1인 수면검사실과 평형·청력 검사 장비를 갖추고 있어, 검사로 원인을 먼저 확인한 뒤 치료 방향을 함께 정합니다. 아이 진료는 소아청소년과 전문의가 맡아 아이부터 어른까지 가족이 함께 다니실 수 있습니다.`;

/** 클리닉별 "이런 분께 권합니다" — 홈 화면과 FAQPage 답에 같이 쓴다 */
export const HOME_FOR: Record<TrackKey, string[]> = {
  sleep: ["코골이가 심하다는 말을 자주 듣는 분", "자고 일어나도 개운하지 않고 낮에 자주 졸린 분", "자는 동안 숨이 멈춘다는 말을 들은 분"],
  dizziness: ["누울 때나 고개를 돌릴 때 빙글 도는 어지럼이 있는 분", "어지럼이 반복되거나 귀 먹먹함·이명이 함께 있는 분", "갑자기 심한 어지럼으로 일상생활이 어려운 분"],
  growth: ["또래보다 키가 작아 성장이 걱정되는 아이", "사춘기 신호가 또래보다 일찍 보이는 아이", "체중이 늘어 성장에 영향이 있을지 걱정되는 아이"],
  ent: ["코막힘·콧물이 오래가거나 비염이 반복되는 분", "중이염이 자주 생기거나 귀가 잘 들리지 않는 분", "목이 자주 붓거나 삼킬 때 불편한 분"],
};

/** 수원 수면다원검사 문답(2026-12 병원 확인: 원내 1인 수면검사실, 소요 시간은 일반 병원과 비슷) */
export const SLEEP_TEST_QA: [string, string] = ["수원에서 수면다원검사는 어떻게 받나요?",
  `${CLINIC.name}는 원내에 1인 수면검사실이 있어 수원 호매실에서 멀리 가지 않고 수면다원검사를 받으실 수 있습니다. 먼저 이비인후과 진료로 증상과 코·목 구조를 확인한 뒤 검사를 예약합니다. 검사 날 저녁에 내원해 센서를 붙이고 하룻밤 주무시는 동안 뇌파·호흡·산소포화도·심전도·다리 움직임을 기록하며, 검사 중에는 별도 관찰실에서 밤새 지켜봅니다. 다음 날 아침 센서를 떼고 귀가하는 1박 일정이고, 정확한 입실·퇴실 시각은 예약할 때 안내해 드립니다. 결과가 나오면 진료실에서 설명드리고 양압기·수술·생활 관리 등 치료 방향을 함께 정합니다.`];

/** 수면다원검사 건강보험 문답 — 근거: 건강보험심사평가원 「나629 수면다원검사 급여기준」(2024.1.1 시행), 본인부담 20%는 국민건강보험공단 안내 */
export const SLEEP_INSURANCE_QA: [string, string] = ["수면다원검사도 건강보험이 적용되나요?",
  `건강보험 급여 기준을 충족하면 적용됩니다. 다만 코골이가 있다고 해서 모두 적용되는 것은 아닙니다. 수면무호흡증을 확인하기 위한 검사라면 잦은 코골이, 자다가 숨이 멎거나 막히는 증상, 낮에 심하게 졸리는 증상 등이 하나 이상 있으면서, 진찰에서 편도가 크거나 기도가 좁아지는 등 기준에 맞는 소견이 있거나 고혈압·당뇨·심장질환·뇌혈관질환 병력이 있거나 체질량지수(BMI)가 30 이상이어야 합니다. 기면증이나 특발성 과다수면증이 의심될 때도 별도 기준에 따라 적용될 수 있습니다. 급여가 적용되면 검사료의 본인부담률은 20%이며, 실제 비용은 진찰료와 추가 검사에 따라 달라지므로 예약 전에 급여 적용 여부와 예상 비용을 문의해 주세요.`];
export const SLEEP_INSURANCE_SRC = "https://www.hira.or.kr/bbsDummy.do?brdBltNo=47808&brdScnBltNo=4&pgmid=HIRAA010006011000";

/** 의료진 한 줄 경력 — 의료진 소개(DOCS)·Physician 구조화 데이터에 이미 있는 내용만 쓴다 */
export const HOME_DOCS: [keyof typeof DOCS, string][] = [
  ["lee", "연세대학교 의과대학 졸업, 대한수면학회·평형의학회 정회원. 수면·어지럼증·귀코목·코 수술 진료"],
  ["park", "수면다원검사 교육이수자, 대한수면호흡학회 정회원. 수면·어지럼증·귀코목 진료"],
  ["kim", "한양대학교병원 소아청소년과 전공의 수료, 대한성장의학회 회원. 성장·소아 진료·예방접종"],
];

/** 홈 위치 답 — 주차·대중교통 포함(2026-12 병원 확인: 지하주차장 이용) */
export const HOME_LOCATION = `${CLINIC.address}에 있습니다. 자가용은 건물 지하주차장을 이용하시고 접수할 때 차량 번호를 알려 주세요. 대중교통은 수인분당선 오목천역·고색역에서 호매실 방면 버스로 갈아타시면 됩니다. 대표번호는 ${CLINIC.tel}입니다.`;

/** 홈 화면 안내 문답 — 화면 표시와 FAQPage 구조화 데이터에 같이 쓴다 */
export const HOME_FAQ: [string, string][] = [
  [`${CLINIC.name}는 어떤 병원인가요?`, HOME_INTRO],
  ...ORDER.map((k): [string, string] => [`${TRACKS[k].name}에서는 무엇을 진료하나요?`, `${MAIN[k].sub} 이런 분께 권합니다: ${HOME_FOR[k].join(", ")}.`]),
  SLEEP_TEST_QA,
  SLEEP_INSURANCE_QA,
  ["진료시간은 어떻게 되나요?", `${CLINIC.hours.join(", ")}입니다. 휴진과 변경 사항은 공지사항에서 확인하실 수 있습니다.`],
  ["병원 위치와 주차는 어떻게 되나요?", HOME_LOCATION],
  ["의료진은 어떻게 되나요?", HOME_DOCS.map(([k, line]) => `${DOCS[k].name}(${DOCS[k].spec.split(" · ")[0]}): ${line}`).join(" ")],
];
/* ---------- 구조화 데이터 공통 조각: 같은 병원·의료진은 어느 페이지에서나 같은 @id로 가리킨다 ---------- */
const TEL_INTL = `+82-${CLINIC.tel.replace(/^0/, "")}`;
export const clinicRef = () => ({ "@type": "MedicalClinic", "@id": `${CLINIC.site}/#clinic`, name: CLINIC.name, url: CLINIC.site });
/** "이유재 대표원장"·"박중수 원장(이비인후과 전문의)" → 의료진 소개(/about/)의 그 의료진. name에는 이름만 넣는다 */
export function doctorRef(who: string) {
  const k = (Object.keys(DOCS) as (keyof typeof DOCS)[]).find((x) => DOCS[x].name.split(" ")[0] === who.split(" ")[0]);
  if (!k) return undefined;
  const [name, ...rest] = DOCS[k].name.split(" ");
  return { "@type": ["Person", "Physician"], "@id": `${CLINIC.site}/about/#${k}`, name, jobTitle: rest.join(" ") || "원장", url: `${CLINIC.site}/about/`, worksFor: clinicRef() };
}
/** 이동 경로 — 화면 위쪽 경로(.crumb)와 같은 순서로 적는다 */
export function breadcrumbLd(items: [name: string, path: string][]) {
  return { "@type": "BreadcrumbList", itemListElement: [["홈", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: CLINIC.site + path })) };
}
export function crumbsOf(p: PageEntry): [string, string][] | undefined {
  if (p.type === "sub") return [[TRACKS[p.track].name, TRACKS[p.track].url], ...(p.parent ? [[p.parent.name, p.parent.href] as [string, string]] : []), [p.title, p.url]];
  if (p.type === "tour" || p.type === "equipment" || p.type === "location") return [["병원소개", "/about/"], [p.title, p.url]];
  return undefined;
}

export function physiciansLd() {
  return (Object.keys(DOCS) as (keyof typeof DOCS)[]).map((k) => {
    const d = DOCS[k]; const [name, ...rest] = d.name.split(" ");
    return { "@type": ["Person", "Physician"], "@id": `${CLINIC.site}/about/#${k}`, name, jobTitle: rest.join(" ") || "원장", description: `${d.spec}. ${d.lines.join(" / ")}`,
      medicalSpecialty: k === "kim" ? "Pediatric" : "Otolaryngologic", image: `${CLINIC.site}/img/doc_${k}.jpg`, url: `${CLINIC.site}/about/`,
      worksFor: clinicRef() };
  });
}

/** 사용자 지정 홈 제목(병원명 자동 접미사 없이 그대로 쓴다) */
export const HOME_TITLE = `수원수면다원검사 | ${CLINIC.name} 수면, 어지럼증, 성장, 귀코목 클리닉`;

/** 클리닉 메인 제목·설명 — 제목 뒤에는 " | 병원명"이 자동으로 붙는다. 수면·어지럼증·귀코목은 lib/local.ts에서 정한다 */
const MAIN_META: Partial<Record<TrackKey, { title: string; description: string }>> = {
  growth: { title: "수원 성장클리닉 | 키 성장 평가·성조숙증·성장판 검사", description: `수원 호매실 성장클리닉. ${MAIN.growth.sub}` },
};

/** 기타 페이지 제목·설명 */
const PAGE_META: Record<string, { title: string; description: string }> = {
  about: { title: "병원소개 | 수원 호매실 이비인후과 의료진·진료 방향·병원 공간", description: `수원 권선구 호매실 ${CLINIC.name} 병원소개. 이유재 대표원장과 박중수 원장(이비인후과 전문의), 김수현 원장(소아청소년과 전문의)의 학력·경력과 요일별 진료 일정, 진료 방향, 장비와 공간을 안내합니다.` },
  visit: { title: "진료 및 방문안내 | 진료시간·예약·오시는 길·주차", description: `${CLINIC.name} 진료시간과 휴진 안내, 예약 방법, 오시는 길과 주차 안내. 진료시간: ${CLINIC.hours.join(", ")}. 대표번호 ${CLINIC.tel}.` },
  health: { title: "건강정보 | 수면·어지럼증·성장·귀코목 질문과 답, 칼럼", description: `수원 호매실 ${CLINIC.name} 전문의가 검토한 건강정보. 코골이·수면무호흡, 어지럼증, 소아 성장, 귀·코·목 질환에 대한 질문과 답, 건강 칼럼과 병원 공지사항을 한곳에서 보실 수 있습니다. 진료 전 궁금한 점을 미리 확인해 보세요.` },
  tour: { title: "병원 둘러보기 | 수면센터·검사실·수술실·진료실", description: `${CLINIC.name}의 공간 안내입니다. 내부 전경, 진료실과 내시경, 청력 부스와 X-ray 검사실, 수술실, 수면센터의 1인 검사실·판독실까지 환자분이 이용하시는 공간을 구역별로 소개합니다.` },
  equipment: { title: "장비소개 | 수면다원검사·내시경·초음파·AI 골연령 판독", description: `${CLINIC.name} 장비소개. 수면다원검사, 청력·평형 검사, 내시경과 초음파, AI 골연령 판독 등 검사와 치료에 쓰는 장비를 수면·어지럼증·성장·귀코목 진료별로 소개합니다. 검사가 이뤄지는 공간은 병원 둘러보기에서 보실 수 있습니다.` },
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
  if (p.type === "intro") return { title: HOME_TITLE, description: `수원 호매실 이비인후과. 1인 검사실 수면다원검사와 코골이, 어지럼증, 소아 성장, 귀·코·목 질환을 전문의 3인이 진료합니다. 평일 저녁 7시 30분까지, 2·4주 일요일과 공휴일은 오후 1시까지 문을 엽니다.`, url };
  // 수원 지역 검색어 대표 페이지는 따로 정한 제목·설명을 쓴다
  const local = LOCAL[p.url];
  if (local) return { title: local.title, description: clip(local.description), url };
  if (p.type === "main") { const m = MAIN_META[p.track] ?? { title: TRACKS[p.track].name, description: MAIN[p.track].sub }; return { title: m.title, description: clip(m.description), url }; }
  if (p.type === "sub") {
    const track = TRACKS[p.track].name;
    // 설명문: 따로 적은 것이 있으면 그것을, 없으면 본문 첫 답변을 쓴다
    const description = SUB_DESCRIPTION[p.url] ?? clip(String(p.page.data.answer ?? ""));
    return { title: `${p.title} | 수원 호매실 ${track}`, description, url };
  }
  const m = PAGE_META[p.type] ?? { title: p.title, description: "" };
  return { title: m.title, description: clip(m.description), url };
}

export function clinicLd() {
  return {
    "@context": "https://schema.org", "@type": "MedicalClinic", "@id": `${CLINIC.site}/#clinic`, name: CLINIC.name, url: CLINIC.site, telephone: TEL_INTL, email: CLINIC.email,
    // 격주 일요일·공휴일 시간은 요일 형식으로 적을 수 없어 화면 안내와 같은 문장으로 둔다
    description: `진료시간: ${CLINIC.hours.join(", ")}. 1·3주 일요일은 휴진합니다.`,
    image: `${CLINIC.site}/og/hero_about.jpg`, logo: `${CLINIC.site}/img/logo.png`, hasMap: MAPS.kakao, sameAs: [MAPS.kakao, MAPS.naver, CLINIC.blog],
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
    ...(reviewer ? { reviewedBy: doctorRef(reviewer.split("(")[0]) } : {}),
    publisher: clinicRef() };
}

export const FEED = { "application/rss+xml": [{ url: "/feed.xml", title: `${CLINIC.name} 건강정보·칼럼` }] };
