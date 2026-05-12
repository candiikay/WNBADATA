/**
 * Beyond the Waterline — timeline UI from data/timeline.json (no canvas).
 */

if (typeof window !== "undefined") {
  window.__WNBA_GROW__ = "beyond-the-waterline";
}

const YEAR_MIN = 1972;
const YEAR_MAX = 2026;

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

/** Only http(s) links — avoids `javascript:` etc. and fixes odd relative RSS URLs. */
function safeHttpUrl(raw) {
  if (!raw || typeof raw !== "string") return "";
  const t = raw.trim();
  if (!t) return "";
  try {
    const base =
      typeof window !== "undefined" && window.location?.href
        ? window.location.href
        : "https://invalid.invalid/";
    const u = new URL(t, base);
    if (u.protocol === "http:" || u.protocol === "https:") return u.href;
  } catch {
    /* ignore */
  }
  return "";
}

let timelineByYear = new Map();
/** Curated rail checkpoints: Title IX, NCAA, Olympics, WNBA, media, NIL, etc. */
let visibilityMilestones = [];
/** Dense track dots — policy, media, NIL, capital, on-court, crossover milestones (see data). */
let railCheckpoints = [];

function isValidNum(v) {
  return v != null && Number.isFinite(v);
}

function findValidNeighbor(startYear, key, direction) {
  const step = direction === "before" ? -1 : 1;
  let y = startYear;
  while (y >= YEAR_MIN && y <= YEAR_MAX) {
    const v = timelineByYear.get(y)?.[key];
    if (isValidNum(v)) return { year: y, value: v };
    y += step;
  }
  return null;
}

/**
 * Anomaly years where data is null on purpose (league existed, but value
 * is intentionally missing). Surfaced in the UI rather than silently blanked.
 */
const METRIC_ANOMALIES = {
  wnbaAttendancePerGame: {
    2020: {
      value: "0",
      sub: "No fans — COVID-19 bubble (IMG Academy, Bradenton FL)",
    },
  },
};

function metricAnomaly(year, key) {
  const yr = Math.round(year);
  const v = timelineByYear.get(yr)?.[key];
  if (isValidNum(v)) return null;
  const explicit = METRIC_ANOMALIES[key]?.[yr];
  if (explicit) return explicit;
  if (
    yr < 1997 &&
    (key === "wnbaAttendancePerGame" ||
      key === "wnbaViewersPerGame" ||
      key === "wnbaSalaryMaxUsd")
  ) {
    return { value: "—", sub: "Pre-WNBA (league founded 1997)" };
  }
  return null;
}

/** Special-case the year-2020 bubble in the splash so it's literally explained. */
function bubbleSplashOverride(yr) {
  if (yr !== 2020) return null;
  return {
    headline: "Bubble season — no fans (COVID-19)",
    body:
      "The WNBA played its entire 2020 season inside a COVID-19 isolation bubble at IMG Academy in Bradenton, FL. No fans were allowed in the arena — attendance was zero. ESPN aired a full slate of prime-time games for the first time, and viewership actually rose despite the empty stands.",
  };
}

function interpolateMetric(year, key) {
  const y = clamp(year, YEAR_MIN, YEAR_MAX);
  const ylo = Math.floor(y + 1e-9);
  const yhi = Math.ceil(y - 1e-9);
  if (ylo === yhi) {
    const v = timelineByYear.get(ylo)?.[key];
    if (isValidNum(v)) return v;
    const before = findValidNeighbor(ylo - 1, key, "before");
    const after = findValidNeighbor(ylo + 1, key, "after");
    if (!before || !after) return null;
    const t = (y - before.year) / (after.year - before.year);
    return before.value + (after.value - before.value) * t;
  }
  const v0 = timelineByYear.get(ylo)?.[key];
  const v1 = timelineByYear.get(yhi)?.[key];
  const has0 = isValidNum(v0);
  const has1 = isValidNum(v1);
  if (has0 && has1) {
    const t = y - ylo;
    return v0 + (v1 - v0) * t;
  }
  const before = has0 ? { year: ylo, value: v0 } : findValidNeighbor(ylo - 1, key, "before");
  const after = has1 ? { year: yhi, value: v1 } : findValidNeighbor(yhi + 1, key, "after");
  if (!before || !after) return null;
  const t = (y - before.year) / (after.year - before.year);
  return before.value + (after.value - before.value) * t;
}

async function loadTimeline() {
  const res = await fetch(new URL("data/timeline.json", import.meta.url));
  if (!res.ok) throw new Error(`timeline ${res.status}`);
  const data = await res.json();
  const tl = data.timeline;
  timelineByYear = new Map(tl.map((r) => [r.year, r]));
  visibilityMilestones = Array.isArray(data.visibilityMilestones)
    ? data.visibilityMilestones
    : [];
  railCheckpoints = Array.isArray(data.railCheckpoints)
    ? data.railCheckpoints
    : visibilityMilestones.map((m) => ({
        year: m.year,
        major: true,
        label: m.label ?? "Milestone",
      }));
}

function rowAtRounded(year) {
  const y = Math.round(clamp(year, YEAR_MIN, YEAR_MAX));
  return timelineByYear.get(y) ?? null;
}

function displayState(year) {
  const y = clamp(year, YEAR_MIN, YEAR_MAX);
  const row = rowAtRounded(y);

  const vViewers = interpolateMetric(y, "wnbaViewersPerGame");
  const vAtt = interpolateMetric(y, "wnbaAttendancePerGame");
  const vSal = interpolateMetric(y, "wnbaSalaryMaxUsd");
  const vGirls = interpolateMetric(y, "girlsHsBasketballThousands");

  return {
    year: y,
    row,
    viewers: vViewers,
    attendance: vAtt,
    salary: vSal,
    girlsK: vGirls,
    projected: row?.projected ?? false,
  };
}

function formatViewers(v) {
  if (v == null || !Number.isFinite(v)) return "—";
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  return `${Math.round(v / 1000)}K`;
}

function formatAttendance(v) {
  if (v == null || !Number.isFinite(v)) return "—";
  return `${(v / 1000).toFixed(1)}K`;
}

function formatSalary(v) {
  if (v == null || !Number.isFinite(v)) return "—";
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  if (v >= 1000) return `$${Math.round(v / 1000)}K`;
  return `$${Math.round(v)}`;
}

function formatGirlsK(v) {
  if (v == null || !Number.isFinite(v)) return "—";
  return `${Math.round(v)}K`;
}

