/**
 * Merge CSV exports from data/source/ into data/timeline.json.
 * Run: node scripts/build-data.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { applyStoriesToByYear } from "./build-stories.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "data", "source");
const OUT = path.join(ROOT, "data", "timeline.json");
const CACHE_DIR = path.join(ROOT, "data", "cache");
const WIKI_CACHE = path.join(CACHE_DIR, "wikipedia.json");

const YEAR_MIN = 1972;
const YEAR_MAX = 2026;

/** Curated beats for the timeline rail: policy, NCAA, Olympics, media, NIL, audience. */
const VISIBILITY_MILESTONES = [
  {
    year: 1972,
    tag: "Policy",
    label: "Title IX",
    blurb:
      "Education Amendments signed — schools that take federal funds must offer equitable athletic opportunity. Girls’ basketball becomes a compliance sport overnight.",
  },
  {
    year: 1982,
    tag: "NCAA",
    label: "NCAA championship",
    blurb:
      "First official NCAA women’s basketball tournament — the college game gets a national bracket, TV windows, and a single champion.",
  },
  {
    year: 1996,
    tag: "Olympics",
    label: "Olympic gold",
    blurb:
      "Atlanta Games — the U.S. wins gold in front of huge audiences. Momentum feeds the argument that a women’s pro league can draw.",
  },
  {
    year: 1997,
    tag: "WNBA",
    label: "WNBA launch",
    blurb:
      "Eight teams tip off — the first sustained North American women’s pro league with network TV and NBA backing.",
  },
  {
    year: 2011,
    tag: "Media",
    label: "ESPNW",
    blurb:
      "A daily vertical for women’s sports — editorial cadence shifts from occasional features to an actual beat.",
  },
  {
    year: 2020,
    tag: "Platform",
    label: "Wubble & voice",
    blurb:
      "Pandemic bubble season; players lead on voting rights and justice — national press covers the league as a civic stage, not only a box score.",
  },
  {
    year: 2021,
    tag: "Policy",
    label: "NIL",
    blurb:
      "NCAA allows name, image, and likeness pay — college stars (including WBB) can finally monetize the visibility the tournament creates.",
  },
  {
    year: 2025,
    tag: "Audience",
    label: "Primetime demand",
    blurb:
      "Drafts, NCAA tournament windows, and WNBA slates routinely set viewership highs — the girls’-game pipeline meets mainstream TV appetite.",
  },
];

