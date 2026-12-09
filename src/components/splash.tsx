"use client";
import { useEffect } from "react";

// 인트로 첫 진입 인사말(약 4초). 클리닉 타일은 숨기지 않고 뒤에 미리 그려 두고, 흰 막이 천천히 걷히며 드러난다.
// 글꼴이 준비된 뒤에 글자가 떠오르도록 시작 신호(html.splash-go)를 준다. 세션당 1회, 누르면 바로 넘어감.
const SKIP = `try{if(sessionStorage.getItem("hs_splash"))document.documentElement.classList.add("no-splash")}catch(e){}`;
const GO = `(function(){var h=document.documentElement,done=false;function go(){if(done)return;done=true;h.classList.add("splash-go")}
function font(){try{document.fonts.load('700 48px "Pretendard Variable"',"안녕하세요호매실연세이비인후과입니다.").then(go,go)}catch(e){go()}}
setTimeout(go,1500);var l=document.getElementById("pf");if(!l||l.sheet)font();else{l.addEventListener("load",function(){setTimeout(font,0)});l.addEventListener("error",go)}})()`;
export function IntroSplash() {
  const done = () => document.documentElement.classList.add("no-splash");
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("hs_splash"); sessionStorage.setItem("hs_splash", "1"); } catch { /* storage 불가 시에도 1회 표시 */ }
    if (seen) { done(); return; }
    const t = setTimeout(done, 7000); // 안전장치: 어떤 경우에도 7초 뒤에는 막을 치운다
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <noscript><style>{`.splash{display:none}`}</style></noscript>
      <div className="splash" onClick={done} onAnimationEnd={(e) => { if (e.animationName === "splash-out") done(); }} aria-hidden="true">
        <p><span>안녕하세요</span><span>호매실연세이비인후과입니다.</span></p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: GO }} />
    </>
  );
}