function truncateText(str, max) {
  if (!str || typeof str !== "string") return "";
  const t = str.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

/** Full notes for thread cards: trim, keep paragraph breaks, collapse stray spaces. */
function normalizeLaneBody(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .trim()
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n");
}

/** First sentence or clause, capped (avoids dumping full CSV notes). */
function firstSentence(str, max = 120) {
  if (!str || typeof str !== "string") return "";
  const t = str.replace(/\s+/g, " ").trim();
  const m = t.match(/^[^.!?]+[.!?]?/);
  const chunk = m ? m[0].trim() : t;
  return truncateText(chunk, max);
}

/**
 * Per-lane report content for the selected year.
 *
 * Each lane returns { headline, body }: the headline lands in the small
 * system-node tag and the body is the full authored note (not truncated).
 * There are no generic fallback strings — every year has hand-authored notes
 * covering all narrative dimensions where data exists.
 */
const EMPTY_LANE = { headline: "", body: "" };

function laneCopyForYear(yr, row) {
  if (!row) {
    const loading = { headline: "", body: "Loading…" };
    return {
      policy: loading,
      media: loading,
      league: loading,
      investments: loading,
      onCourt: loading,
    };
  }

  // POLICY — Title IX, NCAA, NIL, federal action, court rulings.
  const policy = {
    headline: row.titleIxPolicyEvent?.trim() || "",
    body: normalizeLaneBody(row.titleIxNote?.trim() || ""),
  };

  // MEDIA — coverage %, broadcast deals, research findings.
  const media = {
    headline: row.mediaResearchEvent?.trim() || "",
    body: normalizeLaneBody(row.mediaNote?.trim() || ""),
  };

  // LEAGUE — WNBA (post-1997) or AIAW/NCAA/Olympics (pre-1997).
  const league = {
    headline: "",
    body: normalizeLaneBody(row.broadcastNote?.trim() || ""),
  };

  // INVESTMENTS — curated CSV investment entry (preferred), else NIL or
  // salary narrative. NIL overlay applies from 2014 onward.
  let investments;
  if (row.investmentEvent) {
    investments = {
      headline: row.investmentEvent.trim(),
      body: normalizeLaneBody(
        row.investmentNote?.trim() ||
          row.nilNote?.trim() ||
          row.salaryNote?.trim() ||
          ""
      ),
    };
  } else {
    const nilEv = row.nilPolicyEvent?.trim();
    const nilBody = row.nilNote?.trim();
    const salaryBody = row.salaryNote?.trim() || "";
    if (nilEv || nilBody) {
      investments = {
        headline: nilEv || "",
        body: normalizeLaneBody(nilBody || salaryBody),
      };
    } else {
      investments = {
        headline: "",
        body: normalizeLaneBody(salaryBody),
      };
    }
  }

  // ON-COURT — performance milestones (multiple rows per year allowed).
  // Pre-1997 years fall back to the league prose so the lane is never blank.
  const pm = Array.isArray(row.performanceMilestones)
    ? row.performanceMilestones
    : [];
  let onCourt;
  if (pm.length) {
    const first = pm[0];
    const composite = pm
      .map((p) => {
        const d = p.detail?.trim();
        return d ? `${p.headline}: ${d}` : (p.headline || "").trim();
      })
      .filter(Boolean)
      .join("\n\n");
    onCourt = {
      headline: first?.headline?.trim() || "",
      body: normalizeLaneBody(composite),
    };
  } else if (yr < 1997) {
    onCourt = {
      headline: "",
      body: normalizeLaneBody(row.broadcastNote?.trim() || ""),
    };
  } else {
    onCourt = EMPTY_LANE;
  }

  return { policy, media, league, investments, onCourt };
}

/**
 * Hero copy for the selected year — a single headline plus a composite
 * paragraph drawn from the four narrative lanes. Always year-specific:
 * never falls back to a generic "WNBA era · YYYY" string when real
 * reporting exists.
 */
function splashCopyForYear(yr, row) {
  if (!row) {
    return { headline: String(yr), body: "Loading…" };
  }

  const override = bubbleSplashOverride(yr);
  if (override) return override;

  const lanes = laneCopyForYear(yr, row);

  // Prefer a concrete event headline, in order of editorial priority.
  const candidateHeadlines = [
    lanes.policy.headline,
    lanes.media.headline,
    lanes.investments.headline,
    lanes.onCourt.headline,
  ];
  let headline = candidateHeadlines.find((h) => h && h.length) || "";

  if (!headline) {
    // No editorial headline — pull a sharp first clause from the prose.
    const firstProse =
      lanes.policy.body ||
      lanes.league.body ||
      lanes.media.body ||
      lanes.investments.body;
    headline = firstSentence(firstProse, 80) || String(yr);
  }
  headline = truncateText(headline, 84);

  // Compose the splash body from the lane bodies — keeps the air panel a
  // self-contained year recap independent of the five lane cards below.
  const bodyParts = [
    lanes.policy.body,
    lanes.media.body,
    lanes.league.body,
    lanes.investments.body,
  ].filter(Boolean);
  if (lanes.onCourt.body) bodyParts.push(lanes.onCourt.body);
  const body = truncateText(bodyParts.join(" · "), 420);

  return { headline, body };
}

const yearSlider = document.getElementById("yearSlider");
const timelineFill = document.getElementById("timelineFill");
const timelineThumb = document.getElementById("timelineThumb");
const elTimelineTrack = document.getElementById("timelineTrack");
const elTimelineWaterline = document.getElementById("timelineWaterline");
const elTimelineMilestones = document.getElementById("timelineMilestones");
const elTimelineMilestoneChips = document.getElementById("timelineMilestoneChips");

const elViewers = document.getElementById("metricViewers");
const elAttend = document.getElementById("metricAttendance");
const elSalary = document.getElementById("metricSalary");
const elGirls = document.getElementById("metricGirls");
const elSplashHead = document.getElementById("splashHeadline");
const elSplashBody = document.getElementById("splashBody");
const elTimelineReadout = document.getElementById("timelineYearReadout");
const elYearPortalGhost = document.getElementById("yearPortalGhost");
const elYearPortalFace = document.getElementById("yearPortalFace");
const elTimelineScrollHost = document.getElementById("timelineScrollHost");
const elScrollyScrollInner = document.getElementById("scrollyScrollInner");
const elScrollySticky = document.getElementById("scrollySticky");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Max scroll inside #timelineScrollHost — maps to [YEAR_MIN, YEAR_MAX]. */
function timelineMaxScroll() {
  const host = elTimelineScrollHost;
  if (!host) return 0;
  return Math.max(0, host.scrollHeight - host.clientHeight);
}

/** True while dragging the year slider — scroll position must not overwrite the year. */
let sliderDragging = false;
let scrollRaf = 0;
/** When true, the next scroll event came from idle autoplay drift, not the user. */
let suppressScrollIntent = false;

const elCrossoverCard = document.getElementById("crossoverCard");
const elCrossoverPill = document.getElementById("crossoverPill");
const elCrossoverCardYear = document.getElementById("crossoverCardYear");
const elCrossoverHeadline = document.getElementById("crossoverHeadline");
const elCrossoverBlurb = document.getElementById("crossoverBlurb");
const elCrossoverPerson = document.getElementById("crossoverPerson");
const elCrossoverReadMore = document.getElementById("crossoverReadMore");
const elReadMoreDialog = document.getElementById("readMoreDialog");
const elReadMoreClose = document.getElementById("readMoreDialogClose");
const elReadMorePill = document.getElementById("readMoreDialogPill");
const elReadMoreTitle = document.getElementById("readMoreDialogTitle");
const elReadMoreMeta = document.getElementById("readMoreDialogMeta");
const elReadMoreBody = document.getElementById("readMoreDialogBody");
const elReadMoreThumb = document.getElementById("readMoreDialogThumb");
const elReadMoreHint = document.getElementById("readMoreDialogHint");
const elReadMoreExternal = document.getElementById("readMoreDialogExternal");
const elCrossoverYearTag = document.getElementById("crossoverYearTag");
const elCrossoverCount = document.getElementById("crossoverCount");
const elCrossoverLiveTag = document.getElementById("crossoverLiveTag");
const elCrossoverDots = document.getElementById("crossoverDots");
const elCrossoverViewport = document.getElementById("crossoverViewport");

const elOppositionCard = document.getElementById("oppositionCard");
const elOppositionCardYear = document.getElementById("oppositionCardYear");
const elOppositionHeadline = document.getElementById("oppositionHeadline");
const elOppositionNote = document.getElementById("oppositionNote");
const elOppositionSource = document.getElementById("oppositionSource");
const elOppositionTweet = document.getElementById("oppositionTweet");
const elOppositionTweetImg = document.getElementById("oppositionTweetImg");
const elOppositionTweetCap = document.getElementById("oppositionTweetCap");
const elOppositionYearTag = document.getElementById("oppositionYearTag");
const elOppositionCount = document.getElementById("oppositionCount");
const elOppositionDots = document.getElementById("oppositionDots");
const elOppositionViewport = document.getElementById("oppositionViewport");

let currentYear = 1972;
/** Idle drift through the scrolly track (~years/sec equivalent via pixels). */
let autoplayYearsPerSec = 0.1;
let autoplayPaused = true;
let inactivityTimer = null;
const INACTIVITY_MS = 3400;

let lastFrameTime = 0;

/* ─── Crossover wire (cycling fashion/brand/culture cards) ────────── */

const CROSSOVER_INTERVAL_MS = 3800;
const CROSSOVER_EXIT_MS = 320;

let crossoverItems = [];
let crossoverIdx = 0;
let crossoverTimer = null;
let crossoverHoverPaused = false;
let crossoverYearShown = null;

/** Snapshot for the in-page “Read more” dialog (Crossover wire). */
let crossoverReadPayload = null;

const liveNewsByYear = new Map(); // year -> array of news items
let liveNewsFetchStarted = false;
const LIVE_NEWS_YEARS = new Set([2025, 2026]);

function clearCrossoverTimer() {
  if (crossoverTimer) {
    clearTimeout(crossoverTimer);
    crossoverTimer = null;
  }
}

function openCrossoverReadMoreDialog() {
  if (!elReadMoreDialog || !crossoverReadPayload) return;
  const p = crossoverReadPayload;
  const cat = (p.category || "cultural-moment").toLowerCase();
  if (elReadMorePill) elReadMorePill.textContent = cat.replace(/-/g, " ").toUpperCase();
  if (elReadMoreTitle) elReadMoreTitle.textContent = p.headline || "Read more";
  const metaBits = [p.displayYear, p.person].filter(Boolean);
  if (elReadMoreMeta) elReadMoreMeta.textContent = metaBits.join(" · ") || "";

  const body = (p.bodyText || "").trim();
  if (elReadMoreBody) {
    elReadMoreBody.textContent = body || "No additional text for this moment.";
  }

  if (elReadMoreThumb) {
    if (p.thumbnail) {
      elReadMoreThumb.src = p.thumbnail;
      elReadMoreThumb.alt = p.headline ? `Illustration: ${p.headline}` : "";
      elReadMoreThumb.removeAttribute("hidden");
    } else {
      elReadMoreThumb.removeAttribute("src");
      elReadMoreThumb.alt = "";
      elReadMoreThumb.setAttribute("hidden", "");
    }
  }

  if (elReadMoreHint) {
    if (p.isWiki) {
      elReadMoreHint.textContent =
        "Summary from Wikipedia — you stay on Beyond the Waterline until you choose to open the full article.";
      elReadMoreHint.removeAttribute("hidden");
    } else if (p.sourceLabel) {
      elReadMoreHint.textContent = `Source: ${p.sourceLabel} — close this window to keep exploring the timeline.`;
      elReadMoreHint.removeAttribute("hidden");
    } else {
      elReadMoreHint.textContent = "";
      elReadMoreHint.setAttribute("hidden", "");
    }
  }

  if (elReadMoreExternal) {
    const safe = safeHttpUrl(p.pageUrl);
    if (safe) {
      elReadMoreExternal.href = safe;
      elReadMoreExternal.textContent = p.isWiki
        ? "Open Wikipedia in a new tab"
        : "Open full article in a new tab";
      elReadMoreExternal.removeAttribute("hidden");
    } else {
      elReadMoreExternal.removeAttribute("href");
      elReadMoreExternal.setAttribute("hidden", "");
    }
  }

  elReadMoreDialog.showModal();
  elReadMoreClose?.focus();
}

function closeCrossoverReadMoreDialog() {
  elReadMoreDialog?.close();
  if (elReadMoreExternal) elReadMoreExternal.removeAttribute("href");
}

function renderCrossoverCard(item, withTransition = true) {
  if (!elCrossoverCard) return;
  if (!item) {
    elCrossoverCard.dataset.state = "empty";
    elCrossoverCard.removeAttribute("data-cat");
    elCrossoverPill.textContent = "—";
    elCrossoverPill.removeAttribute("data-cat");
    elCrossoverCardYear.textContent = "—";
    elCrossoverHeadline.textContent =
      "No crossover moments recorded for this year — try another year with the scrubber or scroll the timeline panel.";
    elCrossoverBlurb.textContent = "";
    elCrossoverPerson.textContent = "";
    if (elCrossoverReadMore) elCrossoverReadMore.hidden = true;
    crossoverReadPayload = null;
    return;
  }

  const apply = () => {
    const cat = (item.category || "cultural-moment").toLowerCase();
    elCrossoverCard.dataset.cat = cat;
    elCrossoverPill.dataset.cat = cat;
    elCrossoverPill.textContent = cat.replace(/-/g, " ").toUpperCase();
    elCrossoverCardYear.textContent = item.displayYear || String(item.year ?? "");
    elCrossoverHeadline.textContent = item.headline || "";
    const blurb = item.wiki?.extract || item.note || "";
    elCrossoverBlurb.textContent = blurb;
    elCrossoverPerson.textContent = item.person || "";
    const url = safeHttpUrl(
      item.sourceUrl || item.wiki?.pageUrl || item.link || ""
    );
    const extract = item.wiki?.extract || "";
    const bodyForModal = extract || item.note || blurb;
    if (url || bodyForModal) {
      crossoverReadPayload = {
        headline: item.headline || "",
        category: item.category || "cultural-moment",
        displayYear: item.displayYear || String(item.year ?? ""),
        person: item.person || "",
        bodyText: bodyForModal,
        pageUrl: url,
        thumbnail: item.wiki?.thumbnail || "",
        isWiki: Boolean(item.wiki?.pageUrl) || /wikipedia\.org/i.test(url),
        sourceLabel: item.kind === "live" ? item.person || "News" : "",
      };
      if (elCrossoverReadMore) elCrossoverReadMore.hidden = false;
    } else {
      crossoverReadPayload = null;
      if (elCrossoverReadMore) elCrossoverReadMore.hidden = true;
    }
    elCrossoverCard.dataset.state = withTransition ? "entering" : "shown";
    if (withTransition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          elCrossoverCard.dataset.state = "shown";
        });
      });
    }
  };

  if (withTransition && elCrossoverCard.dataset.state === "shown") {
    elCrossoverCard.dataset.state = "exiting";
    setTimeout(apply, CROSSOVER_EXIT_MS);
  } else {
    apply();
  }
}