function truncateStr(s, max) {
  if (!s || typeof s !== "string") return "";
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

/**
 * Dense rail dots: policy / media / NIL / capital / on-court / crossover milestones.
 * Major years match visibilityMilestones (chips + waterline stay curated there).
 */
function railLabelFromRow(row, year) {
  const candidates = [];
  const t1 = String(row.titleIxPolicyEvent ?? "").trim();
  if (t1) candidates.push(t1);
  const t2 = String(row.mediaResearchEvent ?? "").trim();
  if (t2) candidates.push(t2);
  const t3 = String(row.nilPolicyEvent ?? "").trim();
  if (t3) candidates.push(t3);
  const t4 = String(row.investmentEvent ?? "").trim();
  if (t4) candidates.push(t4);
  const cm = row.cultureItems?.find((c) => c.category === "milestone");
  if (cm?.headline) candidates.push(cm.headline);
  const pm = row.performanceMilestones?.[0];
  if (pm?.headline) candidates.push(pm.headline);
  const text = [...new Set(candidates)].join(" · ");
  return truncateStr(text, 130) || `Year ${year}`;
}

function buildRailCheckpoints(timeline, majorYears) {
  const major = new Set(majorYears);
  const years = new Set(major);
  for (const row of timeline) {
    const y = row.year;
    if ((row.performanceMilestones || []).length > 0) years.add(y);
    if (row.cultureItems?.some((c) => c.category === "milestone")) years.add(y);
    if (String(row.titleIxPolicyEvent ?? "").trim()) years.add(y);
    if (String(row.nilPolicyEvent ?? "").trim()) years.add(y);
    if (String(row.mediaResearchEvent ?? "").trim()) years.add(y);
    if (String(row.investmentEvent ?? "").trim()) years.add(y);
  }
  const byYear = new Map(timeline.map((r) => [r.year, r]));
  return [...years]
    .sort((a, b) => a - b)
    .map((year) => ({
      year,
      major: major.has(year),
      label: railLabelFromRow(byYear.get(year) || {}, year),
    }));
}

/**
 * Wikipedia fetch is OFF by default so `npm run build:data` works offline / in CI.
 * Pass --wiki or set BTW_ENRICH_WIKI=1 to refresh data/cache/wikipedia.json from the network.
 * Committed cache is always merged onto culture items when present.
 */
const ENRICH_WIKI =
  process.argv.includes("--wiki") || process.env.BTW_ENRICH_WIKI === "1";

/** Split one CSV line into fields (handles quotes). */
function splitCsvLine(line) {
  const out = [];
  let cur = "";
  let i = 0;
  let inQ = false;
  while (i < line.length) {
    const c = line[i];
    if (c === '"') {
      if (inQ && line[i + 1] === '"') {
        cur += '"';
        i += 2;
        continue;
      }
      inQ = !inQ;
      i++;
      continue;
    }
    if (!inQ && c === ",") {
      out.push(cur);
      cur = "";
      i++;
      continue;
    }
    cur += c;
    i++;
  }
  out.push(cur);
  return out;
}

function readText(rel) {
  return fs.readFileSync(path.join(SRC, rel), "utf8");
}

function dataLines(text) {
  return text
    .split(/\r?\n/)
    .filter((ln) => /^\d{4},/.test(ln));
}

function parseIntish(s) {
  if (s == null || s === "") return null;
  const t = String(s).replace(/,/g, "").replace(/[^\d.-]/g, "").trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** "~380,000" or "1,190,000" */
function parseViewers(s) {
  if (s == null || s === "") return null;
  const t = String(s).replace(/~/g, "").replace(/,/g, "").trim();
  const n = Number(t.replace(/[^\d]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

function parseAttendance(s) {
  if (s == null || s === "") return null;
  const n = parseIntish(s);
  return n;
}

/** "$15,000" or "$249,244" */
function parseUsd(s) {
  if (s == null || s === "") return null;
  const t = String(s).replace(/[$,]/g, "").replace(/~/g, "").trim();
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** "$60M" or "$200M" */
function parseMediaDealAnnual(s) {
  if (s == null || s === "") return null;
  const str = String(s).trim();
  const m = str.match(/\$?\s*([\d.]+)\s*M/i);
  if (m) return Number(m[1]) * 1e6;
  const k = str.match(/\$?\s*([\d.]+)\s*K/i);
  if (k) return Number(k[1]) * 1e3;
  return null;
}

/** "8%" or "~20%" */
function parsePct(s) {
  if (s == null || s === "") return null;
  const m = String(s).match(/([\d.]+)\s*%/);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) ? n : null;
}

/** "129x" */
function parseGapRatio(s) {
  if (s == null || s === "") return null;
  const m = String(s).match(/([\d.]+)\s*x/i);
  if (!m) return null;
  return Number(m[1]);
}

/**
 * NIL "Total" column uses inconsistent units; align with prose in notes.
 */
function parseNilMarketUsd(raw, year) {
  if (raw == null || String(raw).trim() === "") return null;
  const s = String(raw).trim();
  const overrides = {
    2021: 50e6,
    2022: 1.2e9,
    2023: 2.3e9,
    2024: 2.8e9,
    2025: 3.2e9,
    2026: 3.6e9,
  };
  if (overrides[year] != null) return overrides[year];

  const num = s.replace(/[$,]/g, "");
  const m = num.match(/([\d.]+)\s*B/i);
  if (m) {
    const v = Number(m[1]);
    if (year === 2021 && v >= 40) return 50e6;
    return v * 1e9;
  }
  const mk = num.match(/([\d.]+)\s*M/i);
  if (mk) return Number(mk[1]) * 1e6;
  const plain = Number(num.replace(/[^\d.]/g, ""));
  return Number.isFinite(plain) ? plain : null;
}

/** "1,200" hours */
function parseHours(s) {
  if (s == null || s === "") return null;
  const n = parseIntish(s);
  return n;
}

function emptyYear(y) {
  return {
    year: y,
    projected: false,
    wnbaViewersPerGame: null,
    wnbaAttendancePerGame: null,
    wnbaMediaDealAnnualUsd: null,
    ncaaWomensFinalViewers: null,
    wnbaSalaryMaxUsd: null,
    nbaAvgSalaryUsd: null,
    nbaMaxSalaryUsd: null,
    nbaWnbaGapRatio: null,
    wnbaRevSharePct: null,
    girlsHsBasketballThousands: null,
    ncaaWomensPrograms: null,
    titleIxPolicyEvent: null,
    titleIxNote: null,
    womensSportsTvCoveragePct: null,
    wnbaLinearBroadcastHours: null,
    mediaResearchEvent: null,
    mediaNote: null,
    nilMarketUsd: null,
    nilWbbSharePct: null,
    nilPolicyEvent: null,
    nilNote: null,
    broadcastNote: null,
    salaryNote: null,
    performanceMilestones: [],
    cultureItems: [],
    investmentEvent: null,
    investmentDealUsd: null,
    investmentValuationUsd: null,
    investmentBackers: null,
    investmentNote: null,
    oppositionEntries: [],
  };
}

/** "$15M", "$2.2B", "$115M–$125M per team" → number (lower bound for ranges). */
function parseInvestmentUsd(s) {
  if (s == null || s === "") return null;
  const str = String(s).trim();
  if (!str || str === "—") return null;
  const m = str.match(/\$?\s*([\d.]+)\s*B/i);
  if (m) return Number(m[1]) * 1e9;
  const mm = str.match(/\$?\s*([\d.]+)\s*M/i);
  if (mm) return Number(mm[1]) * 1e6;
  const k = str.match(/\$?\s*([\d.]+)\s*K/i);
  if (k) return Number(k[1]) * 1e3;
  return null;
}

/**
 * Investments sheet — single row per year.
 * Schema: year, event, dealSize, valuation, investors, note
 */
function mergeInvestments(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    const event = f[1]?.trim();
    row.investmentEvent = event && event !== "—" ? event : null;
    row.investmentDealUsd = parseInvestmentUsd(f[2]);
    row.investmentValuationUsd = parseInvestmentUsd(f[3]);
    row.investmentBackers = f[4]?.trim() || null;
    row.investmentNote = f[5]?.trim() || null;
    if (row.investmentNote && /PROJECTED/i.test(row.investmentNote))
      row.projected = true;
  }
}

function mergeBroadcast(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    row.wnbaViewersPerGame = parseViewers(f[1]);
    row.wnbaAttendancePerGame = parseAttendance(f[3]);
    row.ncaaWomensFinalViewers = parseViewers(f[4]);
    row.wnbaMediaDealAnnualUsd = parseMediaDealAnnual(f[5]);
    row.broadcastNote = f[6]?.trim() || null;
    if (row.broadcastNote && /PROJECTED/i.test(row.broadcastNote))
      row.projected = true;
  }
}

function mergeSalary(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    row.wnbaSalaryMaxUsd = parseUsd(f[1]);
    const nbaAvg = parseUsd(f[2]);
    const nbaMax = parseUsd(f[3]);
    row.nbaAvgSalaryUsd = nbaAvg != null ? nbaAvg * 1000 : null;
    row.nbaMaxSalaryUsd = nbaMax != null ? nbaMax * 1000 : null;
    row.nbaWnbaGapRatio = parseGapRatio(f[4]);
    row.wnbaRevSharePct = parsePct(f[5]);
    row.salaryNote = f[7]?.trim() || null;
    if (row.salaryNote && /PROJECTED/i.test(row.salaryNote))
      row.projected = true;
  }
}

function mergeTitleIx(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    row.titleIxPolicyEvent = f[1]?.trim() || null;
    row.girlsHsBasketballThousands = parseIntish(f[2]);
    row.ncaaWomensPrograms = parseIntish(f[3]);
    row.titleIxNote = f[4]?.trim() || null;
    if (row.titleIxNote && /PROJECTED/i.test(row.titleIxNote))
      row.projected = true;
  }
}

function mergeNil(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    row.nilPolicyEvent = f[1]?.trim() || null;
    row.nilMarketUsd = parseNilMarketUsd(f[2], year);
    row.nilWbbSharePct = parsePct(f[3]);
    row.nilNote = f[5]?.trim() || null;
    if (row.nilNote && /PROJECTED/i.test(row.nilNote)) row.projected = true;
  }
}

