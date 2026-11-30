"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Row = { slug: string; track: string; title: string };
const PER = 15;

/* 건강정보 목록: 분류 탭 + 한 줄 목록 + 쪽 번호. 모든 행은 HTML에 포함하고 화면에서만 가려 검색 수집을 유지 */
export function HealthBoard({ rows, order, labels }: { rows: Row[]; order: string[]; labels: Record<string, string> }) {
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const read = () => { const h = window.location.hash.replace("#", ""); if (order.includes(h)) { setTab(h); setPage(1); } };
    read(); window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [order]);

  const visible = useMemo(() => rows.map((r, i) => (tab === "all" || r.track === tab ? i : -1)).filter((i) => i >= 0), [rows, tab]);
  const pages = Math.max(1, Math.ceil(visible.length / PER));
  const shown = new Map(visible.slice((page - 1) * PER, page * PER).map((i, k) => [i, (page - 1) * PER + k + 1]));
  const pick = (t: string) => { setTab(t); setPage(1); if (window.location.hash) history.replaceState(null, "", window.location.pathname); };
  const go = (p: number) => { setPage(p); document.getElementById("qa")?.scrollIntoView({ block: "start" }); };

  return (
    <div className="hb">
      <div className="hb-tabs" role="tablist" aria-label="건강정보 분류">
        {["all", ...order].map((t) => (
          <button type="button" role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} key={t} onClick={() => pick(t)}>{t === "all" ? "전체" : labels[t]}</button>
        ))}
      </div>
      <div className="hb-head" aria-hidden="true"><span>번호</span><span>분류</span><span>질문</span><span>보기</span></div>
      <ul className="hb-list">
        {rows.map((r, i) => (
          <li key={r.slug} hidden={!shown.has(i)}>
            <span className="no">{shown.get(i) ?? ""}</span>
            <span className="cat">{labels[r.track]}</span>
            <Link className="ttl" href={`/health/${r.slug}/`}>{r.title}</Link>
            <Link className="go" href={`/health/${r.slug}/`} tabIndex={-1} aria-hidden="true">보기</Link>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav className="hb-page" aria-label="쪽 이동">
          <button type="button" disabled={page === 1} onClick={() => go(page - 1)} aria-label="이전 쪽">‹</button>
          {Array.from({ length: pages }, (_, k) => k + 1).map((p) => (
            <button type="button" key={p} className={p === page ? "on" : ""} aria-current={p === page ? "page" : undefined} onClick={() => go(p)}>{p}</button>
          ))}
          <button type="button" disabled={page === pages} onClick={() => go(page + 1)} aria-label="다음 쪽">›</button>
        </nav>
      )}
    </div>
  );
}
