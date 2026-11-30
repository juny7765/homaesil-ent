"use client";
import { useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

/* 관리자 허브(hub.aicited.kr) 입장 수신 화면.
   허브가 서명한 60초짜리 입장권을 확인해 로그인 상태를 만들고 관리자 화면(/admin/)으로 보낸다.
   기존 로그인 화면·계정·기능과는 무관하게 동작한다. 여기에는 비밀 값이 없다(공개키만 있음). */

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
/** 이 병원의 허브 이름. 다른 병원용 입장권은 거부한다 */
const AUD = "homaesil";
/** 허브 서명 공개키(Ed25519, SPKI DER base64). 공개값이다 */
const HUB_PUBLIC_KEY = "MCowBQYDK2VwAyEA1Suv/X/yl3kvzBaIoEbGRPoXi/MYZJfI8OlZMCcG7Bs=";

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const fromUrl = (s: string) => bytes(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "="));

/** 서명·대상·만료를 확인하고 1회용 토큰 해시를 꺼낸다. 하나라도 틀리면 null */
async function readTicket(ticket: string | null): Promise<string | null> {
  try {
    const [payload, sig] = (ticket ?? "").split(".");
    if (!payload || !sig) return null;
    const key = await crypto.subtle.importKey("spki", bytes(HUB_PUBLIC_KEY), { name: "Ed25519" }, false, ["verify"]);
    if (!(await crypto.subtle.verify({ name: "Ed25519" }, key, fromUrl(sig), new TextEncoder().encode(payload)))) return null;
    const p = JSON.parse(new TextDecoder().decode(fromUrl(payload)));
    if (p.a !== AUD || typeof p.t !== "string" || typeof p.e !== "number") return null;
    if (p.e < Math.floor(Date.now() / 1000)) return null;
    return p.t;
  } catch {
    return null;
  }
}

export default function HubEntry() {
  useEffect(() => {
    const ticket = new URLSearchParams(window.location.search).get("t");
    // 주소창에 입장권이 남지 않게 먼저 지운다
    window.history.replaceState(null, "", "/admin/hub-entry/");
    (async () => {
      const tokenHash = URL_ && KEY ? await readTicket(ticket) : null;
      // 1회용 토큰: 한 번 쓰면 Supabase가 폐기한다. 다시 열면 여기서 실패하고 로그인 화면이 나온다
      if (tokenHash) await createClient(URL_, KEY).auth.verifyOtp({ token_hash: tokenHash, type: "magiclink" });
      window.location.replace("/admin/");
    })();
  }, []);

  return <main className="section"><div className="wrap stack"><p className="eyebrow">호매실연세이비인후과 관리자</p><p>입장하는 중입니다…</p></div></main>;
}
