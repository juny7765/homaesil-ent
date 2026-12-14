"use client";
import { useState } from "react";
import Link from "next/link";
import { CLINIC } from "@/lib/content";
import { SELFCHECK } from "@/lib/selfcheck-data";

// 수면무호흡 자가 체크(병원 자체 체크리스트). 입력은 방문자 화면에서만 계산하고 어디에도 저장·전송하지 않는다.
// 애널리틱스에는 결과 구간과 체크 개수만 보낸다(개별 문항 응답은 보내지 않음).
const ALL = SELFCHECK.flatMap((g) => g.items);
type Level = "low" | "mid" | "high";
const RESULT: Record<Level, { tag: string; title: string; body: string }> = {
  low: { tag: "가능성이 낮은 편", title: "지금은 수면무호흡을 의심할 신호가 많지 않습니다", body: "체크한 항목이 적습니다. 다만 이 체크는 진단이 아니며, 코골이가 점점 심해지거나 낮 졸림이 생기면 다시 확인해 보시길 권합니다." },
  mid: { tag: "점검을 권합니다", title: "수면무호흡과 관련될 수 있는 신호가 여러 개 있습니다", body: "여러 항목에 해당합니다. 이 결과만으로 수면무호흡이라고 할 수는 없지만, 진료에서 코·목 상태를 확인하고 검사가 필요한지 상담해 보시길 권합니다." },
  high: { tag: "검사 상담을 권합니다", title: "수면 중 호흡을 직접 확인해 볼 필요가 있습니다", body: "숨이 멎는 것을 누군가 보았거나 숨이 막혀 깬 적이 있거나, 해당 항목이 많습니다. 실제로 수면무호흡이 있는지와 그 정도는 수면다원검사로만 알 수 있습니다. 진료 상담을 받아 보시길 권합니다." },
};
type G = (...a: unknown[]) => void;
const send: G = (...a) => (window as unknown as { gtag?: G }).gtag?.(...a);

export function SelfCheck() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState<Level | null>(null);
  const count = ALL.filter((i) => on[i.id]).length;
  const judge = (): Level => (ALL.some((i) => i.strong && on[i.id]) || count >= 6 ? "high" : count >= 3 ? "mid" : "low");
  const submit = () => {
    const lv = judge(); setDone(lv);
    send("event", "selfcheck_complete", { level: lv, checked_count: count });
    requestAnimationFrame(() => document.getElementById("sc-result")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const reset = () => { setOn({}); setDone(null); document.getElementById("sc-top")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const cta = (type: string) => send("event", "selfcheck_cta_click", { cta_type: type, level: done });
  const r = done ? RESULT[done] : null;
  return (
    <div className="sc" id="sc-top">
      <p className="sc-how">해당하는 항목을 모두 눌러 표시한 뒤 <b>결과 보기</b>를 누르세요. 1분이면 충분합니다.</p>
      {SELFCHECK.map((g) => (
        <fieldset className="sc-group" key={g.group}>
          <legend>{g.group}</legend>
          {g.items.map((i) => (
            <label className={`sc-item${on[i.id] ? " on" : ""}`} key={i.id}>
              <input type="checkbox" checked={!!on[i.id]} onChange={(e) => { setOn({ ...on, [i.id]: e.target.checked }); setDone(null); }} />
              <span className="sc-box" aria-hidden="true" /><span>{i.text}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <div className="sc-go">
        <button type="button" className="btn p" onClick={submit}>결과 보기</button>
        <span className="sc-count">표시한 항목 {count}개 / {ALL.length}개</span>
      </div>
      {r && (
        <div className={`sc-result ${done}`} id="sc-result" role="status" aria-live="polite">
          <span className="sc-tag">{r.tag}</span>
          <h3>{r.title}</h3>
          <p>{r.body}</p>
          <p className="sc-note">이 결과는 진단이 아니라 검사 필요성을 가늠하기 위한 참고 자료입니다. 입력한 내용은 저장되지 않습니다.</p>
          <div className="actions">
            {done !== "low" && <a className="btn p" href={`tel:${CLINIC.tel}`} onClick={() => cta("phone")}>전화 상담 {CLINIC.tel}</a>}
            <Link className={`btn ${done === "low" ? "p" : "s"}`} href="/sleep/psg/" onClick={() => cta("psg")}>수면다원검사 안내 보기</Link>
            <Link className="btn s" href="/visit/" onClick={() => cta("visit")}>진료·예약 안내</Link>
            <button type="button" className="btn s" onClick={reset}>다시 하기</button>
          </div>
        </div>
      )}
    </div>
  );
}
