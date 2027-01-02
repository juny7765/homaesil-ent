/**
 * 진료 페이지 ↔ 건강정보·칼럼 연결표(2027-01-02)
 * 왼쪽은 진료 페이지 주소, 오른쪽은 그 주제를 다루는 글의 slug. 앞에 적은 것부터 진료 페이지에 최대 4편이 나온다.
 * 같은 표를 거꾸로 읽어 글 아래의 "관련 진료"와 "함께 볼 글"에도 쓴다.
 * 공개되지 않은 글은 화면에서 저절로 빠진다. 새 글을 올리면 맞는 줄에 slug만 더하면 된다.
 */
export const RELATED: Record<string, string[]> = {
  /* 수면 */
  "/sleep/": ["col-snoring-danger", "faq-tired-sleep", "faq-daytime-sleepy", "col-psg-night"],
  "/sleep/snoring/": ["col-sleep-apnea-family-heredity", "col-sleep-position-snoring-apnea", "col-winter-nasal-congestion-snoring", "faq-snore-only", "faq-apnea-risk", "faq-apnea-bp", "faq-apnea-heart", "faq-apnea-untreated", "faq-apnea-weight", "faq-weight-apnea", "faq-alcohol-snore", "faq-sleep-position", "faq-snoring-device", "faq-pregnancy-snore", "faq-nose-snore", "faq-adult-snore-throat", "col-snoring-danger"],
  "/sleep/psg/": ["faq-psg-prep", "faq-apnea-selfcheck", "faq-tired-sleep", "col-psg-night", "faq-psg-cost"],
  "/sleep/cpap/": ["col-cpap-first-month", "col-sleep-apnea-cure-cpap-lifelong", "col-oral-appliance-instead-of-cpap-sleep-apnea", "faq-cpap-care", "faq-cpap-adapt", "faq-cpap-lifelong", "faq-oral-appliance", "col-cpap-health-insurance-coverage", "col-cpap-discomfort-snoring-surgery"],
  "/sleep/surgery/": ["col-cpap-discomfort-snoring-surgery", "faq-snoring-surgery", "faq-adult-snore-throat", "faq-septum-surgery"],
  "/sleep/narcolepsy/": ["faq-narcolepsy", "faq-daytime-sleepy", "faq-tired-sleep"],
  "/sleep/hypersomnia/": ["faq-daytime-sleepy", "faq-tired-sleep", "faq-narcolepsy"],
  "/sleep/rls/": ["faq-rls", "faq-leg-sleep"],
  "/sleep/insomnia/": ["faq-insomnia-nonmed", "faq-sleep-hygiene", "faq-sleeping-pill", "col-teen-late-sleep-delayed-sleep-phase"],
  "/sleep/rbd/": ["faq-rbd", "faq-sleep-violent"],
  "/sleep/medication/": ["faq-sleeping-pill", "faq-rls", "faq-narcolepsy", "faq-insomnia-nonmed"],
  "/sleep/others/": ["col-teen-late-sleep-delayed-sleep-phase", "faq-daytime-sleepy", "faq-leg-sleep", "faq-sleep-violent"],
  "/sleep/child/": ["col-child-snoring-attention-morning-fatigue", "col-child-bedwetting-snoring", "col-child-night-terrors-screaming-sleep", "faq-child-snore", "faq-child-mouth-breath", "faq-adenoid"],
  /* 어지럼증 */
  "/dizziness/": ["col-dizzy-ear", "faq-dizzy-dept", "faq-dizzy-er", "col-not-bppv-other-dizziness-causes", "faq-dizzy-stroke", "faq-dizzy-anemia", "faq-orthostatic", "faq-dizzy-drug", "faq-morning-dizzy", "faq-neck-dizzy", "faq-dizzy-prevent", "faq-dizzy-med", "faq-motion-sickness", "faq-travel-dizzy", "col-car-sickness-child-adult-inner-ear", "col-pregnancy-dizziness-bppv-or-blood-pressure"],
  "/dizziness/bppv/": ["col-bppv-recurrence", "col-dizzy-after-repositioning-bppv", "col-bppv-after-treatment-flying", "col-menopause-dizziness-bppv", "faq-bppv-selfheal", "faq-bppv-recur", "faq-bppv-vs-meniere", "faq-bppv-ear", "faq-morning-dizzy", "col-pregnancy-dizziness-bppv-or-blood-pressure"],
  "/dizziness/meniere/": ["faq-meniere-diet", "faq-meniere-hearing", "faq-meniere-cure", "faq-ear-noise-dizzy", "faq-bppv-vs-meniere", "faq-ear-vertigo"],
  "/dizziness/neuritis/": ["col-vestibular-neuritis-vertigo-after-cold", "faq-neuritis", "faq-neuritis-after"],
  "/dizziness/exam/": ["col-elderly-dizziness-unsteady-walking", "faq-dizzy-exam", "col-not-bppv-other-dizziness-causes", "col-vestibular-migraine-headache-menstrual-dizziness", "faq-vestibular-migraine", "faq-dizzy-mri", "faq-elderly-dizzy", "faq-imbalance", "col-sleep-deprivation-dizziness", "col-bilateral-vestibulopathy-oscillopsia"],
  "/dizziness/brainbody/": ["faq-brainbody", "col-sleep-deprivation-dizziness"],
  "/dizziness/treatment/": ["col-home-epley-maneuver-bppv", "faq-epley", "faq-vestibular-rehab", "col-bilateral-vestibulopathy-oscillopsia", "faq-brandt-daroff", "faq-neuritis-after"],
  /* 성장 */
  "/growth/": ["col-growth-timing", "faq-growth-when", "faq-growth-checkup", "faq-boy-girl-growth"],
  "/growth/height/": ["faq-growth-when", "faq-parent-height", "faq-constitutional-delay", "faq-predict-height", "faq-sga", "faq-boy-girl-growth", "col-growth-timing"],
  "/growth/puberty/": ["faq-puberty-signs", "faq-puberty-cause", "faq-puberty-treat", "faq-fast-growth", "faq-puberty-age", "faq-puberty-order", "faq-puberty-untreated"],
  "/growth/exam/": ["faq-growth-plate", "faq-bone-age", "faq-predict-height"],
  "/growth/care/": ["faq-grow-lifestyle", "faq-gh-injection", "faq-gh-supplement", "faq-exercise-height", "faq-gh-side", "faq-gh-duration", "faq-gh-cost", "faq-growth-food", "faq-milk-height", "faq-vit-growth", "faq-growth-checkup"],
  "/growth/obesity/": ["faq-child-obesity", "faq-obesity-growth", "faq-phone-growth", "faq-growth-food"],
  "/growth/sleep/": ["col-child-snoring-growth", "faq-sleep-height", "faq-phone-growth", "col-child-snoring-attention-morning-fatigue"],
  /* 귀·코·목 */
  "/ent/": ["col-nose-season", "faq-ear-fullness", "faq-cold-vs-tonsil", "col-cough-3-weeks-after-flu"],
  "/ent/ear/": ["faq-ear-fullness", "faq-ear-pain", "faq-airplane-ear", "faq-ear-itch", "faq-ear-prevent-flight", "faq-ear-foreign", "faq-ear-discharge", "faq-eardrum-perforation"],
  "/ent/ear/otitis/": ["col-child-otitis-winter", "col-child-otitis-media-effusion-after-cold", "faq-otitis", "faq-ear-tube", "faq-child-otitis", "faq-ome", "faq-ear-anatomy", "faq-child-ear-pull", "faq-eardrum-perforation", "faq-ear-discharge"],
  "/ent/ear/externa/": ["faq-swimmer-ear", "faq-earwax", "faq-ear-water", "faq-ear-itch", "faq-ear-pain"],
  "/ent/ear/hearing/": ["col-sudden-hearing-loss", "col-teen-earphone-hearing-loss-volume", "col-parents-loud-tv-age-hearing-loss", "faq-hearing-test", "faq-sudden-deaf", "faq-hearing-type", "faq-noise-hearing", "faq-earphone-time", "faq-newborn-hearing", "faq-presbycusis"],
  "/ent/ear/tinnitus/": ["col-tinnitus-worse-at-night-lying-down", "faq-tinnitus", "faq-tinnitus-cause", "faq-ear-ringing-headache"],
  "/ent/ear/aid/": ["faq-hearing-aid", "col-parents-loud-tv-age-hearing-loss", "faq-presbycusis", "faq-hearing-type"],
  "/ent/nose/": ["faq-rhinitis-sinusitis", "faq-nosebleed", "col-smell-loss-after-flu", "faq-nosebleed-prevent", "faq-smell-loss", "faq-postnasal", "faq-child-one-nostril", "faq-decongestant"],
  "/ent/nose/allergic/": ["col-child-allergy-test-age-skin-blood", "faq-allergic-rhinitis", "faq-season-rhinitis", "faq-dust-mite", "faq-allergy-test", "faq-morning-sneeze", "faq-pregnancy-rhinitis", "faq-rhinitis-asthma", "faq-rhinitis-genetic", "faq-rhinitis-cure", "col-child-asthma-rhinitis-medicine-nightmares", "col-nose-season"],
  "/ent/nose/chronic/": ["faq-decongestant", "faq-rhinitis-surgery", "faq-nose-laser", "col-winter-nasal-congestion-snoring"],
  "/ent/nose/sinusitis/": ["col-sinusitis-surgery-recurrence", "faq-sinusitis-antibiotic", "faq-nose-smell-bad", "faq-sinus-headache", "faq-rhinitis-sinusitis", "faq-nasal-polyp", "faq-nasal-irrigation", "col-nose-season"],
  "/ent/nose/immunotherapy/": ["faq-immunotherapy", "faq-dust-mite", "faq-rhinitis-cure"],
  "/ent/nose/septum/": ["faq-septum", "faq-septum-surgery", "faq-nose-function-cosmetic", "faq-nose-snore"],
  "/ent/surgery/": ["faq-sinusitis-surgery", "faq-rhinitis-surgery", "faq-nose-laser", "faq-nose-function-cosmetic", "col-sinusitis-surgery-recurrence"],
  "/ent/throat/": ["faq-cold-vs-tonsil", "faq-globus-cancer", "faq-laryngoscopy", "col-cough-3-weeks-after-flu", "faq-chronic-cough", "faq-fish-bone", "faq-mouth-sore", "faq-smoke-throat", "faq-bad-breath-throat", "faq-dry-throat"],
  "/ent/throat/tonsil/": ["faq-tonsillitis", "faq-tonsil-surgery", "faq-tonsil-stone", "faq-tonsil-antibiotic", "faq-child-tonsil", "faq-peritonsillar", "faq-sore-swallow", "faq-cold-vs-tonsil"],
  "/ent/throat/adenoid/": ["faq-adenoid", "faq-child-mouth-breath", "faq-child-tonsil"],
  "/ent/throat/thyroid/": ["faq-neck-lump", "faq-salivary"],
  "/ent/throat/minor-surgery/": [] /* 맞는 글이 아직 없음 */,
  "/ent/throat/swallow/": ["faq-dysphagia", "faq-sore-swallow"],
  "/ent/throat/lpr/": ["faq-lpr", "faq-globus", "faq-night-cough", "faq-dry-throat", "faq-globus-cancer"],
  "/ent/throat/voice/": ["col-hoarse-voice-after-karaoke", "faq-vocal-nodule", "faq-hoarse-2weeks", "faq-voice-job", "faq-hoarse", "faq-voice-change-teen", "faq-laryngoscopy"],
  "/ent/general/": ["col-child-croup-barking-cough", "col-child-neck-lump-after-cold", "col-child-nasal-congestion-saline-irrigation", "col-child-asthma-rhinitis-medicine-nightmares", "faq-child-rhinitis"],
};