function renderCrossoverDots() {
  if (!elCrossoverDots) return;
  elCrossoverDots.replaceChildren();
  const n = crossoverItems.length;
  if (n <= 1) return;
  for (let i = 0; i < n; i++) {
    const dot = document.createElement("span");
    dot.className = "crossover-wire__dot";
    if (i === crossoverIdx) dot.dataset.active = "true";
    elCrossoverDots.appendChild(dot);
  }
}

function updateCrossoverDotsActive() {
  if (!elCrossoverDots) return;
  const dots = elCrossoverDots.children;
  for (let i = 0; i < dots.length; i++) {
    if (i === crossoverIdx) dots[i].dataset.active = "true";
    else dots[i].removeAttribute("data-active");
  }
}

function scheduleNextCrossover() {
  clearCrossoverTimer();
  if (crossoverHoverPaused) return;
  if (crossoverItems.length <= 1) return;
  crossoverTimer = setTimeout(() => {
    crossoverIdx = (crossoverIdx + 1) % crossoverItems.length;
    renderCrossoverCard(crossoverItems[crossoverIdx], true);
    updateCrossoverDotsActive();
    scheduleNextCrossover();
  }, CROSSOVER_INTERVAL_MS);
}

function collectCrossoverItemsForYear(yr) {
  const row = timelineByYear.get(yr);
  const items = [];

  if (row?.cultureItems?.length) {
    for (const it of row.cultureItems) {
      items.push({ ...it, displayYear: String(yr) });
    }
  }

  if (LIVE_NEWS_YEARS.has(yr) && liveNewsByYear.has(yr)) {
    for (const n of liveNewsByYear.get(yr)) {
      items.push({
        year: yr,
        displayYear: n.relativeLabel || String(yr),
        category: "news",
        headline: n.title,
        note: n.snippet || "",
        person: n.source || "",
        sourceUrl: safeHttpUrl(n.link || ""),
        kind: "live",
      });
    }
  }

  return items;
}

