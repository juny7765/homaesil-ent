// 페이지·글의 "본문이 실제로 바뀐 날"을 git 기록에서 찾아 src/data/lastmod.json에 적는다(사이트맵·글 수정일에 쓴다).
// Vercel은 저장소를 얕게 받아 기록을 볼 수 없으므로, 문구를 고친 뒤 로컬에서 실행하고 결과 파일을 함께 커밋한다.
//   git add -A && git commit … && node scripts/lastmod.mjs && git add src/data/lastmod.json && git commit …
// content.json·seed.json에 있는 문구는 자동으로 찾고, 코드에 적힌 화면(홈·방문안내 등)은 아래 MANUAL에 날짜를 적는다.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

/** 코드에 직접 적힌 화면의 마지막 본문 변경일 */
const MANUAL = {
  "/": "2026-12-17", // 소개 문단·문답 보강(42b472d, 5dcb152)
  "/visit/": "2026-12-17", // 지하주차장 안내(5dcb152)
  "/about/": "2026-11-27", // 장비·둘러보기 분리, 의료진 정리
  "/about/tour/": "2026-11-26",
  "/about/equipment/": "2026-11-26",
  "/about/location/": "2026-12-17", // 지하주차장 안내(5dcb152)
  "/fees/": "2026-12-02", // 비급여 표 게시(8f2b606)
  "/sleep/selfcheck/": "2026-12-14", // 신설(481c147)
  // 지역 안내 카드와 H1(81dceb2, lib/local.ts)
  "/ent/": "2026-12-23", "/sleep/": "2026-12-23", "/sleep/psg/": "2026-12-23", "/sleep/snoring/": "2026-12-23", "/dizziness/": "2026-12-23",
};

/** 도메인 연결일 — 그 전 수정은 공개 전 작업이라 글 수정일로 치지 않는다 */
const OPEN = "2026-12-02";

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 28 });
const kst = (iso) => new Date(new Date(iso).getTime() + 9 * 3600e3).toISOString().slice(0, 10);
const history = (file) => git("log", "--reverse", "--format=%H %cI", "--", file).trim().split("\n").map((l) => l.split(" "));

/** 커밋마다 {주소: 내용}을 만들어 마지막으로 달라진 날을 구한다 */
function track(file, pick) {
  const seen = {}; const date = {}; const first = {};
  for (const [hash, at] of history(file)) {
    for (const [k, raw] of Object.entries(pick(JSON.parse(git("show", `${hash}:${file}`))))) {
      const v = raw.replace(/\.(jpe?g|png|webp)"/g, '"'); // 사진 형식만 바꾼 것(jpg→webp)은 본문 변경으로 보지 않는다
      if (seen[k] !== v) { first[k] ??= kst(at); seen[k] = v; date[k] = kst(at); }
    }
  }
  return { date, first };
}

const tail = (slug) => (slug.includes("-") ? slug.split("-").slice(1).join("-") : slug);
const pages = track("src/data/content.json", (c) => {
  const out = {};
  for (const k of c.order) {
    out[c.tracks[k].url] = JSON.stringify(c.main[k]);
    for (const p of c.subs[k]) out[`${c.tracks[k].url}${tail(p.slug)}/`] = JSON.stringify([p.title, p.data]);
  }
  for (const g of ["ear", "nose", "throat"]) for (const p of c.detail[g].pages) out[`/ent/${g}/${tail(p.slug)}/`] = JSON.stringify([p.title, p.data]);
  return out;
}).date;
for (const [u, d] of Object.entries(MANUAL)) if (!pages[u] || pages[u] < d) pages[u] = d;

// 글: 처음 올린 뒤 제목·요약·본문을 고친 것만 적는다(나머지는 발행일을 그대로 쓴다)
const seed = track("src/data/seed.json", (s) => Object.fromEntries(s.posts.map((p) => [p.slug, JSON.stringify([p.title, p.summary, p.body])])));
const posts = Object.fromEntries(Object.entries(seed.date).filter(([k, d]) => d > seed.first[k] && d >= OPEN));

const sort = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync("src/data/lastmod.json", JSON.stringify({ pages: sort(pages), posts: sort(posts) }, null, 1) + "\n");
console.log(`페이지 ${Object.keys(pages).length}개, 고친 글 ${Object.keys(posts).length}개`);