/** 진료 페이지에 보여 줄 글 */
export function postsFor<T extends { slug: string }>(url: string, posts: T[], max = 4): T[] {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  return (RELATED[url] ?? []).map((s) => bySlug.get(s)).filter((p): p is T => !!p).slice(0, max);
}

/** 이 글을 다루는 진료 페이지 주소(글에 지정된 link가 구체적인 페이지면 맨 앞에 둔다) */
export function pagesFor(slug: string, link?: string | null): string[] {
  const pages = Object.keys(RELATED).filter((u) => RELATED[u].includes(slug));
  const own = link && !pages.includes(link) ? [link, ...pages] : link ? [link, ...pages.filter((u) => u !== link)] : pages;
  return own.sort((a, b) => Number(isHub(a)) - Number(isHub(b)));
}
const isHub = (u: string) => u.split("/").filter(Boolean).length < 2;

/** 같은 진료 페이지에 묶인 다른 글. 늘 같은 글만 나오지 않도록 이 글 다음 차례부터 고른다 */
export function siblingsFor<T extends { slug: string }>(slug: string, pages: string[], posts: T[], max = 3): T[] {
  const bySlug = new Map(posts.map((p) => [p.slug, p])); const out: T[] = [];
  for (const u of pages) {
    const list = RELATED[u] ?? []; const at = list.indexOf(slug);
    for (let i = 1; i <= list.length && out.length < max; i++) {
      const s = list[(at + i) % list.length]; const p = bySlug.get(s);
      if (p && s !== slug && !out.includes(p)) out.push(p);
    }
  }
  return out;
}