function mergeMedia(rows, byYear) {
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const row = byYear.get(year);
    if (!row) continue;
    row.mediaResearchEvent = f[1]?.trim() || null;
    row.womensSportsTvCoveragePct = parsePct(f[2]);
    row.wnbaLinearBroadcastHours = parseHours(f[3]);
    row.mediaNote = f[4]?.trim() || null;
    if (row.mediaNote && /PROJECTED/i.test(row.mediaNote)) row.projected = true;
  }
}

/**
 * Culture / crossover entries — multiple rows per year from 7_Crossover_Culture.csv.
 * Schema: year,category,headline,person,wikipediaTitle,sourceUrl,note
 */
function mergeCulture(rows, byYear) {
  const lists = new Map();
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const category = (f[1] || "cultural-moment").trim();
    const headline = (f[2] || "").trim();
    if (!headline) continue;
    const person = (f[3] || "").trim() || null;
    const wikipediaTitle = (f[4] || "").trim() || null;
    const sourceUrl = (f[5] || "").trim() || null;
    const note = (f[6] || "").trim() || null;
    if (!lists.has(year)) lists.set(year, []);
    lists.get(year).push({
      year,
      category,
      headline,
      person,
      wikipediaTitle,
      sourceUrl,
      note,
      kind: "curated",
    });
  }
  for (const [year, arr] of lists) {
    const row = byYear.get(year);
    if (!row) continue;
    row.cultureItems = arr;
  }
}

