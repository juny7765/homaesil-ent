import Link from "next/link";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { Section, H2, Table, Eyebrow, Btn } from "@/components/ui";
import { JsonLd } from "@/components/jsonld";
import { CLINIC } from "@/lib/content";
import { FEED, breadcrumbLd } from "@/lib/seo";

const TITLE = "비급여 진료비용 안내";
const DESC = `${CLINIC.name} 비급여 진료비용과 제증명 수수료 안내. 상급 병실료, 검사 및 진단, 약제 및 치료재료, 백신, 진단서 등 문서 발급 수수료.`;
export const metadata: Metadata = {
  title: TITLE, description: DESC,
  alternates: { canonical: "/fees/", types: FEED },
  openGraph: { type: "website", locale: "ko_KR", siteName: CLINIC.name, title: TITLE, description: DESC, url: "/fees/", images: [{ url: "/og/hero_visit.jpg", width: 1200, height: 675 }] },
};

/* 2026.06 고시 기준. 금액을 고칠 때는 이 표만 수정 */
const UPDATED = "2026.06";
const FEES: { title: string; rows: [string, string][] }[] = [
  { title: "상급 병실료", rows: [["상급 병실료", "200,000원"]] },
  { title: "검사 및 진단 항목", rows: [
    ["후각기능(인지 및 역치) 검사", "140,000원"],
    ["인플루엔자 A·B 바이러스항원검사", "30,000원"],
    ["코로나바이러스 항원검사", "30,000원"],
    ["인플루엔자/코로나 바이러스 항원검사", "50,000원"],
    ["초음파검사-두경부갑상선", "40,000원"],
    ["초음파검사-두경부, 갑상선, 부비동, 비골", "150,000원"],
    ["성선자극검사", "155,000원"],
    ["골연령검사", "30,000원"],
  ] },
  { title: "약제 및 치료재료", rows: [
    ["유착방지제", "130,000원"],
    ["큐탄플라스트", "130,000원"],
    ["히스토불린", "60,000원"],
    ["싱글릭스(대상포진 생바이러스 백신)", "230,000원"],
    ["파파세타몰주", "40,000원"],
    ["페라민플루", "90,000원"],
    ["비다민디", "30,000원"],
    ["영양수액", "30,000 ~ 100,000원"],
    ["Lais 초기요법", "170,000원"],
    ["Lais 유지요법", "230,000원"],
    ["제로이드인텐시브크림", "56,000원"],
    ["제로이드인텐시브로션", "56,000원"],
    ["제로이드리치크림", "60,000원"],
    ["덱세릴엠디크림", "90,000원"],
    ["아토베리어크림", "62,000원"],
    ["코세정기", "9,000원"],
    ["소금분말", "6,000원"],
    ["로렐린데포", "130,000원"],
    ["조맥톤", "160,000원"],
    ["유트로핀", "61,000원"],
  ] },
  { title: "백신 항목", rows: [
    ["스카이셀플루 4가 프리필드시린지, 플루아릭스테트라(독감 예방접종)", "40,000원"],
    ["프리베나 (폐렴구균 백신)", "120,000원"],
    ["박스뉴반스 (폐렴구균 백신)", "130,000원"],
    ["아다셀 (백일해, 파상풍, 디프테리아 백신)", "50,000원"],
    ["엠엠알 (홍역, 볼거리, 풍진 백신)", "35,000원"],
    ["조스타박스 (대상포진 생바이러스 백신)", "180,000원"],
    ["스카이조스터 (대상포진 생바이러스 백신)", "120,000원"],
  ] },
  { title: "제증명 수수료", rows: [
    ["진단서, 소견서", "10,000원"],
    ["영문처방전", "5,000원"],
    ["자비영유아검진, 언어발달장애진단서", "20,000원"],
    ["진료기록사본 1매", "2,000원 / 2매부터 1,000원"],
    ["영유검진결과지, 접종증명서, 진료확인서", "1,000원"],
    ["상해진단서 (3주 미만)", "100,000원"],
    ["상해진단서 (3주 이상)", "150,000원"],
  ] },
];

export default function Fees() {
  return (
    <><Header /><main>
      <JsonLd data={breadcrumbLd([["공지사항", "/health/#notice"], [TITLE, "/fees/"]])} />
      <section className="hero sub"><div className="wrap" style={{ flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <nav className="crumb" aria-label="현재 위치"><Link href="/">홈</Link><span>›</span><Link href="/health/#notice">공지사항</Link><span>›</span><b>비급여 진료비용 안내</b></nav>
        <Eyebrow>공지사항</Eyebrow><h1 className="h1 sm">비급여 진료비용 안내</h1>
        <div className="answer" style={{ maxWidth: 820 }}>의료법 제45조 및 동법 시행규칙 제42조의 2[비급여 진료비 고지]에 의거하여 비급여 진료비를 아래와 같이 안내드립니다. ({UPDATED} 기준)</div>
      </div></section>
      <Section>
        <ul className="fee-note">
          <li>행위료는 단일 개별 항목에 대한 비용으로 입원료, 마취료, 약제, 치료재료 등은 별도로 산정됩니다.</li>
          <li>치료재료는 규격에 따라 가격이 다를 수 있습니다.</li>
          <li>조회된 진료비는 단일 개별 항목의 1회 비용 기준이며, 시술범위/횟수 및 처방량에 따라 변동될 수 있습니다.</li>
          <li>제증명수수료의 비용 단위는 1매당 또는 1장당 발급비용을 의미합니다.</li>
        </ul>
        {FEES.map((f) => (
          <div className="fee" key={f.title}><h2 className="fee-h">{f.title}</h2><Table head={["항목", "금액"]} rows={f.rows} /></div>
        ))}
        <p className="fee-foot">문의 {CLINIC.tel}</p>
        <div className="actions"><Btn href="/visit/">진료·방문안내</Btn><Btn href="/health/#notice" kind="s">공지사항 목록</Btn></div>
      </Section>
    </main><Footer /></>
  );
}
