"use client";
import { useEffect } from "react";
import { CLINIC } from "@/lib/content";

// 구글 애널리틱스(GA4). 페이지 조회는 GA가 자동 기록하고(화면 전환 포함), 여기서는 클릭 이벤트만 보낸다.
//  - intro_clinic_click : 홈(인트로)의 클리닉 사진 4장 중 어느 것을 눌렀는지 (clinic = sleep | dizziness | growth | ent)
//  - phone_click        : 전화 걸기 링크를 누름 (page_path = 누른 페이지)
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
      if (tel) send("event", "phone_click", { page_path: location.pathname, link_text: (tel.textContent || "").trim().slice(0, 40) });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [id]);
  if (!id) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${id}");` }} />
    </>
  );
}
