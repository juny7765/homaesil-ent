import Link from "next/link";
import { IntroSplash } from "./splash";
import { MAIN, TRACKS, TrackKey, SubPage, href, hubHref, REVIEWER, CLINIC, ORDER, DOCS } from "@/lib/content";
import { HOME_FAQ, HOME_INTRO, HOME_FOR, HOME_DOCS, HOME_LOCATION, SLEEP_TEST_QA, SLEEP_INSURANCE_QA, SLEEP_INSURANCE_SRC } from "@/lib/seo";
import { LOCAL } from "@/lib/local";
import { TRACK_LABEL, type Post } from "@/lib/cms";
import { PostLinks } from "./post-links";
import { PressRail } from "./press-rail";
import PRESS from "@/data/press.json";
import fs from "node:fs";
import path from "node:path";
/* 언론보도는 기사 사진이 모두 준비된 뒤에만 노출 */
const PRESS_READY = PRESS.every((p) => fs.existsSync(path.join(process.cwd(), "public", p.img)));
import { Btn, BookBtn, Card, Check, Chips, Crumb, Doctors, Eyebrow, Faq, Grid, H2, Section, Steps, Table, Visit, Icon } from "./ui";

/** 지역 안내 카드 — 수원 지역 검색어 대표 페이지에만 나온다(lib/local.ts) */
function LocalGuide({ url, alt }: { url: string; alt?: boolean }) {
  const g = LOCAL[url]?.guide; if (!g) return null;
  return <Section alt={alt} id="guide"><H2>{g.title}</H2><Grid cols={4}>{g.cards.map(([a, b, h]) => <Card key={a} title={a} body={b} href={h} />)}</Grid></Section>;
}

/** 진료 페이지 아래의 관련 건강정보·칼럼(연결표: lib/related.ts) */
function PagePosts({ title, posts }: { title: string; posts: Post[] }) {
  if (!posts.length) return null;
  return <div><h3 className="plist-t">{title}</h3><PostLinks posts={posts} /></div>;
}

/* ---------- 전용 메인 ---------- */
export function TrackMain({ k, posts = [] }: { k: TrackKey; posts?: Post[] }) {
  const m = MAIN[k]; const t = TRACKS[k]; const local = LOCAL[t.url];
  const lastAlt = k === "sleep" && PRESS_READY; // 마지막 두 구역의 바탕색 순서
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="txt">
          {local?.label
            ? <h1 className="h1wrap"><Eyebrow>{local.label}</Eyebrow>{" "}<span className="h1">{m.h1}</span></h1>
            : <><Eyebrow>{t.name}</Eyebrow><h1 className="h1">{m.h1}</h1></>}
          <p className="lead">{m.sub}</p>
          <div className="actions"><BookBtn /></div>
        </div>
        <div className="pic"><img src={`/img/hero_${k}.webp`} alt={`${t.name} 진료 장면`} width={1152} height={768} fetchPriority="high" /></div>
      </div></section>

      {m.features && (
        <Section><H2>{t.short}클리닉의 6가지 약속</H2>
          <Grid cols={3}>{m.features.map(([a, b, im]) => im ? <Card key={a} title={a} body={b} img={im} /> : <div className="feat" key={a}><div><b>{a}</b><p>{b}</p></div></div>)}</Grid>
        </Section>
      )}
      <Section alt><H2>{m.chips_t}</H2>
        <Grid cols={Math.min(m.chips.length, 4) as 2 | 3 | 4}>{m.chips.map(([a, b, h, im]) => <Card key={a} title={a} body={b} href={href(h)} icon img={im} />)}</Grid>
      </Section>
      <Section id="flow"><H2>{m.flow_t_override ?? m.flow_t}</H2><Steps items={m.flow} />
        {m.flow_note && <><div className="box">{m.flow_note}</div><div className="actions"><Btn href="/visit/">예약하기</Btn><Btn href={`tel:${CLINIC.tel.replace(/-/g, "")}`} kind="s">전화 문의하기</Btn></div></>}
      </Section>
      <Section alt><H2>{m.s4_t}</H2>
        <Grid cols={Math.min(m.s4.length, 4) as 2 | 3 | 4}>{m.s4.map(([a, b, h, im]) => <Card key={a} title={a} body={b} href={href(h)} icon img={im} />)}</Grid>
      </Section>
      <Section><H2>진료하는 의료진</H2><Doctors track={k} slug={k} /></Section>
      {k === "sleep" && PRESS_READY && (
        <Section alt id="press"><H2>언론보도</H2>
          <p className="lead">언론에 소개된 호매실연세이비인후과의 수면 진료 이야기입니다.</p>
          <PressRail items={PRESS} />
        </Section>
      )}
      {k === "sleep" && <section className="section" style={{ paddingTop: 0, paddingBottom: 56 }}><div className="wrap"><SelfcheckBanner /></div></section>}
      <LocalGuide url={t.url} alt />
      <Section alt={!local && !lastAlt}><H2>{t.short} 진료 전 자주 묻는 질문</H2><Faq items={m.faq} reviewer={REVIEWER[k]} /><PagePosts title={`${t.name} 건강정보와 칼럼`} posts={posts} /></Section>
      <Section alt={!!local || lastAlt}><H2>진료시간과 방문 안내</H2><Visit /></Section>
    </>
  );
}