function updateCrossoverWire(yr) {
  if (!elCrossoverYearTag) return;
  elCrossoverYearTag.textContent = String(yr);
  const items = collectCrossoverItemsForYear(yr);

  const showLive = LIVE_NEWS_YEARS.has(yr) && items.some((i) => i.kind === "live");
  if (elCrossoverLiveTag) {
    if (showLive) elCrossoverLiveTag.removeAttribute("hidden");
    else elCrossoverLiveTag.setAttribute("hidden", "");
  }

  if (elCrossoverCount) {
    elCrossoverCount.textContent = items.length
      ? `${items.length} ${items.length === 1 ? "moment" : "moments"}`
      : "no entries yet";
  }

  if (crossoverYearShown === yr && items.length === crossoverItems.length) {
    // Same year, same count — leave cycling state intact.
    return;
  }
  crossoverYearShown = yr;
  crossoverItems = items;
  crossoverIdx = 0;
  clearCrossoverTimer();

  if (!items.length) {
    renderCrossoverCard(null, false);
    if (elCrossoverDots) elCrossoverDots.replaceChildren();
    return;
  }

  renderCrossoverCard(items[0], false);
  renderCrossoverDots();
  scheduleNextCrossover();
}

if (elCrossoverViewport) {
  elCrossoverViewport.addEventListener("mouseenter", () => {
    crossoverHoverPaused = true;
    clearCrossoverTimer();
  });
  elCrossoverViewport.addEventListener("mouseleave", () => {
    crossoverHoverPaused = false;
    scheduleNextCrossover();
  });
  elCrossoverViewport.addEventListener("focusin", () => {
    crossoverHoverPaused = true;
    clearCrossoverTimer();
  });
  elCrossoverViewport.addEventListener("focusout", () => {
    crossoverHoverPaused = false;
    scheduleNextCrossover();
  });
}

elCrossoverReadMore?.addEventListener("click", () => openCrossoverReadMoreDialog());
elReadMoreClose?.addEventListener("click", () => closeCrossoverReadMoreDialog());
elReadMoreDialog?.addEventListener("click", (e) => {
  if (e.target === elReadMoreDialog) closeCrossoverReadMoreDialog();
});

/* ─── Opposition wire (cycling documented-pushback cards) ─────────── */

const OPPOSITION_INTERVAL_MS = 5200;
const OPPOSITION_EXIT_MS = 320;

let oppositionItems = [];
let oppositionIdx = 0;
let oppositionTimer = null;
let oppositionHoverPaused = false;
let oppositionYearShown = null;
const oppositionImageCache = new Map(); // url -> true (loaded) | false (failed)

function clearOppositionTimer() {
  if (oppositionTimer) {
    clearTimeout(oppositionTimer);
    oppositionTimer = null;
  }
}

function probeOppositionImage(url) {
  if (!url) return Promise.resolve(false);
  if (oppositionImageCache.has(url)) {
    return Promise.resolve(oppositionImageCache.get(url));
  }
  return new Promise((resolve) => {
    const probe = new Image();
    probe.onload = () => {
      oppositionImageCache.set(url, true);
      resolve(true);
    };
    probe.onerror = () => {
      oppositionImageCache.set(url, false);
      resolve(false);
    };
    probe.src = url;
  });
}

function renderOppositionCard(item, withTransition = true) {
  if (!elOppositionCard) return;
  if (!item) {
    elOppositionCard.dataset.state = "empty";
    elOppositionCardYear.textContent = "—";
    elOppositionHeadline.textContent =
      "No documented opposition entries recorded for this year yet.";
    elOppositionNote.textContent = "";
    elOppositionSource.textContent = "";
    elOppositionTweet.hidden = true;
    elOppositionTweetImg.removeAttribute("src");
    elOppositionTweetImg.alt = "";
    elOppositionTweetCap.textContent = "";
    return;
  }

  const apply = () => {
    elOppositionCardYear.textContent = String(item.year ?? "");
    elOppositionHeadline.textContent = item.headline || "";
    elOppositionNote.textContent = item.note || "";
    elOppositionSource.textContent = item.source ? `Source — ${item.source}` : "";

    const url = item.tweetImage || "";
    if (url) {
      probeOppositionImage(url).then((ok) => {
        if (ok && elOppositionCard.dataset.currentUrl === url) {
          elOppositionTweetImg.src = url;
          elOppositionTweetImg.alt = `Screenshot illustrating: ${item.headline}`;
          elOppositionTweetCap.textContent = item.source
            ? `Screenshot — ${item.source}`
            : "Screenshot evidence";
          elOppositionTweet.hidden = false;
        } else if (!ok && elOppositionCard.dataset.currentUrl === url) {
          elOppositionTweet.hidden = true;
          elOppositionTweetImg.removeAttribute("src");
        }
      });
      elOppositionCard.dataset.currentUrl = url;
    } else {
      elOppositionCard.removeAttribute("data-current-url");
      elOppositionTweet.hidden = true;
      elOppositionTweetImg.removeAttribute("src");
      elOppositionTweetImg.alt = "";
      elOppositionTweetCap.textContent = "";
    }

    elOppositionCard.dataset.state = withTransition ? "entering" : "shown";
    if (withTransition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          elOppositionCard.dataset.state = "shown";
        });
      });
    }
  };

  if (withTransition && elOppositionCard.dataset.state === "shown") {
    elOppositionCard.dataset.state = "exiting";
    setTimeout(apply, OPPOSITION_EXIT_MS);
  } else {
    apply();
  }
}

function renderOppositionDots() {
  if (!elOppositionDots) return;
  elOppositionDots.replaceChildren();
  const n = oppositionItems.length;
  if (n <= 1) return;
  for (let i = 0; i < n; i++) {
    const dot = document.createElement("span");
    dot.className = "opposition-wire__dot";
    if (i === oppositionIdx) dot.dataset.active = "true";
    elOppositionDots.appendChild(dot);
  }
}

function updateOppositionDotsActive() {
  if (!elOppositionDots) return;
  const dots = elOppositionDots.children;
  for (let i = 0; i < dots.length; i++) {
    if (i === oppositionIdx) dots[i].dataset.active = "true";
    else dots[i].removeAttribute("data-active");
  }
}

function scheduleNextOpposition() {
  clearOppositionTimer();
  if (oppositionHoverPaused) return;
  if (oppositionItems.length <= 1) return;
  oppositionTimer = setTimeout(() => {
    oppositionIdx = (oppositionIdx + 1) % oppositionItems.length;
    renderOppositionCard(oppositionItems[oppositionIdx], true);
    updateOppositionDotsActive();
    scheduleNextOpposition();
  }, OPPOSITION_INTERVAL_MS);
}

function collectOppositionItemsForYear(yr) {
  const row = timelineByYear.get(yr);
  if (!row?.oppositionEntries?.length) return [];
  return row.oppositionEntries.map((e) => ({ ...e, year: yr }));
}

function updateOppositionWire(yr) {
  if (!elOppositionYearTag) return;
  elOppositionYearTag.textContent = String(yr);
  const items = collectOppositionItemsForYear(yr);

  if (elOppositionCount) {
    elOppositionCount.textContent = items.length
      ? `${items.length} ${items.length === 1 ? "entry" : "entries"}`
      : "no entries yet";
  }

  if (oppositionYearShown === yr && items.length === oppositionItems.length) {
    return;
  }
  oppositionYearShown = yr;
  oppositionItems = items;
  oppositionIdx = 0;
  clearOppositionTimer();

  if (!items.length) {
    renderOppositionCard(null, false);
    if (elOppositionDots) elOppositionDots.replaceChildren();
    return;
  }

  renderOppositionCard(items[0], false);
  renderOppositionDots();
  scheduleNextOpposition();
}