/* ─── Wikipedia enrichment ─────────────────────────────────────────── */

function loadWikiCache() {
  if (!fs.existsSync(WIKI_CACHE)) return {};
  try {
    return JSON.parse(fs.readFileSync(WIKI_CACHE, "utf8"));
  } catch (e) {
    console.warn("wiki cache unreadable, starting fresh:", e.message);
    return {};
  }
}

function saveWikiCache(cache) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(WIKI_CACHE, JSON.stringify(cache, null, 2) + "\n", "utf8");
}

/** Fetch one Wikipedia summary; tolerate failure. */
async function fetchWikiSummary(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    title
  )}`;
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "BeyondTheWaterline/1.0 (https://github.com/; build script)",
        Accept: "application/json",
      },
    });
    if (!res.ok) return { error: `http ${res.status}` };
    const json = await res.json();
    return {
      extract: json.extract || null,
      thumbnail: json.thumbnail?.source || null,
      pageUrl: json.content_urls?.desktop?.page || null,
      fetchedAt: new Date().toISOString(),
    };
  } catch (e) {
    return { error: e.message || "fetch failed" };
  }
}

/** Attach Wikipedia blurbs from on-disk cache only (no network). */
function attachWikiFromCache(byYear, cache) {
  for (const row of byYear.values()) {
    for (const item of row.cultureItems || []) {
      if (!item.wikipediaTitle) continue;
      const w = cache[item.wikipediaTitle];
      if (!w || w.error) continue;
      item.wiki = {
        extract: w.extract,
        thumbnail: w.thumbnail,
        pageUrl: w.pageUrl,
      };
    }
  }
}

/** Optionally refresh cache from Wikipedia REST API, then attach blurbs to culture items. */
async function enrichCultureWithWikipedia(byYear) {
  const cache = loadWikiCache();

  if (!ENRICH_WIKI) {
    attachWikiFromCache(byYear, cache);
    const n = [...byYear.values()].reduce(
      (acc, r) => acc + (r.cultureItems || []).filter((i) => i.wiki?.extract).length,
      0
    );
    console.log(
      `Wikipedia: fetch skipped (offline-safe). Attached ${n} cached blurbs — run with --wiki to refresh.`
    );
    return;
  }

  if (typeof fetch !== "function") {
    console.warn("global fetch unavailable (need Node 18+). Using cache only.");
    attachWikiFromCache(byYear, cache);
    return;
  }

  const titles = new Set();
  for (const row of byYear.values()) {
    for (const item of row.cultureItems || []) {
      if (item.wikipediaTitle) titles.add(item.wikipediaTitle);
    }
  }

  const toFetch = [...titles].filter((t) => !cache[t] || cache[t].error);
  console.log(
    `Wikipedia: ${titles.size} unique titles, ${toFetch.length} to fetch (rest cached).`
  );

  let i = 0;
  for (const title of toFetch) {
    i++;
    const summary = await fetchWikiSummary(title);
    cache[title] = summary;
    process.stdout.write(`  [${i}/${toFetch.length}] ${title}\r`);
    await new Promise((r) => setTimeout(r, 120));
  }
  if (toFetch.length) process.stdout.write("\n");
  saveWikiCache(cache);
  attachWikiFromCache(byYear, cache);
}

/**
 * Opposition / backlash entries — multiple rows per year from 9_Opposition_Backlash.csv.
 * Schema: year, order, headline, note, source, tweetImage
 * Documents organized historical pushback (lawsuits, named columns, on-record statements,
 * documented incidents). Anonymous online harassment is described in aggregate, never
 * attributed to specific posts.
 */
function mergeOpposition(rows, byYear) {
  const lists = new Map();
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const order = parseIntish(f[1]) ?? 0;
    const headline = f[2]?.trim() || null;
    const note = f[3]?.trim() || null;
    const source = f[4]?.trim() || null;
    const tweetImage = f[5]?.trim() || null;
    if (!headline) continue;
    if (!lists.has(year)) lists.set(year, []);
    lists.get(year).push({ order, headline, note, source, tweetImage });
  }
  for (const [year, arr] of lists) {
    arr.sort((a, b) => a.order - b.order);
    const row = byYear.get(year);
    if (!row) continue;
    row.oppositionEntries = arr.map((m) => ({
      sortOrder: m.order,
      headline: m.headline,
      note: m.note,
      source: m.source,
      tweetImage: m.tweetImage,
    }));
    const blob = arr.map((a) => a.note || "").join(" ");
    if (/PROJECTED/i.test(blob)) row.projected = true;
  }
}

/** On-court milestones — multiple rows per year from 6_WNBA_Performance_Milestones.csv */
function mergePerformance(rows, byYear) {
  const lists = new Map();
  for (const ln of rows) {
    const f = splitCsvLine(ln);
    const year = Number(f[0]);
    if (!Number.isFinite(year)) continue;
    const order = parseIntish(f[1]) ?? 0;
    const category = f[2]?.trim() || null;
    const headline = f[3]?.trim() || null;
    const detail = f[4]?.trim() || null;
    const source = f[5]?.trim() || null;
    if (!lists.has(year)) lists.set(year, []);
    lists.get(year).push({ order, category, headline, detail, source });
  }
  for (const [year, arr] of lists) {
    arr.sort((a, b) => a.order - b.order);
    const row = byYear.get(year);
    if (!row) continue;
    row.performanceMilestones = arr.map((m) => ({
      sortOrder: m.order,
      category: m.category,
      headline: m.headline,
      detail: m.detail,
      source: m.source,
    }));
  }
}

async function main() {
  const byYear = new Map();
  for (let y = YEAR_MIN; y <= YEAR_MAX; y++) {
    byYear.set(y, emptyYear(y));
  }

  mergeBroadcast(dataLines(readText("1_Broadcast_Viewership.csv")), byYear);
  mergeSalary(dataLines(readText("2_Salary_Economics.csv")), byYear);
  mergeTitleIx(dataLines(readText("3_TitleIX_Pipeline.csv")), byYear);
  mergeNil(dataLines(readText("4_NIL_NCAA_Policy.csv")), byYear);
  mergeMedia(dataLines(readText("5_Media_Coverage.csv")), byYear);

  const optional = (filename, merger) => {
    const p = path.join(SRC, filename);
    if (fs.existsSync(p)) {
      merger(dataLines(readText(filename)), byYear);
    } else {
      console.warn(`Optional file missing: data/source/${filename} — skipped.`);
    }
  };

  optional("6_WNBA_Performance_Milestones.csv", mergePerformance);
  optional("7_Crossover_Culture.csv", mergeCulture);
  optional("8_Investments.csv", mergeInvestments);
  optional("9_Opposition_Backlash.csv", mergeOpposition);

  // Apply hand-authored narrative reports — overwrites note fields with the
  // detailed prose from scripts/build-stories.mjs. CSV-derived numbers and
  // the cultureItems / performanceMilestones / oppositionEntries arrays are
  // untouched.
  const storyApplied = applyStoriesToByYear(byYear);
  console.log(
    `Stories applied to ${storyApplied} years from scripts/build-stories.mjs.`
  );

  await enrichCultureWithWikipedia(byYear);

  const timeline = [];
  let cultureCount = 0;
  let oppositionCount = 0;
  for (let y = YEAR_MIN; y <= YEAR_MAX; y++) {
    const r = byYear.get(y);
    cultureCount += (r.cultureItems || []).length;
    oppositionCount += (r.oppositionEntries || []).length;
    timeline.push(r);
  }

  const railCheckpoints = buildRailCheckpoints(
    timeline,
    VISIBILITY_MILESTONES.map((m) => m.year)
  );

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    JSON.stringify(
      {
        generated: new Date().toISOString(),
        yearMin: YEAR_MIN,
        yearMax: YEAR_MAX,
        sources: [
          "data/source/1_Broadcast_Viewership.csv",
          "data/source/2_Salary_Economics.csv",
          "data/source/3_TitleIX_Pipeline.csv",
          "data/source/4_NIL_NCAA_Policy.csv",
          "data/source/5_Media_Coverage.csv",
          "data/source/6_WNBA_Performance_Milestones.csv",
          "data/source/7_Crossover_Culture.csv",
          "data/source/8_Investments.csv",
          "data/source/9_Opposition_Backlash.csv",
        ],
        nilMarketNote:
          "NIL total USD for 2021–2026 normalized from sheet (B suffix typos corrected to billions/millions per row context).",
        cultureNote:
          "cultureItems are hand-curated crossover/fashion/brand moments. Wikipedia blurbs: run `node scripts/build-data.mjs --wiki` to refresh data/cache/wikipedia.json; default build uses cache only (offline-safe).",
        visibilityMilestones: VISIBILITY_MILESTONES,
        railCheckpoints,
        timeline,
      },
      null,
      2
    ) + "\n",
    "utf8"
  );
  console.log(
    `Wrote ${OUT} — ${cultureCount} culture items, ${oppositionCount} opposition entries across timeline.`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
