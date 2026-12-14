import Link from "next/link";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { Section, H2, Eyebrow, Btn, Faq } from "@/components/ui";
import { JsonLd } from "@/components/jsonld";
import { SelfCheck } from "@/components/selfcheck";
import { SELFCHECK } from "@/lib/selfcheck-data";
import { CLINIC, REVIEWER } from "@/lib/content";
import { FEED, faqLd } from "@/lib/seo";

const URL = `${CLINIC.site}/sleep/selfcheck/`;
const TITLE = "수면무호흡증 자가진단 — 10문항으로 확인하는 1분 체크";
const DESC = "코골이, 자다가 숨 멎음, 낮 졸림 등 10개 문항으로 수면무호흡 가능성을 1분 만에 확인해 보세요. 결과를 바로 볼 수 있고, 어떤 경우에 수면다원검사가 필요한지 안내합니다.";
const N = SELFCHECK.reduce((n, g) => n + g.items.length, 0);
const FAQ: [string, string][] = [
  ["자가진단만으로 수면무호흡증을 알 수 있나요?", "아니요. 자가 체크는 가능성을 가늠하는 참고 자료입니다. 실제로 수면무호흡이 있는지, 얼마나 심한지는 자는 동안의 호흡과 산소포화도를 기록하는 수면다원검사로 확인합니다."],
  ["혼자 자서 코를 고는지, 숨이 멎는지 모르겠습니다.", "아침 두통과 입마름, 충분히 자도 남는 피로, 낮 졸림, 밤에 소변 때문에 자주 깨는 것이 단서가 됩니다. 휴대전화 녹음으로 코골이 소리가 끊겼다가 컥 하며 다시 이어지는지 들어 보는 것도 참고가 됩니다."],
  ["체크 항목이 몇 개 이상이면 병원에 가야 하나요?", "개수보다 내용이 중요합니다. 자다가 숨이 멎는 것을 누군가 보았거나 숨이 막혀 깬 적이 있다면 항목 수와 관계없이 진료 상담을 권합니다. 그 밖에는 세 개 이상 해당하면 점검을 받아 보시길 권합니다."],
  ["아이도 이 체크로 확인할 수 있나요?", "이 체크는 성인 기준입니다. 아이는 낮에 졸기보다 산만해지거나 입을 벌리고 자는 모습으로 나타나는 일이 많고, 편도와 아데노이드가 원인인 경우가 흔합니다. 소아 수면 진료에서 따로 확인합니다."],
  ["수면다원검사는 건강보험이 적용되나요?", "수면무호흡증 등이 의심되어 정해진 기준에 해당하면 건강보험이 적용됩니다. 기준 해당 여부는 검사 전 진료에서 확인해 드립니다."],
];

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: URL, types: FEED },
  openGraph: { title: TITLE, description: DESC, url: URL, images: [{ url: "/og/hero_sleep.jpg", width: 1200, height: 675 }] },
};

