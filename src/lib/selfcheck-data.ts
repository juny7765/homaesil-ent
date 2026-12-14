// 수면무호흡 자가 체크 문항(병원 자체 체크리스트). strong = 해당하면 항목 수와 관계없이 검사 상담 권유
export const SELFCHECK: { group: string; items: { id: string; text: string; strong?: boolean }[] }[] = [
  { group: "잠자는 동안", items: [
    { id: "a1", text: "옆방에서도 들릴 만큼 코를 크게 곤다는 말을 듣는다" },
    { id: "a2", text: "자다가 숨이 멎는 것을 가족이나 함께 자는 사람이 본 적이 있다", strong: true },
    { id: "a3", text: "자다가 숨이 막히거나 컥컥거리며 깬 적이 있다", strong: true },
    { id: "a4", text: "자는 동안 소변 때문에 두 번 이상 깬다" },
  ] },
  { group: "아침과 낮", items: [
    { id: "b1", text: "충분히 잔 것 같은데도 아침에 개운하지 않고 머리가 무겁거나 입이 마른다" },
    { id: "b2", text: "회의·운전·TV 시청 중에 졸음을 참기 어려울 때가 있다" },
    { id: "b3", text: "집중력이나 기억력이 예전 같지 않다고 느낀다" },
  ] },
  { group: "몸 상태", items: [
    { id: "c1", text: "고혈압 진단을 받았거나 혈압약을 먹고 있다" },
    { id: "c2", text: "최근 몇 년 사이 체중이 늘었거나 배가 많이 나온 편이다" },
    { id: "c3", text: "목이 굵은 편이거나 셔츠 목 단추가 꽉 낀다" },
  ] },
];
