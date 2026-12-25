import { CLINIC } from "@/lib/content";

/**
 * 네이버 검색 결과의 이미지 칸(캐러셀)에 보낼 진료 목록 — 홈에만 넣는다.
 * 형식: 네이버 서치어드바이저 「캐러셀(ListItem)」 안내의 ItemList 예제 2.
 * 앞의 5개가 먼저 보이므로 순서가 곧 노출 순서다. 순서·이름·사진은 여기서만 고친다.
 * 사진은 public/img/carousel/ 에 정사각형(600×600)으로 두고, 항목마다 다른 사진을 쓴다(로고·중복 금지).
 * 촬영본으로 바꿀 때는 같은 파일명으로 덮어쓴다. real: 병원 실제 사진 여부(기록용, 코드로 내보내지 않음).
 */
const ITEMS: { name: string; path: string; img: string; real: boolean }[] = [
  { name: "수면다원검사", path: "/sleep/psg/", img: "psg", real: true },
  { name: "코골이·수면무호흡", path: "/sleep/snoring/", img: "snoring", real: false },
  { name: "어지럼증 클리닉", path: "/dizziness/", img: "dizziness", real: false },
  { name: "소아 성장 클리닉", path: "/growth/", img: "growth", real: false },
  { name: "비염·축농증", path: "/ent/nose/", img: "nose", real: false },
  { name: "코 수술", path: "/ent/surgery/", img: "nose-surgery", real: true },
  { name: "중이염·귀 질환", path: "/ent/ear/", img: "ear", real: false },
  { name: "갑상선·목 초음파", path: "/ent/throat/thyroid/", img: "ultrasound", real: true },
];

export function carouselLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: ITEMS.map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name,
      image: `${CLINIC.site}/img/carousel/${it.img}.jpg`, url: CLINIC.site + it.path,
    })),
  };
}
