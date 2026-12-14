"use client";
import { useEffect } from "react";
import { CLINIC } from "@/lib/content";

// 구글 애널리틱스(GA4). 페이지 조회는 GA가 자동 기록하고(화면 전환 포함), 여기서는 클릭 이벤트만 보낸다.
//  - intro_clinic_click : 홈(인트로)의 클리닉 사진 4장 중 어느 것을 눌렀는지 (clinic = sleep | dizziness | growth | ent)
//  - phone_click        : 전화 걸기 링크를 누름 (page_path = 누른 페이지)
//  - booking_click      : 예약·문의(진료·방문 안내) 버튼을 누름
//  - related_page_click : 건강 Q&A·칼럼 글에서 진료 페이지로 이동
//  - 페이지 묶음(content_group): 홈 / 건강 Q&A / 칼럼 / 수면 / 어지럼증 / 성장 / 귀코목 / 병원 안내
const NAMES: Record<string, string> = { sleep: "수면클리닉", dizziness: "어지럼증클리닉", growth: "성장클리닉", ent: "귀·코·목 클리닉" };
type G = (...a: unknown[]) => void;
export function Analytics() {
  const id = CLINIC.ga;
  useEffect(() => {
    if (!id) return;
    const send: G = (...a) => (window as unknown as { gtag?: G }).gtag?.(...a);
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const tile = el?.closest?.("a.tile2") as HTMLAnchorElement | null;
      if (tile) {
        const key = (tile.getAttribute("href") || "").replace(/\//g, "");
        send("event", "intro_clinic_click", { clinic: key, clinic_name: NAMES[key] || key, link_url: tile.href });
        return;
      }
      const tel = el?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null;
      if (tel) { send("event", "phone_click", { page_path: location.pathname, link_text: (tel.textContent || "").trim().slice(0, 40) }); return; }
      const a = el?.closest?.("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const text = (a.textContent || "").trim().slice(0, 40);
      // 예약·문의: 진료·방문 안내(/visit/)로 가는 버튼(상단 메뉴·본문 모두)
      if (href.startsWith("/visit") && a.classList.contains("btn")) { send("event", "booking_click", { page_path: location.pathname, link_text: text }); return; }
      // 건강 Q&A·칼럼 글에서 진료 페이지로 넘어가는 클릭(본문 아래 버튼과 본문 안 링크)
      if (location.pathname.startsWith("/health/") && location.pathname !== "/health/" && href.startsWith("/") && !href.startsWith("/health") && (a.closest(".actions") || a.closest(".prose"))) {
        send("event", "related_page_click", { page_path: location.pathname, link_url: href, link_text: text });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [id]);
  if (!id) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
function hsGroup(p){if(p==="/")return"홈";if(p.indexOf("/health/col-")===0||p.indexOf("/column")===0)return"칼럼";if(p.indexOf("/health")===0)return"건강 Q&A";if(p.indexOf("/sleep")===0)return"수면";if(p.indexOf("/dizziness")===0)return"어지럼증";if(p.indexOf("/growth")===0)return"성장";if(p.indexOf("/ent")===0)return"귀코목";return"병원 안내"}
(function(){var ps=history.pushState;history.pushState=function(s,t,u){try{if(u)gtag("set",{content_group:hsGroup(new URL(u,location.href).pathname)})}catch(e){}return ps.apply(this,arguments)};window.addEventListener("popstate",function(){gtag("set",{content_group:hsGroup(location.pathname)})})})();
gtag("js",new Date());gtag("config","${id}",{content_group:hsGroup(location.pathname)});` }} />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