/* ---------- 서브 (A 질환 / B 검사 / C 치료 / D 소아·연계 / H 허브) ---------- */
export function SubTemplate({ track, page, url, parent, posts = [] }: { track: TrackKey; page: SubPage; url: string; parent?: { name: string; href: string }; posts?: Post[] }) {
  const { slug, title, kind, data: d } = page; const t = TRACKS[track];
  const video: [string, string] | undefined = d.video;
  const hasPoster = true;
  const pic = video ? (
    video[1].startsWith("http")
      ? <iframe className="video" src={video[1].replace("youtu.be/", "www.youtube.com/embed/")} title={video[0]} loading="lazy" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
      : <div className="poster"><img src={`/img/sub_${slug}.webp`} alt={`${title} 관련 장면`} width={1152} height={768} /><div className="play"><span><svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg></span><span className="cap">▶ {video[0]}</span></div></div>
  ) : <img src={`/img/sub_${slug}.webp`} alt={`${title} 관련 장면`} width={1152} height={768} fetchPriority="high" />;

  let n = 0; const alt = () => (n++ % 2 === 0);
  const flowTitle = kind === "C" ? "치료는 어떻게 진행되나요?" : "진료·검사는 어떻게 진행되나요?";
  return (
    <>
      <section className="hero sub"><div className="wrap">
        <div className="txt">
          <Crumb track={track} title={title} parent={parent} />
          <Eyebrow>{t.name}</Eyebrow>
          <h1 className="h1 sm">{LOCAL[url]?.h1 ?? title}</h1>
          <div className="answer">{d.answer}</div>
          <div className="actions"><BookBtn /></div>
        </div>
        <div className="pic">{hasPoster && pic}</div>
      </div></section>

      {(kind === "A" || kind === "D") && <Section alt={alt()}><H2 sub="2개 이상 해당하면 진료를 권합니다">{kind === "A" ? "이런 증상이 있다면 확인해 보세요" : "보호자가 확인할 신호"}</H2><Check items={d.check} /></Section>}
      {kind === "H" && <Section alt={alt()}><H2>어떤 질환이 있나요?</H2><Grid cols={3}>{(d.hub as (string | undefined)[][]).map(([a, b, im]) => <Card key={a} title={a!} body={b!} href={hubHref(a!)} icon img={im} />)}</Grid></Section>}
      {kind === "A" && <Section alt={alt()}><H2>{d.cause_t}</H2><Grid cols={(d.cause as string[][]).length === 4 && (d.cause as string[][])[0][2] ? 4 : 3}>{(d.cause as [string, string, string?][]).map(([a, b, im]) => im ? <Card key={a} title={a} body={b} img={im} /> : <div className="plain" key={a}><h3>{a}</h3><p>{b}</p></div>)}</Grid></Section>}
      {kind === "B" && <Section alt={alt()}><H2>어떤 경우에 받나요?</H2><Check items={d.when} /></Section>}
      {kind === "C" && <Section alt={alt()}><H2>누구에게 해당하나요?</H2><Check items={d.who} /></Section>}
      {kind === "D" && <Section alt={alt()}><H2>진료 범위와 연계</H2><Grid cols={Math.min(d.scope.length, 4) as 2 | 3 | 4}>{(d.scope as [string, string, string][]).map(([a, b, h]) => <Card key={a} title={a} body={b} href={href(h)} />)}</Grid></Section>}

      <Section id="flow" alt={alt()}><H2>{flowTitle}</H2><Steps items={d.flow} /></Section>

      {kind === "B" && <Section alt={alt()}><H2>검사 전 준비사항과 안내</H2>
        <Grid cols={4}>{(d.info as [string, string][]).map(([a, b]) => <div className="info" key={a}><small>{a}</small><b>{b}</b></div>)}</Grid>
        <div className="box">준비사항 · {(d.prep as string[]).join(" · ")}</div></Section>}
      {kind === "A" && <Section alt={alt()}><H2>치료와 관리</H2>
        <Grid cols={3}>{(d.treat as (string | undefined)[][]).map((x) => <Card key={x[0]} title={x[0]!} body={x[1]!} href={x[2] ? href(x[2]) : undefined} img={x[3]} />)}</Grid></Section>}
      {kind === "C" && <><Section alt={alt()}><H2>{compareTitle(d.compare_h)}</H2><Table head={d.compare_h} rows={d.compare} /></Section><Section alt={alt()}><H2>치료 후 관리</H2><Check items={d.after} /></Section></>}

      {LOCAL[url] && <LocalGuide url={url} alt={alt()} />}
      <Section alt={alt()}><H2>진료하는 의료진</H2><Doctors track={track} slug={slug} /></Section>
      {(url === "/sleep/snoring/" || url === "/sleep/psg/") && <section className="section" style={{ paddingTop: 0, paddingBottom: 56 }}><div className="wrap"><SelfcheckBanner /></div></section>}
      <Section alt={alt()}><H2>자주 묻는 질문</H2><Faq items={d.faq} reviewer={REVIEWER[track]} /><PagePosts title={`${title} 관련 건강정보`} posts={posts} /></Section>
      {d.notice && <div className="wrap" style={{ paddingBottom: 24 }}><div className="notice">{d.notice}</div></div>}
      <Section alt={alt()}><H2>관련 진료</H2><Chips items={(d.rel as [string, string][]).map(([a, h]) => [a, href(h)])} /><Visit /></Section>
    </>
  );
}

