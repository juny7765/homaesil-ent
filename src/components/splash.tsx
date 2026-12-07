"use client";
import { useEffect } from "react";

// 인트로 첫 진입 인사말(약 2초). 클리닉 타일은 숨기지 않고 뒤에 미리 그려 두고, 흰 막이 걷히며 드러난다.
// 연출은 CSS만으로 끝나므로 스크립트가 늦거나 막혀도 화면이 가려진 채 남지 않는다. 세션당 1회, 누르면 바로 넘어감.
const SKIP = `try{if(sessionStorage.getItem("hs_splash"))document.documentElement.classList.add("no-splash")}catch(e){}`;
export function IntroSplash() {
  const done = () => document.documentElement.classList.add("no-splash");
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("hs_splash"); sessionStorage.setItem("hs_splash", "1"); } catch { /* storage 불가 시에도 1회 표시 */ }
    if (seen) { done(); return; }
    const t = setTimeout(done, 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div className="splash" onClick={done} aria-hidden="true">
        <p><span>안녕하세요</span><span>호매실연세이비인후과입니다.</span></p>
      </div>
    </>
  );
}
