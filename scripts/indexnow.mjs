// IndexNow 알림: 운영 사이트의 sitemap.xml을 읽어 새로 생기거나 내용이 바뀐 주소만 Bing 등에 알린다.
// 상태(주소별 해시)는 .indexnow/state.json에 저장하고, GitHub Actions 캐시로 실행 사이에 이어 쓴다.
// 상태 파일이 없으면(첫 실행) 사이트맵의 모든 주소를 한 번 알린다.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";

const SITE = "https://homaesilent.com";
const HOST = "homaesilent.com";
const KEY = "61fb6482a3a30f909d73462b3d7b404c";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const STATE = ".indexnow/state.json";
const FORCE_ALL = process.env.INDEXNOW_FORCE_ALL === "true";

const get = async (url) => {
  const res = await fetch(url, { headers: { "user-agent": "homaesil-indexnow/1.0" }, redirect: "follow" });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.text();
};

// 1) 키 파일이 운영에 올라와 있는지 확인(없으면 IndexNow가 거부하므로 중단)
const served = (await get(KEY_LOCATION)).trim();
if (served !== KEY) throw new Error(`키 파일 내용이 다릅니다: ${KEY_LOCATION}`);

// 2) 사이트맵 주소 목록
const sitemap = await get(`${SITE}/sitemap.xml`);
const urls = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
if (!urls.length) throw new Error("사이트맵에서 주소를 찾지 못했습니다");

// 3) 각 페이지의 제목·설명·본문 텍스트로 해시 계산(스크립트·스타일 제외)
const fingerprint = (html) => {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
  const desc = (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || "";
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || html;
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return createHash("sha256").update(`${title}\n${desc}\n${text}`).digest("hex");
};

const prev = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf8")) : null;
const next = {};
const changed = [];
for (const url of urls) {
  try {
    const h = fingerprint(await get(url));
    next[url] = h;
    if (FORCE_ALL || !prev || prev[url] !== h) changed.push(url);
  } catch (e) {
    console.warn(`건너뜀: ${e.message}`);
    if (prev?.[url]) next[url] = prev[url];
  }
}
console.log(`사이트맵 ${urls.length}개 중 알릴 주소 ${changed.length}개${prev ? "" : " (첫 실행: 전체)"}`);

// 4) IndexNow 전송(한 번에 최대 10,000개)
if (changed.length) {
  for (let i = 0; i < changed.length; i += 10000) {
    const urlList = changed.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    console.log(`IndexNow 응답: HTTP ${res.status} (${urlList.length}개)`);
    if (res.status !== 200 && res.status !== 202) {
      console.log(await res.text());
      throw new Error("IndexNow 전송 실패 — 다음 실행에 다시 보냅니다");
    }
  }
  for (const u of changed) console.log(` - ${u}`);
}

mkdirSync(".indexnow", { recursive: true });
writeFileSync(STATE, JSON.stringify(next, null, 2));
