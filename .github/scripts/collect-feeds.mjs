// 나라별 "Olive Young" 유튜브 검색 결과를 모아 feeds/<나라>.json 으로 쓴다.
// 검색 조건과 상품 낱말은 clips.js(OY_FEEDS, OY_KW)에 있고, 화면도 같은 파일을 쓴다.
// 키는 환경 변수 YOUTUBE_KEY 로만 받는다. 깃헙에서는 저장소 시크릿, 로컬에서는 저장소 밖 ../.env 파일. 저장소에는 키를 두지 않는다.
// 할당량: 검색 1회 100, 영상 정보 1회 1. 한 번 돌 때 (나라 수 × 101).
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const win = {}; new Function("window", fs.readFileSync(path.join(root, "clips.js"), "utf8"))(win);
const envFile = path.join(root, "..", ".env");
const KEY = process.env.YOUTUBE_KEY || (fs.existsSync(envFile) ? (/^YOUTUBE_KEY=(.+)$/m.exec(fs.readFileSync(envFile, "utf8")) || [])[1] : "") || "";
if (!KEY) { console.log("YOUTUBE_KEY 가 없어 건너뜀: 이전 목록을 그대로 둔다"); process.exit(0); }
const FEEDS = win.OY_FEEDS, KW = win.OY_KW;
const args = process.argv.slice(2), only = (args.find(a => a.startsWith("--only=")) || "").slice(7).split(",").filter(Boolean);
const cacheDir = (args.find(a => a.startsWith("--cache=")) || "").slice(8);   // 개발용: 받은 응답을 두고 다시 쓴다
const DAYS = 180, KEEP = 12, OY = /olive\s*young|올리브\s*영|올영|オリーブヤング|オリヤン|โอลีฟยัง|олив\s*янг|أوليف يونغ|欧利芙洋|歐利芙洋/i;

async function api(name, kind, params) {
  const file = cacheDir && path.join(cacheDir, name + "." + kind + ".json");
  if (file && fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  const r = await fetch("https://www.googleapis.com/youtube/v3/" + kind + "?" + new URLSearchParams({ ...params, key: KEY }), {});
  const j = await r.json(); if (!r.ok) throw new Error(kind + " " + r.status + " " + (j.error?.message || "").slice(0, 160));
  if (file) fs.writeFileSync(file, JSON.stringify(j));
  return j;
}
const secs = d => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(d || "") || []; return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0); };
// 설명란에서 상품 찾기. 줄 앞에 시간 표시가 있으면 함께 가져온다(화면의 findItems 와 같은 규칙)
function findItems(text) {
  const out = [];
  for (const line of String(text).split("\n")) {
    const m = line.match(/^\s*\(?(?:(\d{1,2}):)?(\d{1,2}):(\d{2})/);
    for (const [pid, re] of KW) if (re.test(line) && !out.some(x => x.pid === pid)) out.push(m ? { pid, t: (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) } : { pid });
  }
  return out;
}
// 그 나라 말로 된 영상인지: 영상에 적힌 언어가 있으면 그것으로, 없으면 제목의 글자로 본다(라틴 글자 언어는 가리지 못해 통과)
const SCRIPT = { ja: /[\u3040-\u30ff]/, "zh-Hans": /[\u4e00-\u9fff]/, "zh-Hant": /[\u4e00-\u9fff]/, th: /[\u0e00-\u0e7f]/, ru: /[\u0400-\u04ff]/, mn: /[\u0400-\u04ff]/, ar: /[\u0600-\u06ff]/, ko: /[\uac00-\ud7a3]/, vi: /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i };
const OTHER = /[\u3040-\u30ff\u4e00-\u9fff\u0e00-\u0e7f\u0400-\u04ff\u0600-\u06ff\uac00-\ud7a3\u0900-\u097f]/;
function inLang(hl, lang, title) {
  const base = hl.split("-")[0];
  if (lang) return lang.startsWith(base);
  if (SCRIPT[hl]) return SCRIPT[hl].test(title);
  return !OTHER.test(title);
}
const after = new Date(Date.now() - DAYS * 864e5).toISOString();
let ok = 0; const fails = [];
for (const [cc, hl, q] of FEEDS) {
  if (only.length && !only.includes(cc)) continue;
  try {
    const p = { part: "id", type: "video", maxResults: "50", q, relevanceLanguage: hl, order: "relevance", publishedAfter: after, safeSearch: "moderate" };
    if (cc !== "CN") p.regionCode = cc;   // 유튜브가 서비스하지 않는 지역은 언어로만 찾는다
    const s = await api(cc, "search", p);
    const ids = (s.items || []).map(i => i.id?.videoId).filter(Boolean);
    const v = ids.length ? await api(cc, "videos", { part: "snippet,contentDetails,statistics", id: ids.join(","), maxResults: "50" }) : { items: [] };
    const rows = [];
    for (const it of v.items || []) {
      const sn = it.snippet || {}, text = sn.title + "\n" + (sn.description || "");
      if (sn.liveBroadcastContent && sn.liveBroadcastContent !== "none") continue;
      if (secs(it.contentDetails?.duration) < 61) continue;                     // 쇼츠는 상품 목록이 없어 뺀다
      if (!OY.test(text + "\n" + (sn.tags || []).join(" "))) continue;         // 제목·설명·태그에 Olive Young 이 있는 영상만
      const items = findItems(text), views = +it.statistics?.viewCount || 0;
      const lang = (sn.defaultAudioLanguage || sn.defaultLanguage || "").toLowerCase();
      const score = (inLang(hl, lang, sn.title) ? 100000 : 0) + items.length * 1000 + Math.log10(views + 10) * 100;
      rows.push({ id: it.id, title: String(sn.title).slice(0, 200), ch: String(sn.channelTitle || "").slice(0, 80), at: (sn.publishedAt || "").slice(0, 10), views, items, score, chId: sn.channelId });
    }
    rows.sort((a, b) => b.score - a.score);
    const per = {}, list = [];
    for (const r of rows) { per[r.chId] = (per[r.chId] || 0) + 1; if (per[r.chId] > 2) continue; if (r.score < 100000 && list.length >= 4) break;   // 다른 말 영상은 네 개가 안 찰 때만 채운다
      const { score, chId, ...keep } = r; list.push(keep); if (list.length >= KEEP) break; }
    const file = path.join(root, "feeds", cc + ".json");
    const prev = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
    if (!list.length && prev?.videos?.length) { fails.push(cc + ": 결과 0건, 이전 목록 유지"); continue; }
    fs.writeFileSync(file, JSON.stringify({ at: new Date().toISOString(), cc, hl, q, videos: list }) + "\n");
    ok++; console.log(cc.padEnd(3), String(ids.length).padStart(3), "→", String(list.length).padStart(2), "| 상품 있는 영상", list.filter(x => x.items.length).length);
  } catch (e) { fails.push(cc + ": " + e.message); }
}
if (fails.length) console.log("실패·유지:\n" + fails.join("\n"));
if (!ok) process.exit(1);   // 하나도 못 받았으면 실패로 끝내 이전 목록을 그대로 둔다