export default function Page() {
  const reviewer = REVIEWER.sleep;
  const ld = [
    { "@type": "MedicalWebPage", name: TITLE, description: DESC, url: URL, inLanguage: "ko", about: { "@type": "MedicalCondition", name: "수면무호흡증" },
      reviewedBy: { "@type": ["Person", "Physician"], name: reviewer.split(" ")[0], jobTitle: reviewer.split(" ").slice(1).join(" ") || "원장", worksFor: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site } },
      publisher: { "@type": "MedicalClinic", name: CLINIC.name, url: CLINIC.site } },
    { "@type": "BreadcrumbList", itemListElement: [["홈", `${CLINIC.site}/`], ["수면클리닉", `${CLINIC.site}/sleep/`], ["수면무호흡증 자가진단", URL]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    faqLd(FAQ),
  ];
  return (
    <><Header current="/sleep/" /><main>
      <JsonLd data={ld} />
      <section className="hero sub"><div className="wrap" style={{ flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <nav className="crumb" aria-label="현재 위치"><Link href="/">홈</Link><span>›</span><Link href="/sleep/">수면클리닉</Link><span>›</span><b>수면무호흡증 자가진단</b></nav>
        <Eyebrow>수면클리닉</Eyebrow><h1 className="h1 sm">수면무호흡증 자가진단</h1>
        <div className="answer" style={{ maxWidth: 820 }}>아래 {N}개 문항 가운데 해당하는 것을 표시하면 수면무호흡 가능성을 바로 확인할 수 있습니다. 자다가 숨이 멎는 것을 누군가 보았거나 숨이 막혀 깬 적이 있다면, 다른 항목과 관계없이 진료 상담을 권합니다. 이 체크는 진단이 아니며, 실제 여부와 정도는 수면다원검사로 확인합니다.</div>
      </div></section>
      <Section><H2>1분 자가 체크</H2><SelfCheck /></Section>
      <Section alt><H2>자가 체크로 알 수 있는 것과 없는 것</H2>
        <div className="prose">
          <p>자가 체크는 수면무호흡과 함께 나타나는 일이 많은 신호를 모아 본 것입니다. 해당 항목이 많을수록 가능성이 높아지지만, 항목 수가 곧 병의 심한 정도를 뜻하지는 않습니다. 코를 거의 골지 않는데도 무호흡이 있는 분이 있고, 반대로 코골이는 심해도 호흡은 유지되는 분도 있습니다.</p>
          <p>수면무호흡이 실제로 있는지, 한 시간에 몇 번이나 숨이 멎거나 얕아지는지, 그때 산소가 얼마나 떨어지는지는 자는 동안 기록해야만 알 수 있습니다. 그래서 자가 체크는 검사를 받아 볼지 판단하는 출발점으로 쓰는 것이 맞습니다.</p>
        </div>
      </Section>
      <Section><H2>함께 자는 사람이 확인해 줄 수 있는 신호</H2>
        <div className="prose">
          <ul>
            <li>코골이 소리가 이어지다 갑자기 조용해지고, 몇 초 뒤 '컥' 하며 다시 숨을 쉰다</li>
            <li>숨을 쉬려고 가슴과 배가 크게 들썩이는데 소리는 나지 않는 순간이 있다</li>
            <li>자는 동안 자주 뒤척이고, 입을 벌리고 잔다</li>
            <li>똑바로 누웠을 때 코골이가 더 심하다</li>
          </ul>
          <p>본인은 자는 동안의 일을 기억하지 못하는 경우가 많습니다. 함께 자는 분의 관찰이 가장 믿을 만한 단서입니다.</p>
        </div>
      </Section>
      <Section alt><H2>아이는 기준이 다릅니다</H2>
        <div className="prose">
          <p>이 체크는 성인을 기준으로 만들었습니다. 아이의 수면무호흡은 낮에 조는 것보다 산만함, 짜증, 아침에 일어나기 힘들어함, 입을 벌리고 자는 모습으로 나타나는 일이 많고, 편도와 아데노이드가 커서 생기는 경우가 흔합니다. 아이가 일주일에 사흘 이상 코를 곤다면 따로 확인해 보시길 권합니다.</p>
        </div>
        <div className="actions" style={{ marginTop: 8 }}><Btn href="/sleep/child/" kind="s">소아 수면 진료 보기</Btn></div>
      </Section>
      <Section><H2>검사는 어떻게 진행되나요</H2>
        <div className="prose">
          <p>먼저 진료에서 코와 목의 구조를 확인하고 증상을 듣습니다. 검사가 필요하다고 판단되면 병원에서 하룻밤 자면서 뇌파, 호흡, 산소포화도, 심전도, 다리 움직임을 함께 기록하는 수면다원검사를 합니다. 바늘을 쓰지 않아 아프지 않고, 아침에 바로 귀가할 수 있습니다. 수면무호흡증 등이 의심되어 정해진 기준에 해당하면 건강보험이 적용되며, 해당 여부는 검사 전 진료에서 확인해 드립니다.</p>
        </div>
        <div className="actions" style={{ marginTop: 8 }}><Btn href="/sleep/psg/">수면다원검사 안내</Btn><Btn href="/sleep/snoring/" kind="s">코골이·수면무호흡 진료</Btn><Btn href="/visit/" kind="s">진료·예약 안내</Btn></div>
      </Section>
      <Section alt><H2>자주 묻는 질문</H2><Faq items={FAQ} reviewer={reviewer} /></Section>
    </main><Footer review={`${reviewer} · 검토일 2026.12`} /></>
  );
}