if (elOppositionViewport) {
  elOppositionViewport.addEventListener("mouseenter", () => {
    oppositionHoverPaused = true;
    clearOppositionTimer();
  });
  elOppositionViewport.addEventListener("mouseleave", () => {
    oppositionHoverPaused = false;
    scheduleNextOpposition();
  });
  elOppositionViewport.addEventListener("focusin", () => {
    oppositionHoverPaused = true;
    clearOppositionTimer();
  });
  elOppositionViewport.addEventListener("focusout", () => {
    oppositionHoverPaused = false;
    scheduleNextOpposition();
  });
}

/* ─── Live WNBA news for 2025–2026 (direct RSS where CORS allows, else proxy) ─ */

const RSS_FEEDS = [
  {
    source: "ESPN WNBA",
    url: "https://www.espn.com/espn/rss/wnba/news",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=WNBA+OR+%22Caitlin+Clark%22+OR+%22A%27ja+Wilson%22+OR+%22Angel+Reese%22+OR+%22Paige+Bueckers%22&hl=en-US&gl=US&ceid=US:en",
  },
];

/** Try same-origin-capable fetch, then CORS proxies (rss2json often 500s lately). */
async function fetchRssXmlText(feedUrl) {
  const attempts = [
    async () => {
      const res = await fetch(feedUrl, {
        mode: "cors",
        credentials: "omit",
        headers: {
          Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
        },
      });
      if (!res.ok) throw new Error(`direct ${res.status}`);
      return res.text();
    },
    async () => {
      const u = `https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`;
      const res = await fetch(u);
      if (!res.ok) throw new Error(`allorigins ${res.status}`);
      const t = await res.text();
      if (/500 Internal Server Error/i.test(t.slice(0, 600))) {
        throw new Error("allorigins 500");
      }
      return t;
    },
    async () => {
      const u = `https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`;
      const res = await fetch(u);
      if (!res.ok) throw new Error(`allorigins-json ${res.status}`);
      const data = await res.json();
      if (!data.contents) throw new Error("allorigins empty");
      return data.contents;
    },
  ];
  let last = new Error("rss fetch");
  for (const fn of attempts) {
    try {
      const text = await fn();
      const s = text?.trim() ?? "";
      if (s.startsWith("<") || s.startsWith("<?xml")) return text;
      throw new Error("not xml");
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

function xmlText(el) {
  return el?.textContent?.trim() ?? "";
}

function rssItemLink(el) {
  const linkEl = el.querySelector("link");
  if (!linkEl) return "";
  const inner = linkEl.textContent?.trim();
  if (inner) return inner;
  return linkEl.getAttribute("href")?.trim() ?? "";
}

function parseRssXml(xmlString) {
  const doc = new DOMParser().parseFromString(xmlString, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("xml parse error");
  }
  const out = [];
  const rssItems = doc.querySelectorAll("rss channel > item, channel > item");
  if (rssItems.length) {
    for (const el of rssItems) {
      out.push({
        title: xmlText(el.querySelector("title")),
        link: rssItemLink(el),
        description: xmlText(el.querySelector("description")),
        pubDate: xmlText(el.querySelector("pubDate")),
      });
    }
    return out;
  }
  for (const el of doc.querySelectorAll("*|entry")) {
    const linkEl =
      el.querySelector('*|link[rel="alternate"]') || el.querySelector("*|link");
    const href = linkEl?.getAttribute("href")?.trim() ?? "";
    const desc =
      xmlText(el.querySelector("*|summary")) ||
      xmlText(el.querySelector("*|content"));
    const pub =
      xmlText(el.querySelector("*|published")) ||
      xmlText(el.querySelector("*|updated"));
    out.push({
      title: xmlText(el.querySelector("*|title")),
      link: href,
      description: desc,
      pubDate: pub,
    });
  }
  return out;
}

function mapRawRssToFeedItems(raw, feed) {
  return raw.map((it) => {
    const pub = it.pubDate ? new Date(it.pubDate) : null;
    return {
      source: feed.source,
      title: stripHtml(it.title || "").slice(0, 150),
      snippet: stripHtml(it.description || "").slice(0, 220),
      link: it.link || "",
      pubDate: pub,
      relativeLabel: relativeDateLabel(pub),
    };
  });
}

async function fetchFeedViaRss2Json(feed) {
  const proxy = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
    feed.url
  )}`;
  const res = await fetch(proxy);
  if (!res.ok) throw new Error(`rss2json ${res.status}`);
  const data = await res.json();
  if (data.status !== "ok" || !Array.isArray(data.items)) {
    throw new Error(`rss2json bad payload: ${data.status || "no items"}`);
  }
  return mapRawRssToFeedItems(
    data.items.map((it) => ({
      title: it.title || "",
      link: it.link || "",
      description: it.description || "",
      pubDate: it.pubDate || "",
    })),
    feed
  );
}

function relativeDateLabel(d) {
  if (!d || Number.isNaN(d.getTime())) return null;
  const now = Date.now();
  const diffMs = now - d.getTime();
  const min = Math.round(diffMs / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min}m ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.round(hr / 24);
  if (day < 14) return `${day}d ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function stripHtml(s) {
  if (!s) return "";
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchFeed(feed) {
  try {
    const xml = await fetchRssXmlText(feed.url);
    const raw = parseRssXml(xml);
    if (!raw.length) throw new Error("no rss items");
    return mapRawRssToFeedItems(raw, feed);
  } catch {
    return fetchFeedViaRss2Json(feed);
  }
}

function bucketNewsByYear(items) {
  const out = new Map();
  for (const it of items) {
    const yr = it.pubDate?.getFullYear();
    if (!yr) continue;
    if (!LIVE_NEWS_YEARS.has(yr)) continue;
    if (!out.has(yr)) out.set(yr, []);
    out.get(yr).push(it);
  }
  // dedupe by title (case-insensitive)
  for (const [yr, arr] of out) {
    const seen = new Set();
    const deduped = [];
    for (const it of arr) {
      const k = it.title.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      deduped.push(it);
    }
    deduped.sort((a, b) => (b.pubDate?.getTime() || 0) - (a.pubDate?.getTime() || 0));
    out.set(yr, deduped.slice(0, 25));
  }
  return out;
}

async function loadLiveNews() {
  if (liveNewsFetchStarted) return;
  liveNewsFetchStarted = true;
  try {
    const results = await Promise.allSettled(RSS_FEEDS.map(fetchFeed));
    const all = [];
    for (const r of results) {
      if (r.status === "fulfilled") all.push(...r.value);
      else console.warn("Beyond the Waterline: live feed failed —", r.reason);
    }
    if (!all.length) return;
    const bucketed = bucketNewsByYear(all);
    for (const [yr, arr] of bucketed) liveNewsByYear.set(yr, arr);
    // Re-render if user is currently on a live-news year.
    const yrNow = Math.round(clamp(currentYear, YEAR_MIN, YEAR_MAX));
    if (LIVE_NEWS_YEARS.has(yrNow)) {
      crossoverYearShown = null; // force refresh
      updateCrossoverWire(yrNow);
    }
  } catch (e) {
    console.warn("Beyond the Waterline: loadLiveNews failed", e);
  }
}

const SPARK_SAMPLES = YEAR_MAX - YEAR_MIN + 1;
const sparkSpecs = [];

function rawValueAtYear(year, key) {
  const yr = Math.round(clamp(year, YEAR_MIN, YEAR_MAX));
  const v = timelineByYear.get(yr)?.[key];
  return isValidNum(v) ? v : null;
}

function buildSparkPath(getter, rawGetter) {
  const samples = [];
  for (let i = 0; i < SPARK_SAMPLES; i++) {
    const yr = YEAR_MIN + i;
    const raw = rawGetter ? rawGetter(yr) : getter(yr);
    samples.push({ x: (i / (SPARK_SAMPLES - 1)) * 120, v: raw });
  }
  const numbers = samples.map((s) => s.v).filter(isValidNum);
  const minV = numbers.length ? Math.min(...numbers) : 0;
  const maxV = numbers.length ? Math.max(...numbers) : 1;
  const range = maxV - minV || 1;
  let d = "";
  let needMove = true;
  for (const s of samples) {
    if (!isValidNum(s.v)) {
      needMove = true;
      continue;
    }
    const nv = (s.v - minV) / range;
    const py = 30 - clamp(nv, 0, 1) * 24;
    d += `${needMove ? "M" : "L"}${s.x.toFixed(1)},${py.toFixed(1)} `;
    needMove = false;
  }
  return { d: d.trim(), minV, maxV, range, getter, rawGetter: rawGetter || getter };
}

function sparkYAtYear(spec, yr) {
  const v = spec.getter(yr);
  if (!isValidNum(v)) {
    return null;
  }
  const nv = (v - spec.minV) / spec.range;
  return 30 - clamp(nv, 0, 1) * 24;
}

function initSparklines() {
  const metrics = document.querySelectorAll(".metric");
  const keys = [
    "wnbaViewersPerGame",
    "wnbaAttendancePerGame",
    "wnbaSalaryMaxUsd",
    "girlsHsBasketballThousands",
  ];
  sparkSpecs.length = 0;
  metrics.forEach((card, idx) => {
    const key = keys[idx];
    const spec = buildSparkPath(
      (yr) => interpolateMetric(yr, key),
      (yr) => rawValueAtYear(yr, key)
    );
    spec.key = key;
    sparkSpecs.push(spec);
    const path = card.querySelector(".metric__path");
    if (path) path.setAttribute("d", spec.d);
  });
}

function yearToSliderFraction(y) {
  return (y - YEAR_MIN) / (YEAR_MAX - YEAR_MIN);
}

function measureScrolly() {
  const host = elTimelineScrollHost;
  const inner = elScrollyScrollInner;
  const sticky = elScrollySticky;
  if (!host || !inner || !sticky) return;
  const travelPx = Math.max(2000, (YEAR_MAX - YEAR_MIN) * 56);
  const stickyH = Math.max(sticky.scrollHeight, host.clientHeight);
  inner.style.minHeight = `${Math.ceil(stickyH + travelPx)}px`;
  if (elTimelineTrack) {
    const h = elTimelineTrack.clientHeight;
    if (h > 0) elTimelineTrack.style.setProperty("--track-h", `${h}px`);
  }
}

function yearToTrackPercent(y) {
  return yearToSliderFraction(clamp(y, YEAR_MIN, YEAR_MAX)) * 100;
}

/** Stepped “waterline” + depth ticks in the rail SVG (viewBox 0–100). */
function buildWaterlineSvg() {
  if (!elTimelineWaterline) return;
  const ms = [...visibilityMilestones]
    .filter((m) => m.year >= YEAR_MIN && m.year <= YEAR_MAX)
    .sort((a, b) => a.year - b.year);
  const pad = 4;
  if (!ms.length) {
    elTimelineWaterline.innerHTML = "";
    return;
  }
  const ys = ms.map(
    (m) => pad + yearToSliderFraction(m.year) * (100 - 2 * pad)
  );
  let pathD = `M 82 ${pad}`;
  for (let i = 0; i < ys.length; i++) {
    pathD += ` V ${ys[i]} H ${i % 2 ? 78 : 86}`;
  }
  pathD += ` V ${100 - pad}`;
  const ticks = ys
    .map(
      (y) =>
        `<line x1="58" y1="${y}" x2="99" y2="${y}" stroke="var(--water-mid)" stroke-width="0.55" opacity="0.26" />`
    )
    .join("");
  elTimelineWaterline.innerHTML = `${ticks}<path d="${pathD}" fill="none" stroke="var(--water-mid)" stroke-width="1.05" opacity="0.4" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" />`;
}

function jumpToMilestoneYear(y) {
  const yy = clamp(y, YEAR_MIN, YEAR_MAX);
  currentYear = yy;
  autoplayPaused = true;
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
    inactivityTimer = null;
  }
  syncUI();
  scrollToYear(yy, { smooth: false });
  scheduleResumeAutoplay();
  elTimelineScrollHost?.focus({ preventScroll: true });
}

function renderTimelineCheckpoints() {
  buildWaterlineSvg();
  if (!elTimelineMilestones || !elTimelineMilestoneChips) return;
  elTimelineMilestones.innerHTML = "";
  elTimelineMilestoneChips.innerHTML = "";

  const visByYear = new Map(
    visibilityMilestones.map((mm) => [mm.year, mm])
  );

  for (const cp of railCheckpoints) {
    const y = cp.year;
    if (y < YEAR_MIN || y > YEAR_MAX) continue;
    const m = visByYear.get(y);
    const isMajor = Boolean(m) || cp.major === true;
    const label = m?.label ?? cp.label ?? "Beat";
    const blurb = m?.blurb ?? "";
    const tag = m?.tag ?? "";
    const pct = yearToTrackPercent(y);

    const dotBtn = document.createElement("button");
    dotBtn.type = "button";
    dotBtn.className = "timeline-checkpoint";
    if (!isMajor) dotBtn.classList.add("timeline-checkpoint--minor");
    dotBtn.style.top = `${pct}%`;
    dotBtn.dataset.year = String(y);
    dotBtn.setAttribute(
      "aria-label",
      `${y}: ${label}${blurb ? `. ${blurb}` : ""}`.trim()
    );
    dotBtn.title = isMajor
      ? `${y} — ${label}${tag ? ` · ${tag}` : ""}`
      : `${y} — ${label}`.trim();
    const hit = document.createElement("span");
    hit.className = "timeline-checkpoint__hit";
    hit.setAttribute("aria-hidden", "true");
    const d = document.createElement("span");
    d.className = "timeline-checkpoint__dot";
    d.setAttribute("aria-hidden", "true");
    hit.appendChild(d);
    dotBtn.appendChild(hit);
    dotBtn.addEventListener("click", () => jumpToMilestoneYear(y));
    elTimelineMilestones.appendChild(dotBtn);
  }

  for (const m of visibilityMilestones) {
    if (m.year < YEAR_MIN || m.year > YEAR_MAX) continue;
    const label = m.label ?? "Milestone";
    const blurb = m.blurb ?? "";
    const tag = m.tag ?? "";

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "timeline-milestone-chip";
    chip.dataset.year = String(m.year);
    chip.textContent = label;
    chip.title = `${m.year} · ${tag}\n${blurb}`.trim();
    chip.setAttribute("aria-label", `Go to ${m.year}: ${label}`);
    chip.addEventListener("click", () => jumpToMilestoneYear(m.year));
    elTimelineMilestoneChips.appendChild(chip);
  }
  syncTimelineMilestoneState();
}

function syncTimelineMilestoneState() {
  const yr = Math.round(currentYear);
  document.querySelectorAll(".timeline-checkpoint").forEach((el) => {
    el.classList.toggle(
      "timeline-checkpoint--active",
      Number(el.dataset.year) === yr
    );
  });
  document.querySelectorAll(".timeline-milestone-chip").forEach((el) => {
    el.classList.toggle(
      "timeline-milestone-chip--active",
      Number(el.dataset.year) === yr
    );
  });
}

/** Map timeline panel scroll to a fractional year. */
function yearFromScrollPosition() {
  const host = elTimelineScrollHost;
  if (!host) return YEAR_MIN;
  const maxS = timelineMaxScroll();
  if (maxS <= 0) return YEAR_MIN;
  const t = host.scrollTop / maxS;
  if (t <= 0) return YEAR_MIN;
  if (t >= 1) return YEAR_MAX;
  return YEAR_MIN + t * (YEAR_MAX - YEAR_MIN);
}

function eraKeyForYear(y) {
  const yInt = Math.round(clamp(y, YEAR_MIN, YEAR_MAX));
  const decade = Math.floor(yInt / 10) * 10;
  const d = clamp(decade, 1970, 2020);
  return `${d}s`;
}

function updateEraTheme(y) {
  if (!document.body) return;
  document.body.dataset.era = eraKeyForYear(y);
}

/**
 * @param {number} y
 * @param {{ smooth?: boolean }} [opts] — set `smooth: false` for checkpoint jumps (avoids fighting scroll interpolation).
 */
function scrollToYear(y, opts = {}) {
  const host = elTimelineScrollHost;
  if (!host) return;
  measureScrolly();
  const maxS = timelineMaxScroll();
  const t = yearToSliderFraction(clamp(y, YEAR_MIN, YEAR_MAX));
  const top = Math.min(maxS, Math.max(0, t * maxS));
  const smooth =
    opts.smooth !== false && !prefersReducedMotion;
  host.scrollTo({
    top,
    behavior: smooth ? "smooth" : "auto",
  });
}

function applyYearFromScroll() {
  if (sliderDragging) return;
  const next = yearFromScrollPosition();
  if (Math.abs(next - currentYear) < 1e-5) return;
  currentYear = next;
  syncUI();
}

function onUserScrollIntent() {
  autoplayPaused = true;
  if (inactivityTimer) clearTimeout(inactivityTimer);
  inactivityTimer = window.setTimeout(() => {
    autoplayPaused = false;
    inactivityTimer = null;
  }, INACTIVITY_MS);
}

function updateSystemLanes(year) {
  const yr = Math.round(clamp(year, YEAR_MIN, YEAR_MAX));
  const row = timelineByYear.get(yr);
  const copy = laneCopyForYear(yr, row);

  const lanes = [
    { id: "systemNodePolicy", data: copy.policy },
    { id: "systemNodeMedia", data: copy.media },
    { id: "systemNodeLeague", data: copy.league },
    { id: "systemNodeInvestments", data: copy.investments },
    { id: "systemNodePerformance", data: copy.onCourt },
  ];

  for (const lane of lanes) {
    const root = document.getElementById(lane.id);
    if (!root) continue;
    const yEl = root.querySelector(".system-node__year");
    const tEl = root.querySelector(".system-node__text");
    // Surface the event headline in the small tag when one exists; otherwise
    // keep the year there so the lane card still has a label.
    if (yEl) {
      yEl.textContent = lane.data.headline
        ? `${yr} — ${lane.data.headline}`
        : String(yr);
    }
    if (tEl) tEl.textContent = lane.data.body || "—";
  }
}

function applyMetricCard(card, valueEl, key, formatted, defaultSub, year) {
  const anomaly = metricAnomaly(year, key);
  const subEl = card.querySelector(".metric__sub");
  if (anomaly) {
    valueEl.textContent = anomaly.value;
    valueEl.classList.add("metric__value--anomaly");
    if (subEl) subEl.textContent = anomaly.sub;
    card.classList.add("metric--anomaly");
  } else {
    valueEl.textContent = formatted;
    valueEl.classList.remove("metric__value--anomaly");
    if (subEl) subEl.textContent = defaultSub;
    card.classList.remove("metric--anomaly");
  }
}

function syncUI() {
  const frac = yearToSliderFraction(currentYear) * 100;
  if (timelineFill) {
    timelineFill.style.width = "";
    timelineFill.style.height = `${frac}%`;
  }
  if (timelineThumb) {
    timelineThumb.style.left = "";
    timelineThumb.style.top = `${frac}%`;
  }
  if (yearSlider) {
    yearSlider.value = String(currentYear);
    yearSlider.setAttribute("aria-valuetext", String(Math.round(currentYear)));
  }

  const st = displayState(currentYear);
  const yr = Math.round(currentYear);

  const cards = document.querySelectorAll(".metric");
  const [cardViewers, cardAttend, cardSalary, cardGirls] = cards;

  if (cardViewers)
    applyMetricCard(
      cardViewers,
      elViewers,
      "wnbaViewersPerGame",
      formatViewers(st.viewers),
      "TV viewers per WNBA game",
      yr
    );
  if (cardAttend)
    applyMetricCard(
      cardAttend,
      elAttend,
      "wnbaAttendancePerGame",
      formatAttendance(st.attendance),
      "Fans per WNBA game",
      yr
    );
  if (cardSalary)
    applyMetricCard(
      cardSalary,
      elSalary,
      "wnbaSalaryMaxUsd",
      formatSalary(st.salary),
      "WNBA max under CBA",
      yr
    );
  if (cardGirls)
    applyMetricCard(
      cardGirls,
      elGirls,
      "girlsHsBasketballThousands",
      formatGirlsK(st.girlsK),
      "U.S. high school girls (NFHS, thousands)",
      yr
    );

  cards.forEach((card) => {
    card.classList.toggle("metric--projected", st.projected);
  });

  const splash = splashCopyForYear(yr, st.row);
  if (elTimelineReadout) elTimelineReadout.textContent = String(yr);
  const portalStr = String(yr);
  if (elYearPortalFace) elYearPortalFace.textContent = portalStr;
  if (elYearPortalGhost) elYearPortalGhost.textContent = portalStr;
  updateEraTheme(currentYear);
  elSplashHead.textContent = splash.headline;
  elSplashBody.textContent = splash.body;

  updateSystemLanes(currentYear);
  updateCrossoverWire(yr);
  updateOppositionWire(yr);

  cards.forEach((card, idx) => {
    const spec = sparkSpecs[idx];
    if (!spec) return;
    const dot = card.querySelector(".metric__dot");
    if (!dot) return;
    const rawHere = spec.rawGetter ? spec.rawGetter(currentYear) : null;
    const py = sparkYAtYear(spec, currentYear);
    if (!isValidNum(rawHere) || py == null) {
      dot.style.opacity = "0";
      return;
    }
    dot.style.opacity = "1";
    const px = yearToSliderFraction(currentYear) * 120;
    dot.style.left = `${(px / 120) * 100}%`;
    dot.style.top = `${(py / 36) * 100}%`;
  });

  syncTimelineMilestoneState();
}

function scheduleResumeAutoplay() {
  if (inactivityTimer) clearTimeout(inactivityTimer);
  inactivityTimer = window.setTimeout(() => {
    autoplayPaused = false;
    inactivityTimer = null;
  }, INACTIVITY_MS);
}

yearSlider.addEventListener("pointerdown", () => {
  sliderDragging = true;
  autoplayPaused = true;
  if (inactivityTimer) clearTimeout(inactivityTimer);
  inactivityTimer = null;
});

yearSlider.addEventListener("input", () => {
  currentYear = Number(yearSlider.value);
  syncUI();
});

yearSlider.addEventListener("pointerup", () => {
  sliderDragging = false;
  scrollToYear(currentYear);
  scheduleResumeAutoplay();
});
yearSlider.addEventListener("pointercancel", () => {
  sliderDragging = false;
  scheduleResumeAutoplay();
});

function onTimelineHostScroll() {
  if (suppressScrollIntent) {
    suppressScrollIntent = false;
  } else {
    onUserScrollIntent();
  }
  if (sliderDragging) return;
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    applyYearFromScroll();
  });
}

