// 방문·사용·설문 기록. 계정·쿠키·기기 식별자를 쓰지 않는다.
// - 방문자 수: 이 브라우저의 첫 방문 때만 first=true 를 보낸다(저장하는 것은 "와 본 적 있음" 표시 하나).
// - sid: 페이지를 연 동안만 쓰는 임의 값. 저장하지 않으므로 다음 방문과 이어지지 않는다.
(function () {
  const cfg = window.HAUL_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  // 로컬 미리보기·시험·녹화는 이 브라우저 안에만 쌓는다. 로컬에서 실제 저장소로 보내 보려면 ?sink=live
  const b = isLocal ? (qs.get("sink") === "live" ? cfg.backend : (cfg.backend || qs.get("sink") === "local" ? { type: "local" } : null)) : cfg.backend;
  const sid = Math.random().toString(36).slice(2, 10);
  const src = (qs.get("s") || "").replace(/[^\w-]/g, "").slice(0, 24); // QR·링크 구분값 (?s=md-qr1)
  const ref = (() => { try { return document.referrer ? new URL(document.referrer).hostname : ""; } catch { return ""; } })();
  const day = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 한국 날짜

  function fsValue(v) {
    if (typeof v === "boolean") return { booleanValue: v };
    if (typeof v === "number") return { integerValue: String(Math.round(v)) };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(fsValue) } };
    if (v instanceof Date) return { timestampValue: v.toISOString() };
    return { stringValue: String(v) };
  }

  function send(table, row) {
    if (!b) return Promise.resolve(false);
    row = { ...row, ts: new Date(), day: day(), sid, src };
    if (b.type === "local") {
      const k = "hs_local_" + table, a = JSON.parse(localStorage.getItem(k) || "[]");
      a.push(row); localStorage.setItem(k, JSON.stringify(a.slice(-300)));
      return Promise.resolve(true);
    }
    if (b.type === "firestore") {
      const fields = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, fsValue(v)]));
      return fetch(`https://firestore.googleapis.com/v1/projects/${b.projectId}/databases/(default)/documents/${table}?key=${b.apiKey}`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields }), keepalive: true })
        .then(r => r.ok).catch(() => false);
    }
    if (b.type === "supabase") {
      return fetch(`${b.url}/rest/v1/${table}`,
        { method: "POST", headers: { "Content-Type": "application/json", apikey: b.anonKey, Authorization: "Bearer " + b.anonKey, Prefer: "return=minimal" },
          body: JSON.stringify({ ...row, ts: row.ts.toISOString() }), keepalive: true })
        .then(r => r.ok).catch(() => false);
    }
    return Promise.resolve(false);
  }

  const ctx = { lang: "", cc: "", ccSet: false };
  window.TRACK = {
    enabled: !!b,
    ctx,
    // type: visit | country | screen | act
    event(type, name = "", extra = {}) {
      return send("events", { type, name, lang: ctx.lang, cc: ctx.cc, ccSet: ctx.ccSet, first: false, pid: "", ref: "", ...extra });
    },
    visit() {
      const first = !localStorage.getItem("hs_seen");
      localStorage.setItem("hs_seen", day());
      return this.event("visit", "", { first, ref });
    },
    survey(a) {
      return send("surveys", { lang: ctx.lang, cc: ctx.cc, bought: a.bought, helped: a.helped, what: a.what, comment: (a.comment || "").slice(0, 500) });
    }
  };
})();
