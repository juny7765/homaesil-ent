import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CLINIC } from "@/lib/content";
import { Analytics } from "@/components/analytics";

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.site),
  title: { default: `${CLINIC.name} | 수면·어지럼증·성장·귀코목 클리닉`, template: `%s | ${CLINIC.name}` },
  description: "수원 권선구 호매실. 이비인후과 전문의 2인과 소아청소년과 전문의가 귀·코·목 진료와 수면·어지럼증·성장 클리닉을 한곳에서 진료합니다.",
  openGraph: { type: "website", locale: "ko_KR", siteName: CLINIC.name },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15305c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* 네이버 서치어드바이저 소유확인(2026-12-23 등록) — 지우면 소유확인이 풀린다 */}
        <meta name="naver-site-verification" content="7ace3f583c35a30b36b4d672f0c6b94db104c15f" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* 글꼴 CSS는 화면 표시를 막지 않도록 뒤늦게 적용(기본 글꼴로 먼저 그린 뒤 교체) */}
        <link id="pf" rel="stylesheet" media="print" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){var l=document.getElementById("pf");if(!l)return;function on(){l.media="all"}if(l.sheet)on();else l.addEventListener("load",on)})()` }} />
        <noscript><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" /></noscript>
      </head>
      <body>{children}<Analytics /></body>
    </html>
  );
}