elTimelineScrollHost?.addEventListener("scroll", onTimelineHostScroll, { passive: true });

window.addEventListener("resize", () => {
  const frac = yearToSliderFraction(currentYear);
  measureScrolly();
  const host = elTimelineScrollHost;
  if (host) {
    const m = timelineMaxScroll();
    host.scrollTop = Math.min(m, Math.max(0, frac * m));
  }
  syncUI();
});

function tick(now) {
  if (!lastFrameTime) lastFrameTime = now;
  const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  const host = elTimelineScrollHost;
  const maxS = timelineMaxScroll();
  if (
    host &&
    maxS > 1 &&
    !autoplayPaused &&
    !prefersReducedMotion &&
    !sliderDragging
  ) {
    const y = host.scrollTop;
    if (y >= 0 && y < maxS - 0.5) {
      const pxPerYear = maxS / (YEAR_MAX - YEAR_MIN);
      const dy = pxPerYear * autoplayYearsPerSec * dt;
      suppressScrollIntent = true;
      host.scrollTop = Math.min(maxS, y + dy);
    }
  }

  requestAnimationFrame(tick);
}

function initDeepTabs() {
  const root = document.getElementById("deepDive");
  if (!root) return;
  const tabList = [...root.querySelectorAll(".deep-dive__tab[data-deep-tab]")];
  const panels = [...root.querySelectorAll("[data-deep-panel]")];
  if (!tabList.length) return;

  function activate(key) {
    tabList.forEach((btn) => {
      const on = btn.dataset.deepTab === key;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.deepPanel !== key;
    });
    if (key === "lenses") resetLensesThreadTabs();
    requestAnimationFrame(() => {
      const frac = yearToSliderFraction(currentYear);
      measureScrolly();
      const host = elTimelineScrollHost;
      if (host) {
        const m = timelineMaxScroll();
        host.scrollTop = Math.min(m, Math.max(0, frac * m));
      }
    });
  }

  tabList.forEach((btn, idx) => {
    btn.addEventListener("click", () => activate(btn.dataset.deepTab));
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = tabList[(idx + dir + tabList.length) % tabList.length];
      activate(next.dataset.deepTab);
      next.focus();
    });
  });
}

