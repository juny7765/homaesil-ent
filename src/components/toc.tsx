"use client";
import { useEffect, useState } from "react";

// 칼럼 목차: PC에서는 본문 왼쪽에 붙어 따라오고, 지금 읽는 소제목을 강조한다. 모바일에서는 본문 위 상자로 표시.
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const pick = () => {
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= 140) cur = el.id;
      setOn(cur);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, [items]);
  return (
    <nav className="toc" aria-label="목차">
      <b>목차</b>
      <ol>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} className={on === i.id ? "on" : undefined}>{i.text}</a></li>)}</ol>
    </nav>
  );
}