/* ---------- 인트로 ---------- */
const INTRO_META: Record<TrackKey, [string, string]> = {
  sleep: ["코골이·무호흡 · 기면증 · 렘수면행동장애", "코를 골거나 자도 피곤한 분, 수면 전 다리 불편, 잠꼬대가 심한 분"],
  dizziness: ["이석증·메니에르·전정 질환 진료", "어지럼이 반복되거나 갑자기 심한 분"],
  growth: ["키 성장·성조숙증·소아비만 평가와 관리", "아이의 키·사춘기 속도가 걱정되는 보호자"],
  ent: ["소아청소년과 이비인후과 진료", "귀·코·목 불편으로 진료를 찾는 분"],
};
/** 비교표 제목: "구분" 표는 선택지를 vs로, 항목형 표는 "○○별 비교" */
function compareTitle(h: string[] = []) {
  if (!h.length) return "비교";
  if (h[0] === "구분") return h.slice(1).filter((x) => x !== "확인 사항").join(" vs ");
  return `${h[0]}별 비교`;
}

export function Intro({ posts = [] }: { posts?: Post[] }) {
  return (
    <>
    <section className="intro2">
      <IntroSplash />
      <h1 className="sr">수원 호매실 이비인후과 · 수면·어지럼증·성장 클리닉</h1>
      <div className="grid4">
        {ORDER.map((k, i) => (
          <Link className="tile2" key={k} href={TRACKS[k].url}>
            <img src={`/img/tile_${k}.webp`} srcSet={`/img/tile_${k}-768.webp 768w, /img/tile_${k}.webp 1536w`} sizes="(max-width: 900px) 100vw, 50vw" alt={`${TRACKS[k].name} 진료 장면`} width={1536} height={1024} loading={i < 2 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
            <div className="veil" />
            <div className="t">
              <span className="n">{k === "ent" ? "Specialty Clinic" : `${TRACKS[k].url.replace(/\//g, "")} clinic`}</span>
              <h2>{TRACKS[k].name}</h2>
              <p>{INTRO_META[k][0]}</p>
              <span className="go">{TRACKS[k].short} 전용 메인 →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
    <section className="section homeinfo" id="about-clinic">
      <div className="wrap stack">
        <div><h2 className="h2">{HOME_FAQ[0][0]}</h2>
          <p className="h2sub">{HOME_INTRO}</p></div>
        <div className="homeqa">
          {ORDER.map((k) => (
            <div className="plain" key={k}><h3>{TRACKS[k].name}에서는 무엇을 진료하나요?</h3><p>{MAIN[k].sub}</p>
              <p className="homefor-t">이런 분께 권합니다</p>
              <ul className="homefor">{HOME_FOR[k].map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="more" href={TRACKS[k].url}>{TRACKS[k].name} 자세히 보기 →</Link></div>
          ))}
          <div className="plain"><h3>{SLEEP_TEST_QA[0]}</h3><p>{SLEEP_TEST_QA[1]}</p><Link className="more" href="/sleep/psg/">수원 수면다원검사 안내 보기 →</Link></div>
          <div className="plain"><h3>{SLEEP_INSURANCE_QA[0]}</h3><p>{SLEEP_INSURANCE_QA[1]}</p><p className="homesrc">근거: <a href={SLEEP_INSURANCE_SRC} target="_blank" rel="noopener noreferrer">건강보험심사평가원 수면다원검사 급여기준</a></p></div>
          <div className="plain"><h3>진료시간은 어떻게 되나요?</h3><p>{CLINIC.hours.join(", ")}입니다. 휴진과 변경 사항은 공지사항에서 확인하실 수 있습니다.</p><Link className="more" href="/visit/">진료·방문 안내 →</Link></div>
          <div className="plain"><h3>병원 위치와 주차는 어떻게 되나요?</h3><p>{HOME_LOCATION}</p><Link className="more" href="/about/location/">오시는길 →</Link></div>
        </div>
        <div className="homedocs"><h3>의료진</h3>
          <ul>{HOME_DOCS.map(([k, line]) => <li key={k}><b>{DOCS[k].name}</b> <span className="spec">{DOCS[k].spec.split(" · ")[0]}</span> · {line}</li>)}</ul>
          <Link className="more" href="/about/">의료진 소개 보기 →</Link></div>
        {posts.length > 0 && (
          <div className="homeposts"><h3>최근 칼럼·건강정보</h3>
            <div className="homeposts-grid">{posts.slice(0, 3).map((p) => (
              <Link className="plain" key={p.slug} href={`/health/${p.slug}/`}><span className="tag">{TRACK_LABEL[p.track] ?? "건강정보"}</span><h4>{p.title}</h4>{p.summary && <p>{p.summary}</p>}<span className="date">{p.published_at}</span></Link>
            ))}</div>
            <Link className="more" href="/health/">건강정보 전체 보기 →</Link></div>
        )}
      </div>
    </section>
    </>
  );
}
export function SelfcheckBanner() {
  return (
    <div className="sc-banner">
      <div><b>수면무호흡증 자가진단</b><span>코골이·낮 졸림 등 10문항으로 1분 만에 가능성을 확인해 보세요.</span></div>
      <Btn href="/sleep/selfcheck/">자가 체크 하러 가기</Btn>
    </div>
  );
}
export { Icon };