/** Five threads (Policy … On-court): tab activation, assigned in initLensesThreadTabs. */
let activateLensesThreadTab = () => {};

function resetLensesThreadTabs() {
  activateLensesThreadTab("policy");
  document.getElementById("threadTabPolicy")?.focus({ preventScroll: true });
}

function initLensesThreadTabs() {
  const root = document.getElementById("lensesThreadTabs");
  if (!root) return;
  const tabs = [...root.querySelectorAll(".lenses-thread-tabs__tab[data-thread-tab]")];
  const panels = [...root.querySelectorAll("[data-thread-panel]")];
  if (!tabs.length || !panels.length) return;

  activateLensesThreadTab = (key) => {
    tabs.forEach((btn) => {
      const on = btn.dataset.threadTab === key;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.threadPanel !== key;
    });
  };

  tabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateLensesThreadTab(btn.dataset.threadTab));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Home") {
        e.preventDefault();
        activateLensesThreadTab(tabs[0].dataset.threadTab);
        tabs[0].focus();
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        const last = tabs[tabs.length - 1];
        activateLensesThreadTab(last.dataset.threadTab);
        last.focus();
        return;
      }
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(idx + dir + tabs.length) % tabs.length];
      activateLensesThreadTab(next.dataset.threadTab);
      next.focus();
    });
  });
}

const desktopAboutMq = window.matchMedia("(min-width: 769px)");
const aboutPopoverWrap = document.getElementById("aboutPopoverWrap");
const aboutTrigger = document.getElementById("aboutTrigger");
const aboutPopoverPanel = document.getElementById("aboutPopoverPanel");
const aboutSheet = document.getElementById("aboutSheet");
const aboutSheetClose = document.getElementById("aboutSheetClose");
const sourcesDialog = document.getElementById("sourcesDialog");
const sourcesTrigger = document.getElementById("sourcesTrigger");
const sourcesDialogClose = document.getElementById("sourcesDialogClose");

let aboutPinned = false;
let aboutHover = false;

function isDesktopAbout() {
  return desktopAboutMq.matches;
}

function syncAboutPopover() {
  if (!aboutPopoverPanel || !aboutTrigger) return;
  if (!isDesktopAbout()) {
    aboutPopoverPanel.hidden = true;
    aboutTrigger.setAttribute("aria-expanded", "false");
    return;
  }
  const focusedIn =
    aboutPopoverWrap &&
    (aboutPopoverWrap === document.activeElement ||
      aboutPopoverWrap.contains(document.activeElement));
  const open = aboutPinned || aboutHover || focusedIn;
  aboutPopoverPanel.hidden = !open;
  aboutTrigger.setAttribute("aria-expanded", String(open));
}

function initAboutAccordion() {
  const root = document.getElementById("aboutAccordion");
  if (!root) return;
  const buttons = [...root.querySelectorAll(".about-sheet__acc-btn")];
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const wasOpen = btn.getAttribute("aria-expanded") === "true";
      buttons.forEach((b) => {
        const bid = b.getAttribute("aria-controls");
        const p = bid ? document.getElementById(bid) : null;
        if (b === btn) {
          const open = !wasOpen;
          b.setAttribute("aria-expanded", String(open));
          if (p) p.hidden = !open;
        } else {
          b.setAttribute("aria-expanded", "false");
          if (p) p.hidden = true;
        }
      });
    });
  });
}

function openAboutFromHash() {
  if (location.hash !== "#about") return;
  document.getElementById("about")?.focus({ preventScroll: true });
  if (isDesktopAbout()) {
    aboutPinned = true;
    syncAboutPopover();
  } else {
    aboutSheet?.showModal();
  }
}

function initHeaderChrome() {
  if (aboutPopoverWrap) {
    aboutPopoverWrap.addEventListener("mouseenter", () => {
      if (!isDesktopAbout()) return;
      aboutHover = true;
      syncAboutPopover();
    });
    aboutPopoverWrap.addEventListener("mouseleave", () => {
      if (!isDesktopAbout()) return;
      aboutHover = false;
      syncAboutPopover();
    });
    aboutPopoverWrap.addEventListener("focusin", () => {
      syncAboutPopover();
    });
    aboutPopoverWrap.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (aboutPopoverWrap.contains(document.activeElement)) return;
        syncAboutPopover();
      }, 0);
    });
  }

  aboutTrigger?.addEventListener("click", () => {
    if (!isDesktopAbout()) {
      aboutSheet?.showModal();
      return;
    }
    aboutPinned = !aboutPinned;
    syncAboutPopover();
  });

  aboutSheetClose?.addEventListener("click", () => aboutSheet?.close());

  sourcesTrigger?.addEventListener("click", () => sourcesDialog?.showModal());
  sourcesDialogClose?.addEventListener("click", () => sourcesDialog?.close());

  desktopAboutMq.addEventListener("change", () => {
    aboutHover = false;
    if (!isDesktopAbout()) aboutPinned = false;
    syncAboutPopover();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (aboutSheet?.open) {
      aboutSheet.close();
      return;
    }
    if (sourcesDialog?.open) return;
    if (
      isDesktopAbout() &&
      aboutPopoverPanel &&
      !aboutPopoverPanel.hidden
    ) {
      aboutPinned = false;
      aboutHover = false;
      syncAboutPopover();
      aboutTrigger?.focus();
    }
  });

  initAboutAccordion();
  openAboutFromHash();
  window.addEventListener("hashchange", openAboutFromHash);
}

async function bootstrap() {
  try {
    await loadTimeline();
  } catch (e) {
    console.warn("Beyond the Waterline: could not load data/timeline.json", e);
  }
  initHeaderChrome();
  initDeepTabs();
  initLensesThreadTabs();
  renderTimelineCheckpoints();
  measureScrolly();
  initSparklines();
  applyYearFromScroll();
  requestAnimationFrame(() => {
    measureScrolly();
    applyYearFromScroll();
  });
  requestAnimationFrame(tick);

  // Fire-and-forget: pull live WNBA news for 2025–2026 in the background.
  loadLiveNews();
}

bootstrap();
