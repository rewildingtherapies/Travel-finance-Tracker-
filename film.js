"use strict";
/* ============================================================
   Filming tab: daily shot lists, story, interviews, journal, footage.
   Uses the itinerary's dates, places and activities from app.js; data lives in state.film.
   ============================================================ */

const FILM_CATS = {
  establishing: { name: "Establishing", purpose: "Where are we?", tip: "establishing" },
  wide: { name: "Wide landscape", purpose: "Sense of place and scale", tip: "static" },
  medium: { name: "Medium observational", purpose: "What is happening?", tip: "observe" },
  detail: { name: "Close-up detail", purpose: "What does it feel like?", tip: "detail" },
  movement: { name: "Movement & travel", purpose: "Journey and momentum", tip: "walk" },
  pov: { name: "POV / immersive", purpose: "Puts the viewer in my seat", tip: "ride" },
  people: { name: "People & community", purpose: "Who is involved?", tip: "people" },
  interview: { name: "Interview", purpose: "Other voices and perspectives", tip: "conversation" },
  reflection: { name: "Personal reflection", purpose: "What does it mean?", tip: "reflection" },
  sound: { name: "Natural sound", purpose: "Atmosphere for the edit", tip: "sound" },
  transition: { name: "Transition", purpose: "How we leave and arrive", tip: "transition" },
  unexpected: { name: "Unexpected moment", purpose: "The moments a plan can't predict", tip: "unexpected" },
};
const CAMS = { x4: "Insta360 X4 Air", osmo: "DJI Osmo Pocket", iphone: "iPhone", gopro: "GoPro (bike)", mic: "iPhone + external mic", either: "Any camera" };
const SHOT_PRI = { e: "Essential", n: "Useful", o: "Optional", x: "Experience it" };
const PRI_DOT = { e: "🔴", n: "🟠", o: "🟢", x: "⚪" };
const STAGES = { A: "Establishing the location", B: "Preparation and anticipation", C: "Entering the experience", D: "The experience itself", E: "Reflection and response", F: "Departure and transition" };
const SOLO = { y: "Can film alone", s: "Alone: set up and walk into frame", h: "Needs a helper" };
const FRAMES = ["Wide", "Medium", "Close-up", "Extreme close-up", "POV", "Over-shoulder", "Silhouette", "Piece to camera", "Interview", "Sound only"];
const MOVES = ["Static", "Static (overhead)", "Handheld", "Tracking", "Mounted", "Tilt", "Pan", "Timelapse", "Hyperlapse"];
const FS = () => window.FILM_SEED;
const MOTIFS = () => ({ ...Object.fromEntries(Object.entries(FS().motifs).map(([k, m]) => [k, m.name])), ...FS().motifsNew });
const SHOT_STATUS = { planned: "Planned", captured: "Captured", missed: "Missed", na: "Not applicable" };
const THEMES = ["Nature & wellbeing", "Traditional ecological knowledge", "Community & belonging", "Healing practices", "Spirituality & consciousness",
  "Conservation & livelihoods", "Movement & the body", "Modern life & disconnection", "Awe & attention", "Humour & mishaps"];
const MOMENT_POS = { open: "Opening", early: "Early in a chapter", turn: "Turning point", link: "Link between chapters", close: "Closing", unsure: "Not sure yet" };
const REC_STATUS = { planned: "Planned", recorded: "Recorded", declined: "Declined", notneeded: "Not needed" };
const BACKUP = { card: "On camera/card", primary: "Copied to primary drive", verified: "Verified on backup drive", ready: "Ready for editing" };
const BACKUP_ORDER = ["card", "primary", "verified", "ready"];
const REEL_STATUS = { idea: "Idea", filmed: "Filmed", editing: "Editing", published: "Published" };
const CONSENT = [["cExplained", "Explained the project and where it may be shown"], ["cFilm", "Agreed to be filmed or recorded"], ["cPublish", "Agreed to public release (separate from filming)"],
  ["cName", "Agreed how they're named (real name or pseudonym)"], ["cWithdraw", "Knows they can withdraw"], ["cContact", "Contact details noted for follow-up"]];
const UNIVERSAL_QS = ["What surprised me today?", "Who did I meet, and what did I learn?", "What did I notice about my relationship with nature?",
  "What felt meaningful, challenging or uncomfortable?", "What story or question should I explore further?"];
const ETHICS = ["Check protected-area rules before filming in sanctuaries and reserves.", "Get consent before filming identifiable people; publishing needs separate permission.",
  "Respect sacred and private places. Ask, and accept no.", "Some community knowledge isn't for sharing. Let people decide what's shown.",
  "Never disturb wildlife for a shot.", "Don't film vulnerable people without appropriate consent.", "Never film secretly or record restricted activities."];
const AUDIO_CHECK = ["Check the microphone connection", "Check for wind noise", "Record a short test", "Listen back before starting", "Record a little room tone or ambient sound"];
const TIPS = {
  ride: { cam: "GoPro on the bike; Insta360 on foot or a boat", capture: "Check the mount and tether first. Start recording before you set off and keep clips short on scenic stretches.", edit: "Keep only clips that show the journey changing.", safety: "Never operate the camera while riding. Stop to change anything." },
  walk: { cam: "Insta360 X4 Air", capture: "Mix walking, following, revealing and stationary perspectives. A selfie stick gives a third-person view.", edit: "Immersive movement and continuity between scenes." },
  static: { cam: "Insta360 X4 Air on its tripod", capture: "One static composition, 30–60 seconds. Don't move or talk; let the place unfold.", edit: "Transitions, breathing space and emotional pacing." },
  establishing: { cam: "Insta360 X4 Air", capture: "Hold at least 10 seconds. Wide first, then a little tighter. Avoid fast pans.", edit: "Tells the viewer where we are." },
  observe: { cam: "Insta360 (single lens), or Osmo close in", capture: "Watch before filming. Medium framing, let actions finish, don't direct people.", edit: "Shows what's happening without explaining it." },
  detail: { cam: "Osmo Pocket", capture: "Get close, hold steady 5–10 seconds, several angles, keep the natural sound.", edit: "Texture and feel; cutaways for any scene." },
  people: { cam: "Insta360 (single lens), Osmo for close", capture: "Ask first. Observe rather than direct. Medium shots, and let moments run.", edit: "Human scenes.", safety: "Consent to film is not consent to publish. Note both." },
  conversation: { cam: "iPhone + mic", audio: "External microphone if compatible", capture: "Stable framing at eye level, audio checked, plenty of uninterrupted recording. Keep rolling a few seconds after they finish.", edit: "A human-centred documentary scene." },
  reflection: { cam: "Insta360 X4 Air, sound on iPhone + mic", capture: "Quiet spot, eye level, talk to one person. Short and unscripted.", edit: "On-camera thread or voiceover." },
  sound: { cam: "iPhone + external mic", capture: "30–60 seconds of clean ambience. Stay still and quiet, note any wind.", edit: "Atmosphere beds and transitions." },
  transition: { cam: "Insta360 X4 Air, GoPro for road clips", capture: "Leaving shots: walking away, doors closing, vehicles pulling off, light changing.", edit: "Bridges between places and chapters." },
  unexpected: { cam: "Whatever's in your hand", capture: "Keep a camera accessible. Don't stage it. Log it as a Story Moment straight after.", edit: "Humour, honesty and surprise: the film's texture." },
};
const GENERAL_TIP = "Pick one frame rate (for example 25 or 30 fps) and use it across all your cameras. Most shots don't need the highest resolution; reliable, manageable files matter more.";

/* ---------- Data ---------- */
// Adds filming data to a saved trip without touching itinerary, budget or to-dos.
function filmEnsure(s) {
  if (!s.film) {
    const F = FS();
    const film = { v: 1, shots: [], reflections: [], moments: [], interviews: [], footage: [], reels: [], sequences: [], sounds: [], chapterNotes: {}, questionBank: [],
      placeStory: {}, dayStory: {}, chapters: F.chapters.map(c => ({ ...c })) };
    // Shots from the earlier, simpler shot list: drop untouched originals, keep anything the user added or ticked.
    const legacy = new Set(); Object.values((window.SEED || {}).days || {}).forEach(d => (d.film && d.film.shots || []).forEach(([, t]) => legacy.add(t)));
    const catMap = { establishing: "establishing", landscape: "wide", travel: "movement", people: "people", interview: "interview", sound: "sound", reflection: "reflection", broll: "detail" };
    (s.shots || []).forEach(o => {
      if (legacy.has(o.text) && !o.done) return;
      film.shots.push({ id: o.id || uid(), date: o.date, title: o.text, desc: "", loc: "", when: "", cam: "either", cat: catMap[o.cat] || "detail", purpose: FILM_CATS[catMap[o.cat] || "detail"].purpose,
        pri: "n", status: o.done ? "captured" : "planned", notes: "", actId: "", chapter: 3, ord: 1e12 + film.shots.length, tip: "" });
    });
    s.shots = [];
    film.reels = F.reels.map(([place, title, hook, clips, vo, duration]) => ({ id: uid(), place, title, hook, clips: clips.join("\n"), vo, duration, status: "idea" }));
    s.film = film;
  }
  if ((s.film.v || 1) < 3) directorUpgrade(s);
  if (s.film.v < 4) cameraUpgrade(s);
  return s;
}
// Production-guide plan (v2): replaces untouched planned shots from the earlier plan, keeps everything you captured, noted or added.
const OLD_SEQS = ["Motorbike journey", "Guided trek", "Canoe trip", "Village visit", "Interview", "Yoga or movement gathering", "Hostel social experience"];
function catFor(frame, move, stage) {
  const f = (frame || "").toLowerCase(), m = (move || "").toLowerCase();
  if (f.includes("sound")) return "sound"; if (f.includes("piece to camera")) return "reflection"; if (f.includes("interview")) return "interview"; if (f === "pov") return "pov";
  if (stage === "A" && /wide|silhouette/.test(f)) return "establishing"; if (stage === "F") return "transition"; if (/close/.test(f)) return "detail";
  if (/tracking|mounted|hyperlapse/.test(m)) return "movement"; if (/wide|silhouette/.test(f)) return "wide"; return "medium";
}
function filmUpgrade(s) {
  const F = FS(), f = s.film;
  f.placeStory = JSON.parse(JSON.stringify(F.places)); f.dayStory = JSON.parse(JSON.stringify(F.dayStory));
  const actFor = (date, link) => { if (!link) return null; const l = link.toLowerCase(); return (s.activities || []).find(a => a.date === date && a.title.toLowerCase().includes(l)) || null; };
  const story = date => f.dayStory[date] || f.placeStory[(s.days[date] || {}).place] || {};
  const keep = f.shots.filter(x => x.status !== "planned" || x.notes || (x.ord || 0) >= 1e6);
  const have = new Set(keep.map(x => x.date + "|" + x.title.toLowerCase()));
  let ord = 0;
  const fresh = F.shots.filter(t => !have.has(t[0] + "|" + t[3].toLowerCase())).map(([date, stage, tier, title, frame, move, cam, audio, edit, kit, solo, link, desc, safety, motif]) => {
    const a = actFor(date, link);
    return { id: uid(), date, title, desc: desc || "", loc: a ? (a.loc || "") : "", when: "", cam, cat: catFor(frame, move, stage), purpose: edit, pri: { e: "e", s: "n", c: "o" }[tier],
      status: "planned", notes: "", actId: a ? a.id : "", chapter: story(date).chapter || 3, ord: ord++, tip: "", stage, frame, move, audio, kit, solo, safety, motif: motif || "" };
  });
  f.shots = [...fresh, ...keep];
  f.sequences = [...(f.sequences || []).filter(q => !OLD_SEQS.includes(q.name)), ...F.sequences.filter(q => OLD_SEQS.includes(q.name) || !(f.sequences || []).some(x => x.name === q.name)).map(q => ({ id: uid(), name: q.name, steps: [...q.steps] }))];
  const sn = new Set((f.sounds || []).map(x => x.name)); f.sounds = [...(f.sounds || []), ...F.sounds.filter(n => !sn.has(n)).map(name => ({ id: uid(), name, done: false, date: "", place: "", notes: "" }))];
  const qb = new Set(f.questionBank || []); f.questionBank = [...(f.questionBank || []), ...F.questionBank.filter(q => !qb.has(q))];
  f.checks = f.checks || {}; f.editStyle = f.editStyle || "";
  f.v = 2;
}
const F = () => state.film;
function storyFor(date) {
  const p = placeOf(date), f = F();
  return { ...(f.dayStory[date] || (p && f.placeStory[p.id]) || { theme: "", short: p ? p.name : "", qs: [] }), chapter: chOf(date) };
}
const dayPlan = date => FS().dayPlans[date] || { time: "", story: "", q: "", missing: [], scenes: [] };
const guideFor = date => { const p = placeOf(date); return p ? FS().guides[p.id] || null : null; };
const stageRank = s => s.stage ? "ABCDEF".indexOf(s.stage) : 3;
const filmShotsFor = date => F().shots.filter(s => s.date === date).sort((a, b) => (a.ord || 0) - (b.ord || 0));
const actById = id => state.activities.find(a => a.id === id);
const chapterOpts = v => `<option value="">No chapter</option>` + F().chapters.map(c => `<option value="${c.n}" ${+v === c.n ? "selected" : ""}>${esc(c.title)}</option>`).join("");
const themeOpts = v => `<option value="">No theme</option>` + THEMES.map(t => `<option ${t === v ? "selected" : ""}>${esc(t)}</option>`).join("");
const filmDate = () => { if (!ui.filmDate || !inTrip(ui.filmDate)) ui.filmDate = inTrip(todayISO()) ? todayISO() : state.trip.start; return ui.filmDate; };
const isConsented = iv => iv.cFilm && iv.cPublish;
function consentChip(iv) {
  if (isConsented(iv)) return `<span class="chip st-booked">Consent to publish</span>`;
  if (iv.cFilm) return `<span class="chip st-tobook">Filming only</span>`;
  return `<span class="chip st-enquiry">No consent yet</span>`;
}
function backupLevel(entries) { return entries.reduce((m, e) => Math.min(m, BACKUP_ORDER.indexOf(e.backup)), 3); }
function progress() {
  const f = F(), today = todayISO();
  const filmedDays = new Set([...f.shots.filter(s => s.status === "captured").map(s => s.date), ...f.footage.map(e => e.date)].filter(d => d <= today && inTrip(d)));
  const notBacked = [...filmedDays].filter(d => { const e = f.footage.filter(x => x.date === d); return !e.length || backupLevel(e) < 2; });
  const themes = new Set([...f.reflections, ...f.moments, ...f.interviews].map(x => x.theme).filter(Boolean));
  return { days: filmedDays.size, captured: f.shots.filter(s => s.status === "captured").length, total: f.shots.filter(s => s.pri !== "x").length,
    interviews: f.interviews.filter(i => i.rec === "recorded").length, themes: themes.size, notBacked };
}

/* ---------- View ---------- */
const FILM_TABS = [["today", "Today"], ["shots", "Shots"], ["guide", "Guide"], ["story", "Story"], ["interviews", "People"], ["journal", "Journal"], ["footage", "Footage"]];
function viewFilming() {
  ui.film = ui.film || "today";
  const nav = `<div class="filters" role="group" aria-label="Filming sections" style="display:grid;grid-template-columns:repeat(4,1fr);overflow:visible">${FILM_TABS.map(([k, l]) => `<button data-act="filmTab" data-tab="${k}" aria-pressed="${ui.film === k}">${l}</button>`).join("")}</div>`;
  return nav + ({ today: filmToday, shots: filmShots, guide: filmGuide, story: filmStory, interviews: filmInterviews, journal: filmJournal, footage: filmFootage }[ui.film] || filmToday)();
}
function dateNav() {
  const d = filmDate(), p = placeOf(d);
  return `<div class="daynav">
    <button class="icon-btn" data-act="filmStep" data-n="-1" ${d === state.trip.start ? "disabled style='opacity:.3'" : ""} aria-label="Previous day">${icon("left")}</button>
    <div class="mid"><div class="eyebrow">Day ${dayNum(d)}${d === todayISO() ? " · Today" : ""}</div><h2>${fmt(d, { day: "numeric", month: "long" })}${p ? ` — ${esc(p.name.split(" (")[0])}` : ""}</h2></div>
    <button class="icon-btn" data-act="filmStep" data-n="1" ${d === state.trip.end ? "disabled style='opacity:.3'" : ""} aria-label="Next day">${icon("right")}</button></div>`;
}
function shotRow(s, opts = {}) {
  const c = FILM_CATS[s.cat] || FILM_CATS.detail, a = actById(s.actId);
  const st = s.status === "captured" ? "on" : "";
  const mark = s.status === "missed" ? `<span class="chip st-enquiry">Missed</span>` : s.status === "na" ? `<span class="chip st-proposed">N/A</span>` : "";
  return `<div class="task ${s.status === "captured" ? "done" : ""}" ${opts.hl && s.actId === opts.hl ? 'style="background:var(--sand-2);border-radius:12px"' : ""}>
    <button class="check ${st}" data-act="shotCycle" data-id="${s.id}" aria-label="${s.status === "captured" ? "Mark not captured" : "Mark captured"}: ${esc(s.title)}">${icon("tick")}</button>
    <div style="display:grid;grid-template-columns:1fr auto;gap:6px;min-width:0">
      <button class="task-main" data-act="editFilmShot" data-id="${s.id}"><span class="task-title">${esc(s.title)}</span>
        <span class="task-meta">${s.pri === "e" ? `<span class="pri-high">${PRI_DOT.e} Essential</span>` : `<span>${PRI_DOT[s.pri] || ""} ${SHOT_PRI[s.pri] || ""}</span>`}${askFirst(s) ? `<span class="pri-high">ASK FIRST</span>` : ""}${opts.stage && s.stage ? `<span>${s.stage}</span>` : ""}<span>${esc(s.frame ? s.frame + (s.move ? " · " + s.move : "") : c.name)}</span><span>${esc(camLabel(s))}</span>${durOf(s) ? `<span>${esc(durOf(s))}</span>` : ""}${s.solo === "h" ? `<span>Needs a helper</span>` : ""}${s.when ? `<span>${esc(s.when)}</span>` : ""}${mark}</span>
        ${opts.showAct && a ? `<span class="task-meta">${icon("itin")} ${esc(a.title)}</span>` : ""}</button>
      ${opts.reorder ? `<span class="row" style="flex-wrap:nowrap;gap:2px"><button class="icon-btn" style="width:36px;height:36px" data-act="shotMove" data-id="${s.id}" data-n="-1" aria-label="Move up">↑</button><button class="icon-btn" style="width:36px;height:36px" data-act="shotMove" data-id="${s.id}" data-n="1" aria-label="Move down">↓</button></span>` : "<span></span>"}
    </div></div>`;
}

function scenePlan(sc) {
  return `<details class="fold" style="margin:6px 0 4px"><summary style="font-size:16px">Scene plan: ${esc(sc.name)}</summary><dl class="kv" style="margin-top:8px">
    <dt>Opening</dt><dd>${esc(sc.open)}</dd><dt>Development</dt><dd>${esc(sc.dev)}</dd><dt>Emotional centre</dt><dd>${esc(sc.centre)}</dd><dt>Ending</dt><dd>${esc(sc.end)}</dd><dt>Transition</dt><dd>${esc(sc.trans)}</dd></dl></details>`;
}
function filmShots() {
  const d = filmDate(), st = storyFor(d), list = filmShotsFor(d), plan = dayPlan(d);
  let shown = list, banner = "";
  if (ui.filmAct) {
    const a = actById(ui.filmAct);
    if (a && a.date === d) { shown = list.filter(s => s.actId === a.id); banner = `<div class="note-box row" style="justify-content:space-between"><span>Shots for <strong>${esc(a.title)}</strong></span><button class="link-btn" data-act="filmActClear">Show all</button></div>`; }
    else ui.filmAct = "";
  }
  const scenes = plan.scenes || [];
  const sceneFor = a => scenes.filter(sc => sc.link && a.title.toLowerCase().includes(sc.link.toLowerCase()));
  const byStage = (a, b) => stageRank(a) - stageRank(b) || a.ord - b.ord;
  let body;
  if (ui.reorder && !ui.filmAct) body = shown.map(s => shotRow(s, { showAct: true, reorder: true })).join("");
  else {
    // Group by activity in itinerary order, each in sequence stages A–F; shots with no activity are optional opportunities.
    const groups = actsFor(d).map(a => ({ a, shots: shown.filter(s => s.actId === a.id).sort(byStage) })).filter(g => g.shots.length);
    const loose = shown.filter(s => !s.actId || !actById(s.actId) || actById(s.actId).date !== d).sort(byStage);
    const used = new Set();
    const stageHead = (s, prev) => s.stage && (!prev || prev.stage !== s.stage) ? `<div class="small muted" style="margin-top:8px;font-weight:700">${s.stage} · ${esc(STAGES[s.stage])}</div>` : "";
    const rows = arr => arr.map((s, i) => stageHead(s, arr[i - 1]) + shotRow(s)).join("");
    body = groups.map(g => {
      const scs = sceneFor(g.a); scs.forEach(x => used.add(x));
      const st = g.a.status !== "planned" ? ` <span class="chip st-${g.a.status}">${ACT_STATUS[g.a.status]}</span>` : "";
      return `<div style="margin-top:14px"><div style="font-family:var(--display);font-size:18px">${esc(g.a.title)}${st}</div><div class="small muted">${esc(g.a.time || g.a.label || "")}</div>${scs.map(scenePlan).join("")}${rows(g.shots)}</div>`;
    }).join("");
    const left = scenes.filter(x => !used.has(x));
    if (loose.length || left.length) body += `<div style="margin-top:14px"><div style="font-family:var(--display);font-size:18px">${groups.length ? "Other opportunities" : "Filming opportunities"}</div><div class="small muted">Not tied to a planned activity. Film if it happens.</div>${left.map(scenePlan).join("")}${rows(loose)}</div>`;
  }
  return `${dateNav()}
  <div class="small muted">${esc(plan.story || st.theme || "")}</div>
  <div class="btns"><button class="btn" data-act="addFilmShot" data-date="${d}">+ Shot</button><button class="btn sec" data-act="buildSeq" data-date="${d}">Build a sequence</button></div>
  ${banner}
  <section class="card"><div class="card-h"><h2>Shot list</h2><button class="link-btn" data-act="toggleReorder">${ui.reorder ? "Done" : "Reorder"}</button></div>
    <div>${shown.length ? body : `<div class="empty small">No shots for this ${ui.filmAct ? "activity" : "day"} yet.</div>`}</div>
    <div class="hint">Shots follow the sequence stages A–F. Tap the box when captured; open a shot for framing, kit, sound, solo setup and safety.</div></section>
  <section class="card"><div class="card-h"><h2>Sound</h2><button class="link-btn" data-act="soundLib">Sound library</button></div>
    <div class="small">At significant places, record 30–60 seconds of clean, uninterrupted ambience where it's allowed. Don't rely on music.</div></section>
  <div class="small muted">${esc(GENERAL_TIP)}</div>`;
}

/* ---------- Guide: coverage map, destination guides, techniques ---------- */
function placeRuns(id) {
  // Consecutive date ranges spent at a place.
  const dates = tripDates().filter(d => (state.days[d] || {}).place === id), out = [];
  dates.forEach(d => { const last = out[out.length - 1]; if (last && addDays(last[1], 1) === d) last[1] = d; else out.push([d, d]); });
  return out;
}
const runText = r => r[0] === r[1] ? fmtShort(r[0]) : `${fmtShort(r[0])} – ${fmtShort(r[1])}`;
function guideSheet(id) {
  const S = FS(), g = S.guides[id], p = placeById(id), f = F();
  if (!g || !p) return;
  const runs = placeRuns(id), dates = tripDates().filter(d => (state.days[d] || {}).place === id);
  const h = t => `<div class="eyebrow" style="margin-top:4px">${t}</div>`;
  const li = arr => `<ul style="margin:6px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:5px">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const td = 'style="padding:6px 8px;border-top:1px solid var(--line);vertical-align:top"';
  const table = d => { const rows = filmShotsFor(d).sort((a, b) => stageRank(a) - stageRank(b) || a.ord - b.ord); if (!rows.length) return "";
    return `<div class="small" style="font-weight:700;margin-top:8px">${fmtDay(d)}</div><div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><table style="border-collapse:collapse;font-size:13px;min-width:640px">
      <tr>${["", "Shot", "Camera", "Framing", "Movement", "Duration", "Audio", "Purpose"].map(x => `<th style="text-align:left;padding:6px 8px;color:var(--muted)">${x}</th>`).join("")}</tr>
      ${rows.map(s => `<tr><td ${td}>${esc(s.stage || "")}<br>${PRI_DOT[s.pri] || ""}</td><td ${td}><button class="link-btn" style="text-align:left;color:var(--ink);font-weight:600;padding:0" data-act="editFilmShot" data-id="${s.id}">${esc(s.title)}</button>${s.status === "captured" ? " ✓" : ""}</td><td ${td}>${esc(camLabel(s))}</td><td ${td}>${esc(s.frame || "")}</td><td ${td}>${esc(s.move || "")}</td><td ${td}>${esc(durOf(s))}</td><td ${td}>${esc(s.audio || "")}</td><td ${td}>${esc(s.purpose || "")}</td></tr>`).join("")}</table></div>`; };
  const added = new Set(f.interviews.map(i => (i.topic || "").toLowerCase()));
  openSheet(`<div class="sheet-h"><h2>${esc(p.name)}</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">✕</button></div>
    <div class="muted">${runs.map(runText).join(", ")} · ${esc(chapTitle(S.chapterByPlace[id]))} · Priority: ${esc(g.priority)}</div>
    ${S.locations[id] ? `${h("Location direction")}${locHtml(S.locations[id])}` : ""}
    ${h("1. Overview and significance")}<div>${esc(g.overview)}</div><div class="small" style="margin-top:6px">${esc(g.significance)}</div>
    ${h("2. Narrative and emotional themes")}<div class="legend">${g.themes.map(t => `<span class="chip st-proposed">${esc(t)}</span>`).join("")}</div>
    ${h("3. Filming plan by day")}<div>${dates.map(d => { const pl = dayPlan(d), a = actsFor(d);
      return `<button class="stay" data-act="filmGoDay" data-date="${d}"><span><strong>${fmtShort(d)} · ${esc((state.days[d] || {}).title || "")}</strong>
        ${pl.story ? `<div class="small">${esc(pl.story)}</div>` : ""}
        <div class="small muted">${a.length ? esc(a.filter(x => x.cat !== "food" && x.cat !== "admin").map(x => x.title + (x.status !== "planned" ? ` (${ACT_STATUS[x.status].toLowerCase()})` : "")).join(" · ")) : "No fixed plans"}</div>
        ${pl.time ? `<div class="small muted">Filming: ${esc(pl.time)}</div>` : ""}</span><span class="small muted">${plural(filmShotsFor(d).length, "shot")}</span></button>`; }).join("")}</div>
    <div class="small muted">Key visuals: ${esc(g.visuals.join("; "))}</div>
    <details class="fold card" style="box-shadow:none"><summary style="font-size:17px">4. Shot-by-shot tables</summary>
      <div class="hint" style="margin-top:6px">Stage A–F; 🔴 Essential, 🟠 Useful, 🟢 Optional, ⚪ Experience it. Open a shot for kit, lens, frame rate, duration, solo setup and safety. Scroll sideways.</div>${dates.map(table).join("")}</details>
    ${h("5. Solo camera setups")}${li(g.solo)}
    ${h("6. Sound checklist")}<div>${soundList(id)}</div>
    ${h("7. Interviews and encounters")}${g.encounters.map((e, i) => `<div class="card" style="box-shadow:none;border:1px solid var(--line)"><strong>${esc(e.who)}</strong>
      <dl class="kv" style="margin-top:6px"><dt>Before</dt><dd>${esc(e.before)}</dd><dt>During</dt><dd>${esc(e.during)}</dd><dt>After</dt><dd>${esc(e.after)}</dd></dl>
      <div class="small" style="margin-top:6px">${e.qs.map(q => `“${esc(q)}”`).join("<br>")}</div>
      <div class="btns"><button class="btn sec" data-act="addEncounter" data-place="${id}" data-i="${i}">${added.has(e.who.toLowerCase()) ? "Added to People" : "Add to People"}</button></div></div>`).join("")}
    <div class="hint">Consent to film and consent to publish are separate. Some practices and places can't be filmed; ask, and accept no.</div>
    ${h("8. Reflection")}${li(g.reflect.qs)}
    <dl class="kv" style="margin-top:8px"><dt>Piece to camera</dt><dd>${esc(g.reflect.ptc)}</dd><dt>Deeper</dt><dd>${esc(g.reflect.deep)}</dd><dt>Wilderness psychotherapy</dt><dd>${esc(g.reflect.wp)}</dd><dt>Challenge</dt><dd>${esc(g.reflect.challenge)}</dd>
      <dt>Say on location</dt><dd>${esc(g.reflect.now)}</dd><dt>Save for later</dt><dd>${esc(g.reflect.later)}</dd></dl>
    ${h("9. Editing sequence")}<dl class="kv"><dt>Opening</dt><dd>${esc(g.edit.open)}</dd><dt>Development</dt><dd>${esc(g.edit.dev)}</dd><dt>Emotional centre</dt><dd>${esc(g.edit.centre)}</dd><dt>Ending</dt><dd>${esc(g.edit.end)}</dd><dt>Transition</dt><dd>${esc(g.edit.trans)}</dd></dl>
    ${h("10. Daily checklists")}<div class="small">Each day's must-capture shots, sound, story, reflection and missing coverage are on the Filming Today screen.</div>
    <div class="btns">${dates.slice(0, 6).map(d => `<button class="btn sec" data-act="filmGoDay" data-date="${d}">${fmtShort(d)}</button>`).join("")}</div>`);
}

/* ---------- Forms ---------- */
function filmShotForm(s, date) {
  const isNew = !s;
  s = s || { date: date || filmDate(), title: "", desc: "", loc: "", when: "", cam: "x4", cat: "medium", purpose: "", pri: "n", status: "planned", notes: "", actId: ui.filmAct || "", chapter: storyFor(date || filmDate()).chapter,
    stage: "D", frame: "", move: "", audio: "", kit: "", solo: "y", safety: "", motif: "" };
  const acts = actsFor(s.date);
  const tip = TIPS[s.tip || (FILM_CATS[s.cat] || {}).tip] || null;
  const a = actById(s.actId), p = placeOf(s.date);
  form({ title: isNew ? "Add shot" : "Edit shot", fields: [
    { k: "title", label: "Shot", value: s.title, required: true },
    { k: "desc", label: "Description", type: "textarea", value: s.desc, rows: 2 },
    { k: "pri", label: "Label", type: "select", options: opts(SHOT_PRI, s.pri), half: true }, { k: "status", label: "Status", type: "select", options: opts(SHOT_STATUS, s.status), half: true },
    { k: "stage", label: "Sequence stage", type: "select", options: `<option value="">Not set</option>` + Object.entries(STAGES).map(([k, v]) => `<option value="${k}" ${s.stage === k ? "selected" : ""}>${k}. ${esc(v)}</option>`).join("") },
    { k: "frame", label: "Framing", value: s.frame || "", half: true, placeholder: "e.g. Wide" }, { k: "move", label: "Camera movement", value: s.move || "", half: true, placeholder: "e.g. Static" },
    { k: "cat", label: "Shot type", type: "select", options: opts(Object.fromEntries(Object.entries(FILM_CATS).map(([k, v]) => [k, v.name])), s.cat), half: true },
    { k: "cam", label: "Camera", type: "select", options: opts(CAMS, s.cam), half: true },
    { k: "audio", label: "Audio", value: s.audio || "", placeholder: "e.g. Clean 60s ambience" },
    { k: "kit", label: "Position · lens · frame rate · length", value: s.kit || "", placeholder: "e.g. Chest height · 0.5× · 25fps · 15s" },
    { k: "solo", label: "Filming alone?", type: "select", options: opts(SOLO, s.solo || "y"), half: true },
    { k: "motif", label: "Motif", type: "select", options: `<option value="">None</option>` + Object.entries(MOTIFS()).map(([k, n]) => `<option value="${k}" ${s.motif === k ? "selected" : ""}>${esc(n)}</option>`).join(""), half: true },
    { k: "safety", label: "Safety and practicalities", type: "textarea", value: s.safety || "", rows: 2 },
    { k: "when", label: "Time of day", value: s.when, half: true, placeholder: "e.g. Sunrise" }, { k: "loc", label: "Location", value: s.loc, half: true, placeholder: p ? p.name : "" },
    { k: "date", label: "Day", type: "select", options: dateOpts(s.date), half: true }, { k: "chapter", label: "Chapter", type: "select", options: chapterOpts(s.chapter), half: true },
    { k: "actId", label: "Linked activity", type: "select", options: `<option value="">None</option>` + acts.map(x => `<option value="${x.id}" ${x.id === s.actId ? "selected" : ""}>${esc((x.time || x.label || "") + " " + x.title)}</option>`).join(""), hint: "Activities on this shot's day. Change the day and save first to link one on another day." },
    { k: "purpose", label: "Editing purpose", value: s.purpose, placeholder: (FILM_CATS[s.cat] || {}).purpose },
    { k: "notes", label: "Notes", type: "textarea", value: s.notes, rows: 2 },
  ], onSave: v => {
    v.chapter = +v.chapter || "";
    if (v.date !== s.date && v.actId && (actById(v.actId) || {}).date !== v.date) v.actId = "";
    if (!v.purpose) v.purpose = (FILM_CATS[v.cat] || {}).purpose || "";
    if (isNew) F().shots.push({ id: uid(), ord: Date.now(), tip: "", ...v }); else Object.assign(s, v);
    toast(isNew ? "Shot added" : "Shot saved");
  }, onDelete: isNew ? null : () => { F().shots = F().shots.filter(x => x !== s); } });
  const extra = [];
  if (a || p) extra.push(`<div class="note-box">${a ? `${icon("itin")} <strong>${esc(a.title)}</strong> · ${esc([a.time || a.label, a.loc].filter(Boolean).join(" · "))}<br>` : ""}${p ? `${icon("pin")} ${esc(p.name)} · ${fmtDay(s.date)}` : ""}
    <div><button type="button" class="link-btn" data-act="openDay" data-date="${s.date}">Open in itinerary</button></div></div>`);
  if (!isNew && (s.frame || s.kit)) extra.push(`<div class="card" style="box-shadow:none;border:1px solid var(--line)"><dl class="kv">
    ${s.stage ? `<dt>Stage</dt><dd>${s.stage}. ${esc(STAGES[s.stage] || "")}</dd>` : ""}<dt>Framing</dt><dd>${esc([s.frame, s.move].filter(Boolean).join(" · "))}</dd><dt>Camera</dt><dd>${esc(camLabel(s))}</dd>
    ${durOf(s) ? `<dt>Duration</dt><dd>${esc(durOf(s))}</dd>` : ""}${askFirst(s) ? `<dt>Consent</dt><dd><strong>ASK FIRST</strong></dd>` : ""}${s.kit ? `<dt>Setup</dt><dd>${esc(s.kit)}</dd>` : ""}${s.audio ? `<dt>Audio</dt><dd>${esc(s.audio)}</dd>` : ""}${s.purpose ? `<dt>Purpose</dt><dd>${esc(s.purpose)}</dd>` : ""}
    <dt>Solo</dt><dd>${esc(SOLO[s.solo] || SOLO.y)}</dd>${s.safety ? `<dt>Safety</dt><dd>${esc(s.safety)}</dd>` : ""}</dl></div>`);
  if (tip) extra.push(`<details class="fold card" style="box-shadow:none"><summary style="font-size:17px">How to capture</summary><dl class="kv" style="margin-top:10px">
    <dt>Camera</dt><dd>${esc(tip.cam)}</dd>${tip.audio ? `<dt>Audio</dt><dd>${esc(tip.audio)}</dd>` : ""}<dt>Capture</dt><dd>${esc(tip.capture)}</dd><dt>In the edit</dt><dd>${esc(tip.edit)}</dd>${tip.safety ? `<dt>Safety</dt><dd>${esc(tip.safety)}</dd>` : ""}</dl></details>`);
  $("f").querySelector(".field").insertAdjacentHTML("beforebegin", extra.join(""));
}
function momentForm(m, date) {
  const isNew = !m, d = date || filmDate();
  m = m || { date: inTrip(todayISO()) ? todayISO() : d, place: "", title: "", what: "", why: "", footage: "", theme: "", chapter: "", position: "unsure" };
  if (isNew) { m.place = (placeOf(m.date) || {}).id || ""; m.chapter = storyFor(m.date).chapter; }
  form({ title: isNew ? "Story moment" : "Edit story moment", saveLabel: isNew ? "Save moment" : "Save", fields: [
    { k: "title", label: "Short title", value: m.title, required: true, placeholder: "e.g. The chai seller who laughed at my helmet" },
    { k: "kind", label: "What kind of moment", type: "select", options: `<option value="">Not sure</option>` + FS().unexpected.map(x => `<option ${m.kind === x ? "selected" : ""}>${esc(x)}</option>`).join("") },
    { k: "what", label: "What happened", type: "textarea", value: m.what, rows: 3 },
    { k: "why", label: "Why it matters", type: "textarea", value: m.why, rows: 2 },
    { k: "date", label: "Date", type: "select", options: dateOpts(m.date), half: true }, { k: "place", label: "Location", type: "select", options: placeOpts(m.place, "Not set"), half: true },
    { k: "footage", label: "Related footage or filename", value: m.footage, placeholder: "e.g. VID_20261216_1432, card 2" },
    { k: "theme", label: "Story theme", type: "select", options: themeOpts(m.theme), half: true }, { k: "chapter", label: "Chapter", type: "select", options: chapterOpts(m.chapter), half: true },
    { k: "position", label: "Possible place in the film", type: "select", options: opts(MOMENT_POS, m.position) }, { k: "tags", label: "Story tags", value: m.tags || "" },
  ], onSave: v => { v.chapter = +v.chapter || ""; if (isNew) F().moments.push({ id: uid(), created: Date.now(), ...v }); else Object.assign(m, v); toast(isNew ? "Moment saved" : "Saved"); },
    onDelete: isNew ? null : () => { F().moments = F().moments.filter(x => x !== m); } });
  chipField("tags", FS().tags);
}
function reflectionForm(r, date) {
  const isNew = !r, d = date || filmDate();
  r = r || { date: d, q: "", text: "", vo: false, theme: "", chapter: storyFor(d).chapter };
  form({ title: isNew ? "Piece to camera or reflection" : "Edit reflection", fields: [
    { k: "type", label: "Type", type: "select", options: opts(PTC_TYPES(), r.type || "immediate") },
    { k: "q", label: "Question (optional)", value: r.q },
    { k: "text", label: "Reflection", type: "textarea", value: r.text, rows: 5, required: true, hint: "Type, or paste a voice-note transcript." },
    { k: "date", label: "Date", type: "select", options: dateOpts(r.date), half: true }, { k: "theme", label: "Story theme", type: "select", options: themeOpts(r.theme), half: true },
    { k: "chapter", label: "Chapter", type: "select", options: chapterOpts(r.chapter) },
    { k: "tags", label: "Story tags", value: r.tags || "" }, { k: "vo", label: "Useful for voiceover", type: "toggle", value: r.vo },
  ], onSave: v => { v.chapter = +v.chapter || ""; if (isNew) F().reflections.push({ id: uid(), created: Date.now(), place: (placeOf(v.date) || {}).id || "", ...v }); else Object.assign(r, v, { place: (placeOf(v.date) || {}).id || "" }); },
    onDelete: isNew ? null : () => { F().reflections = F().reflections.filter(x => x !== r); } });
  chipField("tags", FS().tags);
}
function reelForm(r) {
  const isNew = !r; r = r || { place: (placeOf(filmDate()) || {}).id || "", title: "", hook: "", clips: "", vo: "", duration: 45, status: "idea" };
  form({ title: isNew ? "Reel idea" : "Edit reel", fields: [
    { k: "title", label: "Idea", value: r.title, required: true }, { k: "hook", label: "Hook (first line or image)", value: r.hook },
    { k: "clips", label: "Clips (3–6, one per line)", type: "textarea", value: r.clips, rows: 4 }, { k: "vo", label: "Voiceover angle (optional)", value: r.vo },
    { k: "place", label: "Location", type: "select", options: placeOpts(r.place, "Any"), half: true }, { k: "duration", label: "Length (seconds)", type: "number", value: r.duration, half: true },
    { k: "status", label: "Status", type: "select", options: opts(REEL_STATUS, r.status) },
  ], onSave: v => { v.duration = Math.min(90, Math.max(5, parseInt(v.duration, 10) || 45)); if (isNew) F().reels.push({ id: uid(), ...v }); else Object.assign(r, v); },
    onDelete: isNew ? null : () => { F().reels = F().reels.filter(x => x !== r); } });
}
function seqBuilder(date) {
  const f = F();
  let d = date || filmDate();
  const seqOpts = () => f.sequences.map((q, i) => `<option value="${i}">${esc(q.name)}</option>`).join("");
  const actOpts = dd => `<option value="">No activity</option>` + actsFor(dd).map(a => `<option value="${a.id}">${esc((a.time || a.label || "") + " " + a.title)}</option>`).join("");
  openSheet(`<div class="sheet-h"><h2>Build a sequence</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">✕</button></div>
    <div class="hint">Plan sequences, not isolated shots: where are we, what's happening, who's involved, what it feels like, what changes, what it means, how we leave.</div>
    <div class="field"><label for="sq-t">Type of experience</label><select id="sq-t">${seqOpts()}</select></div>
    <div class="fields2"><div class="field"><label for="sq-d">Day</label><select id="sq-d">${dateOpts(d)}</select></div>
      <div class="field"><label for="sq-a">Activity</label><select id="sq-a">${actOpts(d)}</select></div></div>
    <div id="sq-steps"></div>
    <div class="btns"><button class="btn" id="sq-add">Add to shot list</button><button class="btn sec" data-act="editSeqs">Edit templates</button></div>`, s => {
    const steps = () => { const q = f.sequences[+s.querySelector("#sq-t").value]; s.querySelector("#sq-steps").innerHTML = q ? `<ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:4px">${q.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""; };
    s.querySelector("#sq-t").addEventListener("change", steps);
    s.querySelector("#sq-d").addEventListener("change", ev => { d = ev.target.value; s.querySelector("#sq-a").innerHTML = actOpts(d); });
    s.querySelector("#sq-add").addEventListener("click", () => {
      const q = f.sequences[+s.querySelector("#sq-t").value]; if (!q) return;
      const actId = s.querySelector("#sq-a").value, ch = storyFor(d).chapter;
      q.steps.forEach((x, i) => { const m = /^([A-F]):\s*(.+)$/.exec(x), title = m ? m[2] : x, cat = guessCat(title);
        f.shots.push({ id: uid(), date: d, title, desc: `${q.name} sequence`, loc: "", when: "", cam: /gopro/i.test(title) ? "gopro" : /osmo/i.test(title) ? "osmo" : cat === "interview" || cat === "sound" ? "mic" : cat === "detail" || /close/i.test(title) ? "osmo" : "x4",
        cat, purpose: FILM_CATS[cat].purpose, pri: "n", status: "planned", notes: "", actId, chapter: ch, ord: Date.now() + i, tip: "", stage: m ? m[1] : "", solo: "y" }); });
      closeSheet(); ui.film = "shots"; ui.filmDate = d; ui.filmAct = actId; save(); render(); toast(`Added ${q.steps.length} shots`);
    });
    steps();
  });
}
function guessCat(t) {
  const x = t.toLowerCase();
  if (/360|immersive|pov|riding shot/.test(x)) return "pov"; if (/establishing/.test(x)) return "establishing"; if (/sound|ambience|room tone|music/.test(x)) return "sound";
  if (/interview|conversation|audio check/.test(x)) return "interview"; if (/reflection|reaction/.test(x)) return "reflection"; if (/close|detail|hands|feet/.test(x)) return "detail";
  if (/arriv|leaving|walking out|finish|closing|transition/.test(x)) return "transition"; if (/guide|person|group|meeting|people/.test(x)) return "people";
  if (/wide/.test(x)) return "wide"; if (/walk|follow|setting off|starting/.test(x)) return "movement"; return "medium";
}
function seqTemplates() {
  const f = F();
  openSheet(`<div class="sheet-h"><h2>Sequence templates</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">✕</button></div>
    <div class="choice-list">${f.sequences.map(q => `<button class="choice" data-act="editSeq" data-id="${q.id}">${esc(q.name)} <span class="muted small" style="margin-left:auto">${q.steps.length} steps</span></button>`).join("")}</div>
    <button class="btn sec" data-act="editSeq">+ New template</button>`);
}
function seqForm(q) {
  const isNew = !q; q = q || { name: "", steps: [] };
  form({ title: isNew ? "New template" : "Edit template", fields: [{ k: "name", label: "Name", value: q.name, required: true },
    { k: "steps", label: "Steps (one per line)", type: "textarea", value: q.steps.join("\n"), rows: 10, required: true }],
    onSave: v => { const steps = v.steps.split("\n").map(x => x.trim()).filter(Boolean); if (isNew) F().sequences.push({ id: uid(), name: v.name, steps }); else Object.assign(q, { name: v.name, steps }); },
    onDelete: isNew ? null : () => { F().sequences = F().sequences.filter(x => x !== q); } });
}
function soundLib() {
  const f = F(), d = filmDate();
  const html = () => `<div class="sheet-h"><h2>Sound library</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">✕</button></div>
    <div class="hint">Aim for 30–60 seconds of clean ambience at significant places. Not everywhere permits recording.</div>
    <div>${f.sounds.map(x => `<div class="shot ${x.done ? "done" : ""}"><button class="check ${x.done ? "on" : ""}" data-act="soundTick" data-id="${x.id}" aria-label="Toggle ${esc(x.name)}">${icon("tick")}</button>
      <span class="t">${esc(x.name)}${x.done && x.date ? `<div class="small muted">${fmtShort(x.date)}${x.place && placeById(x.place) ? " · " + esc(placeById(x.place).name) : ""}</div>` : ""}</span><span></span></div>`).join("")}</div>
    <div class="row"><input id="snd-new" placeholder="Add a sound" style="flex:1;min-width:0;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:12px;font-size:16px"><button class="btn sec" data-act="soundAdd">Add</button></div>
    <details class="fold card" style="box-shadow:none"><summary style="font-size:17px">Interview audio check</summary><ul style="margin:10px 0 0;padding-left:20px">${AUDIO_CHECK.map(a => `<li>${esc(a)}</li>`).join("")}</ul></details>`;
  openSheet(html());
  soundLib.refresh = () => { $("sheet").innerHTML = html(); };
  soundLib.date = d;
}

/* ---------- Exports ---------- */
function filmCsv(kind) {
  const q = v => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const f = F(), pn = id => (placeById(id) || {}).name || "";
  let rows;
  if (kind === "shots") rows = [["Date", "Day", "Location", "Activity", "Stage", "Shot", "Description", "Framing", "Movement", "Camera", "Setup (position · lens · fps · length)", "Audio", "Editing purpose", "Label", "Solo", "Safety", "Motif", "Status", "Chapter", "Notes"],
    ...[...f.shots].sort((a, b) => a.date.localeCompare(b.date) || stageRank(a) - stageRank(b) || a.ord - b.ord).map(s => [s.date, dayNum(s.date), s.loc || pn((placeOf(s.date) || {}).id), (actById(s.actId) || {}).title || "",
      s.stage ? `${s.stage}. ${STAGES[s.stage]}` : "", s.title, s.desc, s.frame || (FILM_CATS[s.cat] || {}).name, s.move, CAMS[s.cam], s.kit, s.audio, s.purpose, SHOT_PRI[s.pri], SOLO[s.solo] || "", s.safety, MOTIFS()[s.motif] || "", SHOT_STATUS[s.status], s.chapter, s.notes])];
  else if (kind === "footage") rows = [["Date", "Location", "Activity", "Camera", "Reference", "Description", "Shots captured", "Audio captured", "Interviews", "Strong moments", "Audio notes", "Tags", "Person", "Consent", "Quality", "Hero", "Kinds", "Missing footage", "Editing connections", "Voiceover ideas", "Backup", "Reviewed", "Documentary", "Reels"],
    ...[...f.footage].sort((a, b) => a.date.localeCompare(b.date)).map(e => [e.date, pn(e.place), e.act, CAMS[e.cam], e.ref, e.desc, e.shotsCap, e.audioCap, e.ivDone, e.best, e.audio, e.tags || e.themes, e.person, CONSENT_ST[e.consent] || "", QUALITY[e.quality] || "", e.hero ? "Yes" : "", e.kinds, e.missing, e.links, e.voIdeas, BACKUP[e.backup], e.reviewed ? "Yes" : "No", e.useDoc ? "Yes" : "No", e.useReels ? "Yes" : "No"])];
  else rows = [["Type", "Date", "Location", "Title / question", "Text", "Why it matters", "Theme", "Chapter", "Voiceover", "Footage", "Tags"],
    ...f.reflections.map(r => ["Reflection", r.date, pn(r.place), r.q, r.text, "", r.theme, r.chapter, r.vo ? "Yes" : "No", "", r.tags]),
    ...f.moments.map(m => ["Story moment", m.date, pn(m.place), m.title, m.what, m.why, m.theme, m.chapter, "", m.footage, m.tags]),
    ...f.journal.map(j => ["Journal", j.date, pn(j.place), "", [["What happened", j.what], ["Felt", j.felt], ["Learned", j.learned], ["People", j.people], ["Quotes", j.quotes], ["Visual", j.visual], ["Unanswered", j.unanswered], ["Follow up", j.followup]].filter(x => x[1]).map(x => x.join(": ")).join("\n"), "", "", "", "", "", j.tags])];
  download(`india-film-${kind}-${realToday()}.csv`, rows.map(r => r.map(q).join(",")).join("\r\n") + "\r\n", "text/csv");
}

/* ---------- Actions ---------- */
Object.assign(actions, {
  filmTab: el => { closeSheet(); ui.film = el.dataset.tab; if (ui.view !== "filming") ui.view = "filming"; render(); window.scrollTo(0, 0); },
  filmStep: el => { const d = addDays(filmDate(), +el.dataset.n); if (inTrip(d)) { ui.filmDate = d; ui.filmAct = ""; render(); } },
  shotCycle: el => { const s = F().shots.find(x => x.id === el.dataset.id); if (s) { s.status = s.status === "captured" ? "planned" : "captured"; save(); render(); } },
  editFilmShot: el => { closeSheet(); filmShotForm(F().shots.find(x => x.id === el.dataset.id)); },
  addFilmShot: el => { closeSheet(); filmShotForm(null, el.dataset.date); },
  addShot: el => { closeSheet(); filmShotForm(null, el.dataset.date); },
  toggleReorder: () => { ui.reorder = !ui.reorder; render(); },
  shotMove: el => {
    const list = filmShotsFor(filmDate()), i = list.findIndex(x => x.id === el.dataset.id), j = i + +el.dataset.n;
    if (i < 0 || j < 0 || j >= list.length) return;
    list.forEach((s, k) => { s.ord = k; }); [list[i].ord, list[j].ord] = [list[j].ord, list[i].ord]; save(); render();
  },
  filmActClear: () => { ui.filmAct = ""; render(); },
  addMoment: el => { closeSheet(); momentForm(null, el.dataset.date); },
  editMoment: el => { closeSheet(); momentForm(F().moments.find(x => x.id === el.dataset.id)); },
  addReflection: el => { closeSheet(); reflectionForm(null, el.dataset.date); },
  editReflection: el => { closeSheet(); reflectionForm(F().reflections.find(x => x.id === el.dataset.id)); },
  saveR60: el => {
    const t = $("r60"); if (!t || !t.value.trim()) { toast("Write something first"); return; }
    const d = el.dataset.date;
    F().reflections.push({ id: uid(), date: d, place: (placeOf(d) || {}).id || "", q: el.dataset.q, text: t.value.trim(), type: "journal", vo: false, theme: "", chapter: storyFor(d).chapter, created: Date.now() });
    save(); render(); toast("Reflection saved");
  },
  r60next: () => { ui.r60i = (ui.r60i || 0) + 1; render(); },
  r60pick: el => { ui.r60i = +el.dataset.i; render(); window.scrollTo(0, 0); },
  voOnly: () => { ui.voOnly = !ui.voOnly; render(); },
  addInterview: el => { closeSheet(); interviewForm(null, el.dataset.date); },
  editInterview: el => { closeSheet(); interviewForm(F().interviews.find(x => x.id === el.dataset.id)); },
  addFootage: el => { closeSheet(); footageForm(null, el.dataset.date); },
  editFootage: el => { closeSheet(); footageForm(F().footage.find(x => x.id === el.dataset.id)); },
  addReel: () => reelForm(),
  editReel: el => reelForm(F().reels.find(x => x.id === el.dataset.id)),
  chapter: el => chapterSheet(+el.dataset.n),
  buildSeq: el => seqBuilder(el.dataset.date),
  editSeqs: () => seqTemplates(),
  editSeq: el => { closeSheet(); seqForm(F().sequences.find(x => x.id === el.dataset.id)); },
  soundLib: () => soundLib(),
  soundTick: el => { const x = F().sounds.find(s => s.id === el.dataset.id); if (x) { x.done = !x.done; x.date = x.done ? (inTrip(todayISO()) ? todayISO() : soundLib.date) : ""; x.place = x.done ? (placeOf(x.date) || {}).id || "" : ""; save(); soundLib.refresh(); } },
  soundAdd: () => { const i = $("snd-new"); if (i && i.value.trim()) { F().sounds.push({ id: uid(), name: i.value.trim(), done: false, date: "", place: "", notes: "" }); save(); soundLib.refresh(); } },
  filmJson: () => download(`india-film-${realToday()}.json`, JSON.stringify(F(), null, 2), "application/json"),
  filmCsv: el => filmCsv(el.dataset.kind),
  guide: el => { closeSheet(); guideSheet(el.dataset.place); },
  filmGoDay: el => { closeSheet(); go("filming", { film: "today", filmDate: el.dataset.date, filmAct: "" }); },
  missTick: el => { const f = F(), d = el.dataset.date, i = el.dataset.i; f.checks = f.checks || {}; f.checks[d] = f.checks[d] || {}; f.checks[d][i] = !f.checks[d][i]; save(); render(); },
  addEncounter: el => {
    const S0 = FS(), g = S0.guides[el.dataset.place], e = g && g.encounters[+el.dataset.i]; if (!e) return;
    closeSheet();
    const iv = F().interviews.find(x => (x.topic || "").toLowerCase() === e.who.toLowerCase());
    if (iv) { interviewForm(iv); return; }
    const d = placeRuns(el.dataset.place).map(r => r[0])[0] || "";
    const nv = { id: uid(), name: e.who, role: "", place: el.dataset.place, date: d, topic: e.who, questions: e.qs.map(q => "• " + q).join("\n"), rec: "planned",
      notes: `Before: ${e.before}\nDuring: ${e.during}\nAfter: ${e.after}`, followups: "", insights: "", relevance: "", theme: "", chapter: S0.chapterByPlace[el.dataset.place] || "" };
    F().interviews.push(nv); save(); interviewForm(nv); toast("Added to People");
  },
  filmPlan: el => { closeSheet(); go("filming", { film: "shots", filmDate: el.dataset.date, filmAct: el.dataset.act2 || "" }); },
});
// The editing-style reference saves as you type.
document.addEventListener("input", ev => { if (ev.target.id === "edit-style" && state && state.film) { state.film.editStyle = ev.target.value; save(); } });

/* ============================================================
   Director layer: daily briefing, the film so far, rides, interviews, journal, footage log, checks.
   ============================================================ */
const lc1 = t => t[0].toLowerCase() + t.slice(1);
const H2 = t => `<h2 style="font-family:var(--display);font-size:20px">${t}</h2>`;
const BOX = 'style="width:100%;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:12px;font-size:16px"';
const ul = arr => `<ul style="margin:8px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:6px">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const fold = (title, body) => `<section class="card"><details class="fold"><summary>${title}</summary><div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">${body}</div></details></section>`;
const kv = rows => `<dl class="kv">${rows.filter(r => r[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
const named = rows => rows.map(([t, h]) => `<div><strong>${esc(t)}</strong><div class="small">${esc(h)}</div></div>`).join("");
const tagsOf = x => String(x.tags || "").split(",").filter(Boolean);
const tagChips = x => tagsOf(x).length ? `<div class="legend" style="margin-top:4px">${tagsOf(x).map(t => `<span class="chip st-proposed">${esc(t)}</span>`).join("")}</div>` : "";
const PTC_TYPES = () => Object.fromEntries(FS().ptc.map(p => [p[0], p[1]]));
const CONSENT_ST = { none: "No identifiable people", unsure: "Not asked yet", film: "Agreed to filming only", publish: "Agreed to publishing", no: "Declined: don't use" };
const QUALITY = { good: "Good", ok: "Usable", poor: "Poor" };

// Turns a text field into tap-to-choose chips, stored as a comma-separated list.
function chipField(k, list) {
  const inp = $("f_" + k); if (!inp) return;
  inp.type = "hidden";
  const on = new Set(inp.value.split(",").filter(Boolean)), box = document.createElement("div");
  box.className = "legend";
  list.forEach(x => {
    const [v, l] = Array.isArray(x) ? x : [x, x], b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = l; b.style.cssText = "border:1px solid var(--line);min-height:38px;cursor:pointer";
    const paint = () => { b.setAttribute("aria-pressed", on.has(v)); b.style.background = on.has(v) ? "var(--good-soft)" : "transparent"; b.style.color = on.has(v) ? "var(--good)" : "var(--muted)"; };
    b.addEventListener("click", () => { if (on.has(v)) on.delete(v); else on.add(v); inp.value = [...on].join(","); paint(); });
    paint(); box.appendChild(b);
  });
  inp.after(box);
}
// Tucks every field from this one onward under a "More" heading.
function foldFrom(k, label, open) {
  const el = $("f_" + k); if (!el) return;
  let n = el.closest(".fields2") || el.closest(".field") || el.closest(".toggle-row");
  const d = document.createElement("details"); d.className = "fold card"; d.style.boxShadow = "none"; d.open = !!open;
  d.innerHTML = `<summary style="font-size:17px">${esc(label)}</summary><div style="display:flex;flex-direction:column;gap:14px;margin-top:12px"></div>`;
  n.before(d);
  while (n && n.id !== "f-err") { const nx = n.nextElementSibling; d.lastElementChild.appendChild(n); n = nx; }
}

/* ---------- Upgrade to the director layer (v3) ---------- */
function directorUpgrade(s) {
  const F0 = FS(), f = s.film, MAP = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 9, 6: 10 };
  const byDate = d => F0.chapterByDate[d] || F0.chapterByPlace[(s.days[d] || {}).place];
  const oldDef = d => ((f.dayStory || {})[d] || (f.placeStory || {})[(s.days[d] || {}).place] || {}).chapter;
  const items = [...(f.shots || []), ...f.moments, ...f.reflections, ...f.interviews];
  const next = new Map(items.map(x => [x, !x.date || (x.chapter && +x.chapter !== +oldDef(x.date)) ? MAP[+x.chapter] || "" : byDate(x.date) || MAP[+x.chapter] || ""]));
  filmUpgrade(s);
  f.shots.forEach(x => { x.chapter = next.has(x) ? next.get(x) : byDate(x.date) || ""; });
  [...f.moments, ...f.reflections, ...f.interviews].forEach(x => { x.chapter = next.get(x); });
  const notes = f.chapterNotes || {}, moved = {};
  Object.entries(notes).forEach(([n, t]) => { if (t) { const k = MAP[n] || n; moved[k] = moved[k] ? moved[k] + "\n\n" + t : t; } });
  f.chapterNotes = moved;
  f.chapters = F0.hypothesis.map(c => ({ ...c, question: c.q }));
  f.journal = f.journal || []; f.voice = f.voice || []; f.tally = f.tally || { motifs: {}, cont: {} }; f.soundTicks = f.soundTicks || {}; f.health = f.health || [];
  f.v = 3;
}
function chOf(date) {
  const S = FS(), n = S.chapterByDate[date] || S.chapterByPlace[(state.days[date] || {}).place];
  return state.film.chapters.some(c => c.n === n) ? n : "";
}
const chapTitle = n => (F().chapters.find(c => c.n === +n) || {}).title || "No chapter";
const directorFor = date => FS().director[date] || null;
const ASK_RE = /\bask\b|consent|permission|permitted|if they agree|if offered|if welcome|if willing|identifiable/i;
const askFirst = s => s.cat === "interview" || ASK_RE.test([s.title, s.desc, s.safety].join(" "));
// v4: the Insta360 became the main camera. Updates planned shots you haven't touched; captured, noted and added shots stay as they are.
function cameraUpgrade(s) {
  const seed = new Map(FS().shots.map(t => [t[0] + "|" + t[3], t]));
  s.film.shots.forEach(x => {
    const t = seed.get(x.date + "|" + x.title);
    if (t && x.status === "planned" && !x.notes && (x.ord || 0) < 1e6) Object.assign(x, { cam: t[6], audio: t[7], kit: t[9], safety: t[12] });
  });
  const F = FS().sequences; s.film.sequences.forEach(q => { const n = F.find(y => y.name === q.name); if (n && q.steps.some(x => /iPhone tripod/.test(x))) q.steps = [...n.steps]; });
  s.film.v = 4;
}
const camLabel = s => s.cam === "iphone" && /static|timelapse/i.test(s.move || "") ? "iPhone on tripod" : s.cam === "x4" && /static/i.test(s.move || "") && /single lens/.test(s.kit || "") ? "Insta360 (single lens)" : CAMS[s.cam] || "";
const durOf = s => s.kit && s.kit.includes("·") ? s.kit.split("·").pop().trim() : "";

/* ---------- What you have: kinds, themes, gaps ---------- */
function kindOf(s) {
  const t = s.title.toLowerCase(), fr = (s.frame || "").toLowerCase();
  if (s.cam === "gopro" && /mounted/i.test(s.move || "")) return "pov";
  if (s.cat === "sound") return "sound"; if (s.cat === "interview") return "conversation"; if (s.cat === "reflection") return "reflection";
  if (/sunset|silhouett/.test(t)) return "sunset"; if (/tea (hills|pluckers)/.test(t)) return "teawide"; if (/beach|waves|surf/.test(t)) return "beach";
  if (s.stage === "F" || s.cat === "transition") return "transition"; if (/falls|waterfall|stream|river/.test(t) && !s.motif.includes("hand")) return "waterfall";
  if (s.motif === "hands") return "hands"; if (s.motif === "faces") return "faces"; if (s.motif === "solitude" || s.motif === "feet") return "me";
  if (/wide/.test(fr)) return "wide"; if (/close/.test(fr)) return "detail"; return "interaction";
}
function kindCounts() {
  const out = Object.fromEntries(Object.keys(FS().kinds).map(k => [k, 0])), f = F();
  f.shots.filter(s => s.status === "captured").forEach(s => { out[kindOf({ motif: "", ...s })]++; });
  f.footage.forEach(e => String(e.kinds || "").split(",").filter(Boolean).forEach(k => { if (k in out) out[k] += Math.max(1, parseInt(e.clips, 10) || 1); }));
  return out;
}
const enoughOf = k => kindCounts()[k] >= FS().kinds[k][1];
function tagCounts() {
  const f = F(), out = Object.fromEntries(FS().tags.map(t => [t, 0]));
  [...f.footage, ...f.journal, ...f.interviews, ...f.moments, ...f.reflections].forEach(x => tagsOf(x).forEach(t => { if (t in out) out[t]++; }));
  return out;
}
function enoughHtml() {
  const c = kindCounts(), K = FS().kinds, full = Object.keys(K).filter(k => c[k] >= K[k][1]);
  const want = FS().wantKinds.filter(k => !full.includes(k)).sort((a, b) => c[a] / K[a][1] - c[b] / K[b][1]).slice(0, 4);
  return (full.length ? `<div class="warn-box"><strong>You have enough of this:</strong> ${full.map(k => esc(lc1(K[k][0]))).join(", ")}.</div>` : "")
    + `<div class="small">${full.length ? "Look for" : "Most useful next"}: <strong>${want.map(k => esc(lc1(K[k][0]))).join(", ")}</strong>.</div>`;
}
function healthReport() {
  const f = F(), S = FS(), c = kindCounts(), total = Object.values(c).reduce((a, b) => a + b, 0), pct = ks => total ? ks.reduce((a, k) => a + c[k], 0) / total : 0;
  const today = todayISO(), past = tripDates().filter(d => d <= today), cap = f.shots.filter(s => s.status === "captured");
  const seen = [...new Set(past.map(d => (state.days[d] || {}).place).filter(Boolean))];
  const name = id => (placeById(id) || {}).name || id;
  const at = (id, test) => cap.some(s => (state.days[s.date] || {}).place === id && test(s));
  const strong = Object.keys(c).filter(k => c[k] >= Math.max(3, S.kinds[k][1] * .6)).map(k => `${S.kinds[k][0]} (${c[k]})`);
  const weak = total ? S.wantKinds.filter(k => c[k] > 0 && c[k] < S.kinds[k][1] * .2).map(k => `${S.kinds[k][0]} (${c[k]})`) : [];
  const missing = S.wantKinds.filter(k => !c[k]).map(k => S.kinds[k][0]);
  const tc = tagCounts(), themes = Object.entries(tc).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => `${t} (${n})`);
  const people = [...f.interviews.filter(i => i.followups || i.aBroll).map(i => i.name), ...f.journal.filter(j => j.followup).map(j => j.followup)];
  const qs = f.journal.filter(j => j.unanswered).slice(-4).map(j => j.unanswered);
  const flags = [];
  if (total >= 15) Object.keys(c).filter(k => c[k] / total > .35).forEach(k => flags.push(`Too much of one kind: ${lc1(S.kinds[k][0])} is ${Math.round(c[k] / total * 100)}% of what you've logged.`));
  if (total >= 8) {
    if (pct(["faces", "conversation", "interaction", "hands"]) < .25) flags.push("Not enough human footage.");
    if (pct(["me", "reflection"]) < .08) flags.push("Not enough of you.");
    if (pct(["me", "reflection"]) > .4) flags.push("Too much of you. Turn the camera around.");
  }
  const contD = k => (f.tally.cont[k] || []);
  const noTrans = past.filter(d => S.transitions[d] && !cap.some(s => s.date === d && (s.stage === "F" || s.motif === "roads")) && !["leaving", "arriving"].some(k => contD(k).includes(d)));
  if (noTrans.length) flags.push(`Missing transitions: ${noTrans.map(fmtShort).join(", ")}.`);
  const noAudio = seen.filter(id => !at(id, s => s.cat === "sound") && !Object.keys(f.soundTicks).some(k => k.startsWith(id + "|") && f.soundTicks[k]));
  if (noAudio.length) flags.push(`Missing audio: ${noAudio.map(name).join(", ")}.`);
  const noEst = seen.filter(id => !at(id, s => s.stage === "A" && /wide|silhouette/i.test(s.frame || "")));
  if (noEst.length) flags.push(`Missing establishing shots: ${noEst.map(name).join(", ")}.`);
  return { total, strong, weak, missing, themes, people, qs, flags };
}
const healthDue = () => { const t = todayISO(); if (!inTrip(t) || dayNum(t) < 4) return false; const last = (F().health[F().health.length - 1] || {}).date; return !last || diffDays(last, t) >= 4; };
function healthSheet() {
  const r = healthReport(), sec = (t, a, none) => `<div><div class="eyebrow">${t}</div>${a.length ? ul(a) : `<div class="small muted">${none || "None yet."}</div>`}</div>`;
  openSheet(`<div class="sheet-h"><h2>Documentary health check</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">✕</button></div>
    <div class="hint">Built only from what you've marked as filmed, logged and written. It counts material, not quality.</div>
    <div class="field"><label for="hc-note">What story do I currently have?</label><textarea id="hc-note" rows="4" placeholder="Two or three honest sentences."></textarea></div>
    ${sec("Needs attention", r.flags, r.total ? "Nothing flagged." : "Nothing logged yet, so there's nothing to judge.")}
    ${sec("Strong material", r.strong)}${sec("Weak material", r.weak)}${sec("Missing material", r.missing, "Nothing missing.")}
    ${sec("Themes emerging", r.themes, "Tag your notes and footage to see themes.")}${sec("People worth following up", r.people)}${sec("Questions becoming important", r.qs)}
    ${enoughHtml()}
    <div class="btns"><button class="btn" data-act="healthSave">Save this check</button></div>
    ${F().health.length ? `<div class="eyebrow">Earlier checks</div>${[...F().health].reverse().map(h => `<div class="small"><strong>${fmtShort(h.date)}</strong> ${esc(h.note || "No note")}</div>`).join("")}` : ""}`);
}

/* ---------- Today: the Daily Director ---------- */
function mustShots(d, dir) {
  const all = filmShotsFor(d);
  return (dir ? dir.must : []).map(m => all.find(s => s.title.startsWith(m))).filter(s => s && s.status !== "na");
}
function rideHtml(r) {
  return `<div><span class="chip ${r.worth === "Yes" ? "st-booked" : r.worth === "Partly" ? "st-tobook" : "st-proposed"}">Worth filming: ${r.worth}</span></div>${kv([["GoPro", r.gopro], ["Insta360", r.insta], ["Stop and film", r.stop], ["Story purpose", r.purpose]])}`;
}
function filmToday() {
  const d = filmDate(), st = storyFor(d), f = F(), plan = dayPlan(d), dir = directorFor(d), S = FS();
  const must = mustShots(d, dir), all = filmShotsFor(d), checks = (f.checks || {})[d] || {};
  const permit = state.days[d] && state.days[d].permit, ride = S.rides[d], trans = S.transitions[d], pr = progress();
  const q = plan.q || (st.qs || UNIVERSAL_QS)[0];
  const tick = (k, t) => `<div class="shot ${checks[k] ? "done" : ""}"><button class="check ${checks[k] ? "on" : ""}" data-act="missTick" data-date="${d}" data-i="${k}" aria-label="Done: ${esc(t)}">${icon("tick")}</button><span class="t">${esc(t)}</span><span></span></div>`;
  const one = (ic, label, k, text) => text ? `<div class="eyebrow" style="margin-top:6px">${ic} ${label}</div>${/^none/i.test(text) ? `<div class="small muted">${esc(text)}</div>` : tick(k, text)}` : "";
  const quiet = dir && !dir.must.length;
  return `${dateNav()}
  <section class="hero"><div class="eyebrow">🎬 Today's story</div><h2>${esc(plan.story || st.short || "")}</h2>
    <div class="sub small">${esc(chapTitle(st.chapter))}${plan.time ? ` · Filming time: ${esc(plan.time)}` : ""}</div></section>
  ${healthDue() ? `<button class="warn-box" data-act="healthOpen" style="border:0;text-align:left">Time for a documentary health check: what story do you currently have?</button>` : ""}
  ${permit ? `<div class="warn-box"><strong>Permissions:</strong> ${esc(permit)}</div>` : ""}
  <section class="card">${quiet ? `${H2("⚪ Experience it")}<div>${esc(dir.leave)}</div>` : `
    <div class="eyebrow">🔴 Must capture</div><div>${must.length ? must.map(s => shotRow(s)).join("") : `<div class="small muted">Nothing essential. Follow what happens.</div>`}</div>
    ${dir && dir.scene ? `<details class="fold" style="margin-top:6px"><summary style="font-size:17px">🎥 One scene: ${esc(dir.scene)}</summary><div class="hint">Enough for an editable sequence. “Ask” means ask first.</div>${dir.beats.map((b, i) => tick("b" + i, b)).join("")}</details>` : ""}`}
    ${dir ? one("👤", "One human moment", "human", dir.human) + one("🔎", "One detail", "detail", dir.detail) + one("🎧", "One sound", "sound", dir.sound) : ""}
    <div class="eyebrow" style="margin-top:6px">💭 One question</div><div style="font-family:var(--display);font-size:19px">${esc(q)}</div>
    ${dir ? `<div class="eyebrow" style="margin-top:6px">📷 Camera</div><div>${esc(dir.cam)}</div>
      <div class="eyebrow" style="margin-top:6px">Don't forget</div><div>${esc(dir.cont)}</div>
      ${quiet ? "" : `<div class="eyebrow" style="margin-top:6px">⚪ Put the camera away for</div><div>${esc(dir.leave)}</div>`}` : ""}
    <div class="btns"><button class="btn" data-act="filmTab" data-tab="shots">Full director mode (${all.length})</button></div></section>
  <button class="btn" data-act="addMoment" data-date="${d}" style="background:var(--sunset);color:#1e1208;min-height:56px;font-size:17px">Capture a story moment</button>
  <div class="quick">
    <button class="qa" data-act="addFootage" data-date="${d}">${icon("admin")}Log footage</button>
    <button class="qa" data-act="addInterview" data-date="${d}">${icon("people")}Interview</button>
    <button class="qa" data-act="addEntry" data-date="${d}">${icon("note")}Journal</button>
    <button class="qa" data-act="filmTab" data-tab="journal">${icon("camera")}To camera</button>
  </div>
  ${ride ? fold("🏍 Today's ride", rideHtml(ride) + `<div class="hint">Set every camera while safely stopped.</div>`) : ""}
  ${trans ? fold("Departures and arrivals", trans.map((t, i) => tick("t" + i, t)).join("")) : ""}
  ${plan.missing && plan.missing.length ? fold("Check before you leave", plan.missing.map((m, i) => tick(i, m)).join("")) : ""}
  ${stopNotes(d).length ? fold("What today is about", stopNotes(d).map(n => `<div>${n[0] ? `<strong>${esc((actsFor(d).find(x => x.title.startsWith(n[0])) || { title: n[0] }).title)}</strong>` : ""}${stopHtml(n)}</div>`).join("")) : ""}
  ${guideFor(d) ? `<button class="btn sec" data-act="guide" data-place="${placeOf(d).id}">${esc(placeOf(d).name.split(" (")[0])}: location direction</button>` : ""}
  <section class="card"><div class="eyebrow">So far</div><div class="small">${plural(pr.captured, "shot")} · ${plural(pr.interviews, "interview")} · ${plural(f.footage.filter(e => e.hero).length, "hero clip")}</div>${enoughHtml()}
    ${pr.notBacked.length ? `<button class="link-btn" style="text-align:left" data-act="filmTab" data-tab="footage">${plural(pr.notBacked.length, "filming day")} not yet verified on a backup drive</button>` : ""}</section>`;
}
// A compact version on the app's home screen while you're travelling.
const homeToday = viewToday;
viewToday = function () {
  const d = todayISO(), html = homeToday(); if (!inTrip(d)) return html;
  const dir = directorFor(d); if (!dir) return html;
  const must = mustShots(d, dir).filter(s => s.status === "planned");
  return html + `<section class="card"><div class="card-h"><h2>🎬 Today's story</h2><button class="link-btn" data-act="filmGoDay" data-date="${d}">Open</button></div><div>${esc(dayPlan(d).story)}</div>
    ${dir.must.length ? `<div class="small">🔴 ${must.length ? must.map(s => esc(s.title)).join(" · ") : "Must-get shots done"}</div>` : `<div class="small">⚪ ${esc(dir.leave)}</div>`}
    ${dir.scene ? `<div class="small">🎥 ${esc(dir.scene)}</div>` : ""}<div class="small">👤 ${esc(dir.human)}</div><div class="small">🎧 ${esc(dir.sound)}</div><div class="small">💭 ${esc(dayPlan(d).q || (storyFor(d).qs || UNIVERSAL_QS)[0])}</div><div class="small">📷 ${esc(dir.cam)}</div></section>`;
};

/* ---------- Story: the film so far ---------- */
function chapterStats(n) {
  const f = F(), shots = f.shots.filter(s => +s.chapter === n && s.status === "captured").length, ivs = f.interviews.filter(i => +i.chapter === n && i.rec === "recorded").length;
  const refl = f.reflections.filter(r => +r.chapter === n).length, mom = f.moments.filter(m => +m.chapter === n).length;
  const total = shots + ivs * 3 + refl + mom * 2;
  return { shots, ivs, refl, mom, level: total >= 20 ? ["Plenty to review", "st-booked"] : total >= 6 ? ["Building", "st-tobook"] : ["Needs material", "st-enquiry"] };
}
function filmStory() {
  const f = F(), S = FS(), tc = tagCounts(), max = Math.max(1, ...Object.values(tc)), any = Object.values(tc).some(Boolean);
  const moments = [...f.moments].sort((a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0));
  const th = f.threads || {};
  return `<button class="btn" data-act="addMoment" style="background:var(--sunset);color:#1e1208;min-height:56px;font-size:17px">Capture a story moment</button>
  <section class="card"><div class="card-h"><h2>The film so far</h2><button class="link-btn" data-act="addChapter">+ Chapter</button></div>
    <div class="hint">A loose hypothesis for 45–60 minutes. Rename, move or remove chapters as the journey changes it.</div>
    <div>${f.chapters.map(c => { const s = chapterStats(c.n), filled = S.chapterFields.filter(([k]) => c[k]).length;
      return `<button class="stay" data-act="chapter" data-n="${c.n}"><span><strong>${esc(c.title)}</strong><div class="small muted">${esc(c.sub || "")}</div>
        <div class="small muted">${plural(s.shots, "shot")} · ${plural(s.ivs, "interview")} · ${plural(s.mom, "moment")} · ${filled}/${S.chapterFields.length} shaped</div></span><span class="chip ${s.level[1]}" style="align-self:center">${s.level[0]}</span></button>`; }).join("")}</div></section>
  <button class="btn sec" data-act="healthOpen">Documentary health check</button>
  <section class="card">${H2("Story threads")}<div>${S.threads.map((t, i) => { const n = t.tags.reduce((a, x) => a + tc[x], 0);
      return `<button class="stay" data-act="thread" data-i="${i}"><span><strong>${esc(t.name)}</strong><div class="small muted">${esc(t.note)}</div>${th[i] ? `<div class="small">${esc(th[i].slice(0, 120))}</div>` : ""}</span><span class="small muted">${plural(n, "tag")}</span></button>`; }).join("")}</div></section>
  <section class="card">${H2("Themes")}<div class="hint">${any ? "Tagged across footage, journal, interviews and moments." : "Tag footage, journal entries, interviews and moments to see what's growing."}</div>
    ${S.tags.map(t => `<div style="display:grid;grid-template-columns:120px 1fr 28px;gap:8px;align-items:center" class="small"><span>${t}</span><span style="background:var(--line);border-radius:99px;height:8px"><i style="display:block;height:8px;border-radius:99px;background:var(--sunset);width:${tc[t] / max * 100}%"></i></span><span class="muted">${tc[t]}</span></div>`).join("")}
    ${any ? `<div class="small">Underdeveloped: ${esc(S.tags.filter(t => tc[t] < max * .25).join(", ") || "none")}</div>` : ""}</section>
  <section class="card">${H2("Do I have enough?")}${enoughHtml()}<details class="fold"><summary style="font-size:16px">All counts</summary>${Object.entries(kindCounts()).map(([k, n]) => `<div class="small">${esc(S.kinds[k][0])}: ${n} <span class="muted">(plenty at ${S.kinds[k][1]})</span></div>`).join("")}</details></section>
  ${fold("Narrative tension", `<div class="hint">The film gets interesting where these stay complicated. Write what you've actually seen.</div>` + S.tensions.map((t, i) => `<div class="field"><label for="ten${i}">${esc(t)}</label><textarea id="ten${i}" data-tension="${i}" rows="2" ${BOX}>${esc((f.tensions || {})[i] || "")}</textarea></div>`).join(""))}
  <section class="card"><div class="card-h"><h2>Story moments</h2><button class="link-btn" data-act="addMoment">+ Add</button></div>
    ${moments.length ? `<div>${moments.map(m => `<button class="stay" data-act="editMoment" data-id="${m.id}"><span><strong>${esc(m.title)}</strong><div class="small muted">${fmtShort(m.date)}${m.place && placeById(m.place) ? " · " + esc(placeById(m.place).name) : ""}</div>${m.what ? `<div class="small">${esc(m.what.slice(0, 140))}</div>` : ""}${tagChips(m)}</span><span class="chip st-proposed">${esc(MOMENT_POS[m.position] || "")}</span></button>`).join("")}</div>`
      : `<div class="small muted">The unplanned conversation, the mishap, the moment that didn't fit what you expected.</div>`}</section>
  ${fold("Reels and trailer", `<div class="hint">Only from footage you're already shooting for the main film.</div><div>${f.reels.map(r => `<button class="stay" data-act="editReel" data-id="${r.id}"><span><strong>${esc(r.title)}</strong><div class="small muted">~${esc(r.duration)}s</div></span><span class="chip st-proposed">${REEL_STATUS[r.status]}</span></button>`).join("")}</div><button class="btn sec" data-act="addReel">+ Idea</button>`)}`;
}
function chapterSheet(n) {
  const f = F(), c = f.chapters.find(x => x.n === n), S = FS(); if (!c) return;
  const line = (t, act, id) => `<button class="link-btn" style="text-align:left;color:var(--ink);font-weight:500;padding:4px 0;display:block" data-act="${act}" data-id="${id}">${esc(t)}</button>`;
  const list = (t, arr, fn) => `<div><div class="eyebrow">${t} (${arr.length})</div>${arr.slice(0, 30).map(fn).join("") || `<div class="small muted">None yet.</div>`}</div>`;
  const inC = x => +x.chapter === n;
  openSheet(`<div class="sheet-h"><h2>${esc(c.title)}</h2><button class="icon-btn" data-act="chapterDone" aria-label="Close">✕</button></div>
    <div class="field"><label for="ch-title">Title</label><input id="ch-title" data-ch="title" value="${esc(c.title)}"></div>
    <div class="field"><label for="ch-sub">In a line</label><input id="ch-sub" data-ch="sub" value="${esc(c.sub || "")}"></div>
    ${S.chapterFields.map(([k, l]) => `<div class="field"><label for="ch-${k}">${l}</label><textarea id="ch-${k}" data-ch="${k}" rows="2">${esc(c[k] || "")}</textarea></div>`).join("")}
    <div class="field"><label for="ch-notes">Notes</label><textarea id="ch-notes" rows="3">${esc(f.chapterNotes[n] || "")}</textarea></div>
    ${list("Captured shots", f.shots.filter(x => inC(x) && x.status === "captured"), x => line(`${fmtShort(x.date)} · ${x.title}`, "editFilmShot", x.id))}
    ${list("Interviews", f.interviews.filter(inC), x => line(x.name, "editInterview", x.id))}
    ${list("Reflections", f.reflections.filter(inC), x => line(`${fmtShort(x.date)} · ${x.text.slice(0, 60)}`, "editReflection", x.id))}
    ${list("Story moments", f.moments.filter(inC), x => line(x.title, "editMoment", x.id))}
    <div class="btns"><button class="btn sec" data-act="chapterMove" data-n="${n}" data-dir="-1">Move up</button><button class="btn sec" data-act="chapterMove" data-n="${n}" data-dir="1">Move down</button></div>
    <button class="btn danger" data-act="chapterDel" data-n="${n}">Remove chapter</button>
    <div class="hint">Removing a chapter keeps its shots, interviews and notes; they just become unassigned.</div>`, sheet => {
    sheet.querySelectorAll("[data-ch]").forEach(el => el.addEventListener("input", () => { if (el.dataset.ch === "title" && !el.value.trim()) return; c[el.dataset.ch] = el.value; save(); }));
    sheet.querySelector("#ch-notes").addEventListener("input", ev => { f.chapterNotes[n] = ev.target.value; save(); });
  });
}
function threadSheet(i) {
  const t = FS().threads[i], f = F(), has = x => tagsOf(x).some(g => t.tags.includes(g));
  const rows = [...f.footage.filter(has).map(x => ["Footage", x.desc, "editFootage", x.id]), ...f.interviews.filter(has).map(x => ["Interview", x.name, "editInterview", x.id]), ...f.moments.filter(has).map(x => ["Moment", x.title, "editMoment", x.id]),
    ...f.journal.filter(has).map(x => ["Journal", `${fmtShort(x.date)} ${(x.what || "").slice(0, 60)}`, "editEntry", x.id]), ...f.reflections.filter(has).map(x => ["Reflection", x.text.slice(0, 60), "editReflection", x.id])];
  openSheet(`<div class="sheet-h"><h2>${esc(t.name)}</h2><button class="icon-btn" data-act="chapterDone" aria-label="Close">✕</button></div><div>${esc(t.note)}</div>
    <div style="font-family:var(--display);font-size:19px">${esc(t.ask)}</div>
    <div class="field"><label for="th-note">Where this thread is now</label><textarea id="th-note" rows="5">${esc((f.threads || {})[i] || "")}</textarea></div>
    <div class="eyebrow">Tags: ${t.tags.join(", ")}</div>${rows.map(([k, l, a, id]) => `<button class="stay" data-act="${a}" data-id="${id}"><span><span class="small muted">${k}</span><div>${esc(l)}</div></span><span></span></button>`).join("") || `<div class="small muted">Nothing tagged yet.</div>`}`,
    s => { s.querySelector("#th-note").addEventListener("input", ev => { f.threads = f.threads || {}; f.threads[i] = ev.target.value; save(); }); });
}

/* ---------- People: interview mode ---------- */
function filmInterviews() {
  const f = F(), S = FS(), list = [...f.interviews].sort((a, b) => (a.date || "9").localeCompare(b.date || "9"));
  return `<div class="btns"><button class="btn" data-act="addInterview">+ Interview</button></div>
  <section class="card">${H2("Interviews")}${list.length ? `<div>${list.map(i => `<button class="stay" data-act="editInterview" data-id="${i.id}"><span><strong>${esc(i.name || "Unnamed")}</strong>
      <div class="small muted">${[(S.interviewTypes[i.kind] || {}).name || i.role, i.date ? fmtShort(i.date) : "", (placeById(i.place) || {}).name].filter(Boolean).map(esc).join(" · ")}</div>
      <div class="small muted">${REC_STATUS[i.rec] || ""}${i.rec === "recorded" && !i.aSurprised && !i.aQuote ? " · Record what stayed with you" : ""}</div>${tagChips(i)}</span>${consentChip(i)}</button>`).join("")}</div>`
      : `<div class="small muted">Planned or spontaneous. Start with the person, not the footage.</div>`}</section>
  ${fold("Filming setup", kv(S.interviewSetup) + `<div class="eyebrow">Audio check</div>` + ul(AUDIO_CHECK))}
  ${fold("Questions by person", Object.values(S.interviewTypes).map(t => `<div><strong>${esc(t.name)}</strong>${ul(t.qs)}<div class="small muted">Cutaways: ${esc(t.cut)}</div></div>`).join(""))}
  ${fold("Question bank", f.questionBank.map(q => `<div class="small">“${esc(q)}”</div>`).join(""))}
  ${fold("Suggested encounters", `<div>${Object.entries(S.guides).map(([id, g]) => g.encounters.map(e => `<button class="stay" data-act="guide" data-place="${id}"><span><strong>${esc(e.who)}</strong><div class="small muted">${esc((placeById(id) || {}).name || "")}</div></span><span></span></button>`).join("")).join("")}</div>`)}
  ${fold("Ethics and consent", ul(S.ethics) + `<div class="eyebrow">Consent checklist</div>` + ul(CONSENT.map(c => c[1])))}`;
}
function interviewForm(iv, date) {
  const isNew = !iv, d = date || "", S = FS();
  iv = iv || { name: "", role: "", kind: "", place: d ? (placeOf(d) || {}).id || "" : "", date: d, topic: "", questions: "", rec: "planned", notes: "", followups: "", insights: "", relevance: "", theme: "", chapter: d ? chOf(d) : "" };
  const was = iv.rec, types = Object.fromEntries(Object.entries(S.interviewTypes).map(([k, t]) => [k, t.name]));
  form({ title: isNew ? "Add interview" : "Edit interview", fields: [
    { k: "name", label: "Name or pseudonym", value: iv.name, required: true },
    { k: "kind", label: "Who is this person?", type: "select", options: `<option value="">Choose</option>` + opts(types, iv.kind) }, { k: "role", label: "In their own words: role or work", value: iv.role },
    { k: "date", label: "Date", type: "date", value: iv.date, half: true }, { k: "place", label: "Location", type: "select", options: placeOpts(iv.place, "Not set"), half: true },
    { k: "why", label: "Why are they interesting to this film?", type: "textarea", value: iv.why, rows: 2 },
    { k: "understand", label: "What do I genuinely want to understand?", type: "textarea", value: iv.understand, rows: 2 },
    { k: "assumptions", label: "What assumptions might I be bringing?", type: "textarea", value: iv.assumptions, rows: 2 },
    { k: "questions", label: "Questions", type: "textarea", value: iv.questions, rows: 5, hint: "Openings, not a script. Follow what's interesting." },
    { k: "rec", label: "Recording status", type: "select", options: opts(REC_STATUS, iv.rec) },
    ...CONSENT.map(([k, l]) => ({ k, label: l, type: "toggle", value: !!iv[k] })),
    { k: "tags", label: "Story tags", value: iv.tags || "" },
    { k: "aSurprised", label: "What surprised me", type: "textarea", value: iv.aSurprised, rows: 2 }, { k: "aQuote", label: "Strongest quote or idea", type: "textarea", value: iv.aQuote, rows: 2 },
    { k: "aDisagree", label: "What I disagreed with", type: "textarea", value: iv.aDisagree, rows: 2 }, { k: "aChanged", label: "What changed my thinking", type: "textarea", value: iv.aChanged, rows: 2 },
    { k: "aBroll", label: "B-roll still needed", type: "textarea", value: iv.aBroll, rows: 2 }, { k: "followups", label: "Follow up", type: "textarea", value: iv.followups, rows: 2 },
    { k: "insights", label: "Memorable insights", type: "textarea", value: iv.insights, rows: 2 }, { k: "relevance", label: "Relevance to the documentary", type: "textarea", value: iv.relevance, rows: 2 },
    { k: "topic", label: "Topic", value: iv.topic }, { k: "theme", label: "Theme", type: "select", options: themeOpts(iv.theme), half: true }, { k: "chapter", label: "Chapter", type: "select", options: chapterOpts(iv.chapter), half: true },
    { k: "notes", label: "Notes", type: "textarea", value: iv.notes, rows: 3 },
  ], onSave: v => {
    v.chapter = +v.chapter || "";
    if (isNew) { iv = { id: uid(), ...v }; F().interviews.push(iv); } else Object.assign(iv, v);
    if (v.rec === "recorded" && was !== "recorded") setTimeout(() => { interviewForm(iv); const el = $("f_aSurprised"); el.scrollIntoView({ block: "center" }); toast("While it's fresh: what stayed with you?"); }, 60);
  }, onDelete: isNew ? null : () => { F().interviews = F().interviews.filter(x => x !== iv); } });
  chipField("tags", S.tags);
  const qf = $("f_questions"), addQ = q => { if (!qf.value.includes(q)) qf.value = (qf.value ? qf.value.replace(/\s*$/, "\n") : "") + "• " + q; };
  qf.closest(".field").insertAdjacentHTML("beforeend", `<div class="btns"><button type="button" class="btn sec" id="q-tail">Add questions for this person</button></div><select id="qbank" aria-label="Add a question from the bank"><option value="">+ Add from question bank</option>${F().questionBank.map((q, i) => `<option value="${i}">${esc(q)}</option>`).join("")}</select>`);
  $("q-tail").addEventListener("click", () => { const t = S.interviewTypes[$("f_kind").value]; if (t) t.qs.forEach(addQ); else toast("Choose who this person is first"); });
  $("qbank").addEventListener("change", ev => { const q = F().questionBank[+ev.target.value]; if (q) addQ(q); ev.target.value = ""; });
  $("f_cExplained").closest(".toggle-row").insertAdjacentHTML("beforebegin", `<details class="fold card" style="box-shadow:none"><summary style="font-size:17px">Filming setup</summary><div style="margin-top:8px">${kv(S.interviewSetup)}</div></details><div class="eyebrow">Consent</div><div class="hint">Permission to film and permission to publish are separate. Someone chatting isn't consent.</div>`);
  foldFrom("aSurprised", "After the interview", iv.rec === "recorded");
}

/* ---------- Journal, pieces to camera, voice notes ---------- */
let vrec = null;
function vdb() { return new Promise((ok, no) => { const r = indexedDB.open("wild-india-voice", 1); r.onupgradeneeded = () => r.result.createObjectStore("clips"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
const vtx = (mode, fn) => vdb().then(db => new Promise((ok, no) => { const t = db.transaction("clips", mode), q = fn(t.objectStore("clips")); t.oncomplete = () => { db.close(); ok(q.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }));
async function voiceStart(type, date) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Voice recording isn't available here"); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), mr = new MediaRecorder(stream), parts = [], started = Date.now();
    mr.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
    mr.onstop = async () => {
      stream.getTracks().forEach(t => t.stop()); vrec = null;
      const id = uid();
      try { await vtx("readwrite", s => s.put(new Blob(parts, { type: mr.mimeType || "audio/mp4" }), id)); F().voice.push({ id, date, place: (placeOf(date) || {}).id || "", type, secs: Math.round((Date.now() - started) / 1000), created: Date.now() }); save(true); toast("Voice note saved on this device"); }
      catch (e) { toast("Couldn't save the recording. Storage may be full."); }
      if (ui.view === "filming" && ui.film === "journal") render();
    };
    mr.start(1000); vrec = mr; render();
  } catch (e) { toast("Microphone permission is needed to record"); }
}
function journalHits() {
  const f = F(), q = (ui.jq || "").trim().toLowerCase(), pn = id => (placeById(id) || {}).name || "";
  const rows = [...f.journal.map(x => ({ x, k: "Journal", act: "editEntry", text: [x.what, x.felt, x.learned, x.people, x.quotes, x.visual, x.unanswered, x.followup].filter(Boolean).join(" · ") })),
    ...f.reflections.filter(r => !ui.voOnly || r.vo).map(x => ({ x, k: PTC_TYPES()[x.type] || "Reflection", act: "editReflection", text: [x.q, x.text].filter(Boolean).join(" · ") }))]
    .filter(r => !q || [r.text, pn(r.x.place), r.x.tags, r.k].join(" ").toLowerCase().includes(q))
    .sort((a, b) => b.x.date.localeCompare(a.x.date) || (b.x.created || 0) - (a.x.created || 0));
  return rows.map(r => `<button class="stay" data-act="${r.act}" data-id="${r.x.id}"><span><span class="small muted">${fmtShort(r.x.date)} · ${esc(pn(r.x.place))} · ${r.k}</span><div style="overflow-wrap:anywhere">${esc(r.text.slice(0, 220))}${r.text.length > 220 ? "…" : ""}</div>${tagChips(r.x)}</span>${r.x.vo ? `<span class="chip st-booked">Voiceover</span>` : "<span></span>"}</button>`).join("") || `<div class="small muted">${q ? "Nothing matches." : "Nothing yet. One honest sentence is a good start."}</div>`;
}
function filmJournal() {
  const d = filmDate(), st = storyFor(d), f = F(), S = FS(), dr = dayRec(d), g = guideFor(d), rf = g ? g.reflect : null;
  const n = dayNum(d), three = [0, 3, 6].map(i => S.dayQs[(n + i) % S.dayQs.length]);
  const pool = [...three, ...(st.qs || []), ...(rf ? [rf.deep, rf.wp, rf.challenge] : [])];
  const q = pool[(ui.r60i || 0) % pool.length];
  const voice = f.voice.filter(v => v.date === d), all = f.voice.length;
  return `${dateNav()}
  <section class="card"><div class="card-h"><div class="eyebrow">End of the day</div><button class="link-btn" data-act="r60next">Another question</button></div>
    ${three.map((x, i) => `<button class="link-btn" style="text-align:left;color:var(--ink);font-weight:${q === x ? 700 : 500}" data-act="r60pick" data-i="${i}">${esc(x)}</button>`).join("")}
    <div style="font-family:var(--display);font-size:20px">${esc(q)}</div><textarea id="r60" rows="4" placeholder="Type, or record a voice note below." ${BOX}></textarea>
    <div class="btns"><button class="btn" data-act="saveR60" data-q="${esc(q)}" data-date="${d}">Save</button><button class="btn sec" data-act="addEntry" data-date="${d}">Journal entry</button></div></section>
  <section class="card">${H2("Voice note")}${vrec ? `<div class="warn-box">Recording…</div><button class="btn" data-act="voiceStop">Stop and save</button>` : `<div class="btns"><button class="btn sec" data-act="voiceRec" data-date="${d}" data-type="journal">Record</button></div>`}
    ${voice.map(v => `<div class="row" style="justify-content:space-between;gap:8px"><span class="small">${fmtShort(v.date)} · ${v.secs}s</span><span class="row" style="gap:10px"><button class="link-btn" data-act="voicePlay" data-id="${v.id}">Play</button><button class="link-btn" data-act="voiceSave" data-id="${v.id}">Save file</button><button class="link-btn" data-act="voiceDel" data-id="${v.id}">Delete</button></span></div><div id="v-${v.id}"></div>`).join("")}
    <div class="hint">${all ? `${plural(all, "voice note")} in total. ` : ""}Recordings stay on this device and aren't in the JSON backup, so save important ones as files.</div></section>
  ${fold("Pieces to camera", S.ptc.map(p => `<div><strong>${p[1]}</strong> <span class="small muted">${esc(p[2])}</span>${ul(p[3])}</div>`).join("") + (rf ? `<div class="note-box"><strong>${esc((placeOf(d) || {}).name || "")}:</strong> ${esc(rf.ptc)}<div class="small">Say now: ${esc(rf.now)}</div><div class="small">Save for later: ${esc(rf.later)}</div></div>` : "") + `<div class="btns"><button class="btn sec" data-act="addReflection" data-date="${d}">Log a piece to camera</button></div>`)}
  ${fold("Daily questions", UNIVERSAL_QS.map((x, i) => `<div class="q field"><label for="fj${i}">${esc(x)}</label><textarea id="fj${i}" data-journal="${i}" data-date="${d}" rows="2">${esc((dr.journal || {})["q" + i] || "")}</textarea></div>`).join("") + `<div class="hint">Optional. Also shows in the Itinerary day view.</div>`)}
  <section class="card"><div class="card-h"><h2>Documentary journal</h2><button class="link-btn" data-act="voOnly">${ui.voOnly ? "Show all" : "Voiceover only"}</button></div>
    <input id="j-search" type="search" placeholder="Search entries, people, quotes, tags" aria-label="Search the journal" value="${esc(ui.jq || "")}" ${BOX}><div id="j-list">${journalHits()}</div></section>`;
}
function entryForm(e, date) {
  const isNew = !e, d = date || filmDate();
  e = e || { date: d, place: (placeOf(d) || {}).id || "" };
  const ta = (k, label, rows) => ({ k, label, type: "textarea", value: e[k], rows: rows || 2 });
  form({ title: isNew ? "Journal entry" : "Edit journal entry", fields: [
    { k: "date", label: "Date", type: "select", options: dateOpts(e.date), half: true }, { k: "place", label: "Location", type: "select", options: placeOpts(e.place, "Not set"), half: true },
    { ...ta("what", "What happened", 4), required: true }, ta("felt", "What I felt", 3), ta("learned", "What I learned", 3), { k: "tags", label: "Story threads", value: e.tags || "" },
    ta("people", "Important people"), ta("quotes", "Important quotes"), ta("visual", "Visual moments"), ta("unanswered", "Unanswered questions"), ta("followup", "Follow-up needed")],
    onSave: v => { if (isNew) F().journal.push({ id: uid(), created: Date.now(), ...v }); else Object.assign(e, v); toast("Journal saved"); },
    onDelete: isNew ? null : () => { F().journal = F().journal.filter(x => x !== e); } });
  chipField("tags", FS().tags); foldFrom("people", "People, quotes, images, questions", !isNew);
}

/* ---------- Footage log ---------- */
function filmFootage() {
  const f = F(), pr = progress(), list = [...f.footage].filter(e => !ui.heroOnly || e.hero).sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="btns"><button class="btn" data-act="addFootage">+ Log footage</button></div>
  ${pr.notBacked.length ? `<div class="warn-box">Not yet verified on a backup drive: ${pr.notBacked.map(fmtShort).join(", ")}.</div>` : ""}
  <section class="card"><div class="card-h"><h2>Footage log</h2><button class="link-btn" data-act="heroOnly">${ui.heroOnly ? "Show all" : "⭐ Hero only"}</button></div>
    ${list.length ? `<div>${list.map(e => `<button class="stay" data-act="editFootage" data-id="${e.id}"><span><strong>${e.hero ? "⭐ " : ""}${esc(e.desc || "Footage")}</strong>
      <div class="small muted">${[fmtShort(e.date), (placeById(e.place) || {}).name, CAMS[e.cam], e.ref].filter(Boolean).map(esc).join(" · ")}</div>
      ${e.person || (e.consent && e.consent !== "none") ? `<div class="small">${esc([e.person, CONSENT_ST[e.consent]].filter(Boolean).join(" · "))}</div>` : ""}${tagChips(e)}</span>
      <span class="chip ${BACKUP_ORDER.indexOf(e.backup) >= 2 ? "st-booked" : "st-tobook"}">${BACKUP[e.backup]}</span></button>`).join("")}</div>`
      : `<div class="small muted">${ui.heroOnly ? "No hero footage yet." : "One line per card or scene. The app never stores video."}</div>`}</section>
  <section class="card">${H2("Do I have enough?")}${enoughHtml()}</section>
  ${fold("Backups", `<div class="grid2">${BACKUP_ORDER.map(k => `<div class="stat"><div class="k">${BACKUP[k]}</div><div class="v">${f.footage.filter(e => e.backup === k).length}</div></div>`).join("")}</div><div class="hint">Nothing counts as backed up until you confirm it.</div>`)}
  ${fold("Export", `<button class="btn sec" data-act="filmJson">All filming data (JSON)</button><button class="btn sec" data-act="filmCsv" data-kind="shots">Shot list (CSV)</button><button class="btn sec" data-act="filmCsv" data-kind="footage">Footage log (CSV)</button><button class="btn sec" data-act="filmCsv" data-kind="notes">Journal, reflections & moments (CSV)</button>`)}`;
}
function footageForm(e, date) {
  const isNew = !e, d = date || (inTrip(todayISO()) ? todayISO() : filmDate()), S = FS();
  e = e || { date: d, place: (placeOf(d) || {}).id || "", cam: "x4", ref: "", desc: "", best: "", audio: "", backup: "card", reviewed: false, useDoc: true, useReels: false, consent: "none", quality: "good" };
  form({ title: isNew ? "Log footage" : "Edit footage", fields: [
    { k: "desc", label: "What was filmed", value: e.desc, required: true, placeholder: "e.g. Chai stop above Neriamangalam" },
    { k: "hero", label: "⭐ Hero footage", type: "toggle", value: !!e.hero },
    { k: "cam", label: "Camera", type: "select", options: opts(CAMS, e.cam), half: true }, { k: "ref", label: "Card / files", value: e.ref, half: true, placeholder: "If known" },
    { k: "date", label: "Date", type: "select", options: dateOpts(e.date), half: true }, { k: "place", label: "Location", type: "select", options: placeOpts(e.place, "Not set"), half: true },
    { k: "consent", label: "Consent", type: "select", options: opts(CONSENT_ST, e.consent || "none"), half: true }, { k: "quality", label: "Quality", type: "select", options: opts(QUALITY, e.quality || "good"), half: true },
    { k: "person", label: "Person (if any)", value: e.person || "" },
    { k: "kinds", label: "What kind of material", value: e.kinds || "" }, { k: "tags", label: "Story tags", value: e.tags || "" },
    { k: "clips", label: "Roughly how many clips", type: "number", value: e.clips || 1 },
    { k: "backup", label: "Backup status", type: "select", options: opts(BACKUP, e.backup), hint: "Only move this on once you've checked the copy." },
    { k: "act", label: "Activity", value: e.act || "" }, { k: "shotsCap", label: "Shots captured", type: "textarea", value: e.shotsCap || "", rows: 2 },
    { k: "audioCap", label: "Audio captured", value: e.audioCap || "" }, { k: "ivDone", label: "Interviews completed", value: e.ivDone || "" },
    { k: "best", label: "Strong moments", type: "textarea", value: e.best, rows: 2 }, { k: "audio", label: "Audio quality", value: e.audio },
    { k: "missing", label: "Missing footage", type: "textarea", value: e.missing || "", rows: 2 }, { k: "links", label: "Possible editing connections", type: "textarea", value: e.links || "", rows: 2 },
    { k: "voIdeas", label: "Voiceover ideas", type: "textarea", value: e.voIdeas || "", rows: 2 },
    { k: "reviewed", label: "Footage reviewed", type: "toggle", value: e.reviewed }, { k: "useDoc", label: "Useful for the documentary", type: "toggle", value: e.useDoc }, { k: "useReels", label: "Useful for Reels", type: "toggle", value: e.useReels },
  ], onSave: v => {
    v.clips = Math.max(1, parseInt(v.clips, 10) || 1);
    const before = kindCounts();
    if (isNew) F().footage.push({ id: uid(), ...v }); else Object.assign(e, v);
    const full = v.kinds.split(",").filter(k => k && before[k] < S.kinds[k][1] && enoughOf(k));
    toast(full.length ? `You have enough ${lc1(S.kinds[full[0]][0])} now` : isNew ? "Footage logged" : "Saved");
  }, onDelete: isNew ? null : () => { F().footage = F().footage.filter(x => x !== e); } });
  chipField("kinds", Object.entries(S.kinds).map(([k, v]) => [k, v[0]])); chipField("tags", S.tags); foldFrom("clips", "More, including backup");
}

/* ---------- Guide: locations, rides, sound, motifs, continuity ---------- */
const locHtml = l => kv([["Story role", l.role], ["Visual identity", l.look], ["Opening shot", l.opening], ["Closing shot", l.closing], ["People", l.people], ["Transition", l.trans]]) + `<div class="eyebrow" style="margin-top:6px">Key sequences</div>` + ul(l.seqs);
const soundList = id => FS().guides[id].sound.map((x, i) => { const k = id + "|" + i, on = F().soundTicks[k]; return `<div class="shot ${on ? "done" : ""}"><button class="check ${on ? "on" : ""}" data-act="placeSound" data-k="${k}" aria-label="Recorded: ${esc(x)}">${icon("tick")}</button><span class="t">${esc(x)}</span><span></span></div>`; }).join("");
function filmGuide() {
  const S = FS(), f = F(), d = filmDate();
  const ids = state.places.map(p => p.id).filter(id => S.guides[id] && placeRuns(id).length);
  const shotMotif = k => f.shots.filter(s => s.motif === k && s.status === "captured").length;
  return `<section class="hero"><div class="eyebrow">The film</div><h2>${esc(S.film.title)}</h2><div class="sub">${esc(S.film.question)}</div><div class="sub small">${esc(S.film.promise)}</div></section>
  <section class="card">${H2("Locations")}<div>${ids.map(id => { const g = S.guides[id], l = S.locations[id];
    return `<button class="stay" data-act="guide" data-place="${id}"><span><strong>${esc(placeById(id).name)}</strong> <span class="small muted">${placeRuns(id).map(runText).join(", ")}</span><div class="small">${esc(l ? l.role : g.short)}</div><div class="small muted">Filming: ${esc(g.hours)}</div></span><span class="chip ${/^High/.test(g.priority) ? "st-booked" : /^Medium/.test(g.priority) ? "st-tobook" : "st-proposed"}">${esc(g.priority.split(" (")[0])}</span></button>`; }).join("")}</div>
    ${Object.entries(S.stretches).map(([n, l]) => `<details class="fold"><summary style="font-size:17px">${esc(n)}</summary><div style="margin-top:8px">${locHtml(l)}</div></details>`).join("")}</section>
  ${fold("🏍 Riding", Object.entries(S.rides).map(([x, r]) => `<details class="fold"><summary style="font-size:16px">${fmtShort(x)} · ${esc((state.days[x] || {}).title || "")} · ${r.worth}</summary><div style="margin-top:8px">${rideHtml(r)}</div></details>`).join("") + `<div class="warn-box">${ul(S.bikeRules)}</div>` + named(S.bike.map(b => [b.name, b.how])))}
  ${fold("📷 Which camera when", named(S.cameras) + `<div class="hint">${esc(S.cameraNote)}</div>`)}
  ${fold("Solo filmmaker", named(S.solo))}
  ${fold("🎧 Sound by location", `<div class="hint">30–60 seconds, nobody talking, camera still.</div>` + ids.map(id => `<details class="fold"><summary style="font-size:16px">${esc(placeById(id).name)}</summary>${soundList(id)}</details>`).join("") + `<button class="btn sec" data-act="soundLib">General sound library</button>`)}
  ${fold("Visual motifs", `<div class="hint">Tap + when you catch one. Two or three per chapter is plenty.</div>` + Object.entries(S.motifsNew).map(([k, n]) => `<div class="row" style="justify-content:space-between"><span>${esc(n)}</span><span class="row" style="gap:10px"><span class="muted small">${shotMotif(k) + (f.tally.motifs[k] || 0)}</span><button class="icon-btn" style="width:40px;height:40px" data-act="motifMinus" data-k="${k}" aria-label="One fewer: ${esc(n)}">−</button><button class="icon-btn" style="width:40px;height:40px" data-act="motifPlus" data-k="${k}" aria-label="One more: ${esc(n)}">+</button></span></div>`).join(""))}
  ${fold("Continuity", `<div class="hint">For ${fmtShort(d)}. You don't need all of these every day; they prevent gaps in the edit.</div>` + Object.entries(S.continuity).map(([k, n]) => { const ds = f.tally.cont[k] || [], on = ds.includes(d), last = [...ds].sort().pop(); return `<div class="shot ${on ? "done" : ""}"><button class="check ${on ? "on" : ""}" data-act="contTick" data-k="${k}" data-date="${d}" aria-label="${esc(n)}">${icon("tick")}</button><span class="t">${esc(n)}<div class="small muted">${last ? "Last: " + fmtShort(last) : "Not yet"}</div></span><span></span></div>`; }).join(""))}
  ${fold("Capture the unexpected", ul(S.unexpected) + `<div class="eyebrow">Without making it a performance</div>` + ul(S.unexpectedHow))}
  ${fold("Ethics", ul(S.ethics))}
  ${fold("Editing style and toolkit", `<div class="small">${f.editStyle ? "Your reference:" : "Not finalised. Add your reference when you have it."}</div><textarea id="edit-style" rows="4" placeholder="Reference film, link or notes" ${BOX}>${esc(f.editStyle || "")}</textarea><div class="eyebrow">Until then</div>` + ul(S.versatility) + named(S.editTools))}`;
}

Object.assign(actions, {
  healthOpen: () => healthSheet(),
  healthSave: () => { F().health.push({ date: todayISO(), note: $("hc-note").value.trim() }); save(); closeSheet(); render(); toast("Health check saved"); },
  thread: el => threadSheet(+el.dataset.i),
  chapterDone: () => { closeSheet(); render(); },
  addChapter: () => { const f = F(), n = Math.max(100, ...f.chapters.map(c => c.n)) + 1; f.chapters.push({ n, title: "New chapter", sub: "" }); save(); render(); chapterSheet(n); },
  chapterMove: el => { const a = F().chapters, i = a.findIndex(c => c.n === +el.dataset.n), j = i + +el.dataset.dir; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(); toast(`Now ${j + 1} of ${a.length}`); },
  chapterDel: el => {
    if (!el.classList.contains("armed")) { el.classList.add("armed"); el.textContent = "Tap again to remove"; return; }
    const f = F(), n = +el.dataset.n; f.chapters = f.chapters.filter(c => c.n !== n);
    [...f.shots, ...f.moments, ...f.reflections, ...f.interviews].forEach(x => { if (+x.chapter === n) x.chapter = ""; });
    save(); closeSheet(); render(); toast("Chapter removed");
  },
  addEntry: el => { closeSheet(); entryForm(null, el.dataset.date); },
  editEntry: el => { closeSheet(); entryForm(F().journal.find(x => x.id === el.dataset.id)); },
  heroOnly: () => { ui.heroOnly = !ui.heroOnly; render(); },
  placeSound: el => { const t = F().soundTicks, k = el.dataset.k; t[k] = !t[k]; save(); const on = t[k]; el.classList.toggle("on", on); el.parentElement.classList.toggle("done", on); },
  motifPlus: el => motifStep(el, 1), motifMinus: el => motifStep(el, -1),
  contTick: el => { const c = F().tally.cont, k = el.dataset.k, d = el.dataset.date; c[k] = c[k] || []; const on = !c[k].includes(d); c[k] = on ? [...c[k], d] : c[k].filter(x => x !== d); save(); el.classList.toggle("on", on); el.parentElement.classList.toggle("done", on); },
  voiceRec: el => voiceStart(el.dataset.type, el.dataset.date),
  voiceStop: () => { if (vrec && vrec.state !== "inactive") vrec.stop(); },
  voicePlay: async el => { const b = await vtx("readonly", s => s.get(el.dataset.id)).catch(() => null), box = $("v-" + el.dataset.id); if (!b) { toast("That recording isn't on this device"); return; } box.innerHTML = `<audio controls style="width:100%"></audio>`; box.firstChild.src = URL.createObjectURL(b); box.firstChild.play().catch(() => {}); },
  voiceSave: async el => { const v = F().voice.find(x => x.id === el.dataset.id), b = await vtx("readonly", s => s.get(el.dataset.id)).catch(() => null); if (!b) { toast("That recording isn't on this device"); return; } download(`voice-${v.date}-${v.id}.${/webm/.test(b.type) ? "webm" : "m4a"}`, b, b.type); },
  voiceDel: async el => { if (!el.classList.contains("armed")) { el.classList.add("armed"); el.textContent = "Tap again"; return; } await vtx("readwrite", s => s.delete(el.dataset.id)).catch(() => {}); F().voice = F().voice.filter(x => x.id !== el.dataset.id); save(); render(); },
});
function motifStep(el, n) { const m = F().tally.motifs, k = el.dataset.k; m[k] = Math.max(0, (m[k] || 0) + n); save(); el.parentElement.querySelector(".muted").textContent = F().shots.filter(s => s.motif === k && s.status === "captured").length + m[k]; }
document.addEventListener("input", ev => {
  if (ev.target.id === "j-search") { ui.jq = ev.target.value; $("j-list").innerHTML = journalHits(); keepUi(); }
  if (ev.target.dataset && ev.target.dataset.tension) { const f = F(); f.tensions = f.tensions || {}; f.tensions[ev.target.dataset.tension] = ev.target.value; save(); }
});

/* ---------- What each stop is about ---------- */
const stopNotes = date => (FS().stops || {})[date] || [];
const stopHtml = n => kv([["What you're doing", n[1]], ["What it's about", n[2]], ["Why it matters to you", n[3]]]);
const baseTimeline = timeline;
timeline = function (date, opts = {}) {
  let html = baseTimeline(date, opts);
  if (opts.limit || opts.noAdd) return html;
  const acts = actsFor(date), loose = [];
  stopNotes(date).forEach(n => {
    const a = n[0] && acts.find(x => x.title.startsWith(n[0])), at = a ? html.indexOf(`data-act="toggleAct" data-id="${a.id}"`) : -1;
    if (at < 0) { if (!n[0]) loose.push(n); return; }
    const end = html.indexOf("</div>", at) + 6;
    html = html.slice(0, end) + `<details class="fold stop-note" style="padding:0 0 10px"><summary style="font-size:15px">About this stop</summary><div class="small" style="margin-top:6px">${stopHtml(n)}</div></details>` + html.slice(end);
  });
  return (loose.length ? `<details class="fold stop-note" style="padding-bottom:10px"><summary style="font-size:15px">About today</summary><div class="small" style="margin-top:6px">${loose.map(stopHtml).join("")}</div></details>` : "") + html;
};

/* ---------- Export every reflection ---------- */
const blobUrl = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(b); });
async function reflectionsHtml() {
  const f = F(), S = FS(), pn = id => (placeById(id) || {}).name || "", nl = t => esc(t).replace(/\n/g, "<br>");
  const qa = (q, a) => a ? `<h4>${esc(q)}</h4><p>${nl(a)}</p>` : "";
  const dates = new Set(tripDates()), out = []; let missing = 0, count = 0;
  [...f.journal, ...f.reflections, ...f.moments, ...f.voice].forEach(x => x.date && dates.add(x.date));
  for (const d of [...dates].sort()) {
    const day = state.days[d] || {}, parts = [];
    JOURNAL_QS.forEach((q, i) => { const a = (day.journal || {})["q" + i]; if (a) parts.push(qa(q, a)); });
    f.journal.filter(j => j.date === d).forEach(j => parts.push(`<h3>Journal</h3>` + [["What happened", j.what], ["What I felt", j.felt], ["What I learned", j.learned], ["People", j.people], ["Quotes", j.quotes], ["Visual moments", j.visual], ["Unanswered questions", j.unanswered], ["Follow-up", j.followup]].map(x => qa(...x)).join("")));
    f.reflections.filter(r => r.date === d).forEach(r => parts.push(`<h3>${esc(PTC_TYPES()[r.type] || "Reflection")}</h3>` + (r.q ? `<h4>${esc(r.q)}</h4>` : "") + `<p>${nl(r.text || "")}</p>`));
    f.moments.filter(m => m.date === d).forEach(m => parts.push(`<h3>Story moment: ${esc(m.title)}</h3>` + Object.entries(m).filter(([k, v]) => typeof v === "string" && v && !["id", "title", "date", "place", "position", "chapter", "tags", "theme", "cam", "footage"].includes(k)).map(([, v]) => `<p>${nl(v)}</p>`).join("")));
    for (const v of f.voice.filter(x => x.date === d)) {
      const b = await vtx("readonly", s => s.get(v.id)).catch(() => null); if (!b) missing++;
      parts.push(`<h3>Voice note (${v.secs}s)</h3>` + (b ? `<audio controls src="${await blobUrl(b)}"></audio>` : `<p>Recording isn't on this device.</p>`));
    }
    if (day.notes) parts.push(qa("Day notes", day.notes));
    if (parts.length) { count += parts.length; out.push(`<section><h2>${esc(fmtLong(d))}</h2><p class="m">${esc([pn(day.place), day.title].filter(Boolean).join(" · "))}</p>${parts.join("")}</section>`); }
  }
  const undated = f.reflections.filter(r => !r.date).map(r => `<p>${nl(r.text || "")}</p>`).join("");
  const rest = [["People", f.interviews.map(i => { const a = [["Why they interest me", i.why], ["What I want to understand", i.understand], ["My assumptions", i.assumptions], ["What surprised me", i.aSurprised], ["Strongest quote", i.aQuote], ["What I disagreed with", i.aDisagree], ["What changed my thinking", i.aChanged], ["Insights", i.insights], ["Notes", i.notes]].map(x => qa(...x)).join(""); return a ? `<h3>${esc(i.name)}</h3>${a}` : ""; }).join("")],
    ["The film so far", f.chapters.map(c => { const a = S.chapterFields.filter(([k]) => c[k] && c[k] !== c.q).map(([k, l]) => qa(l, c[k])).join("") + qa("Notes", f.chapterNotes[c.n]); return a ? `<h3>${esc(c.title)}</h3>${a}` : ""; }).join("")],
    ["Story threads", S.threads.map((t, i) => qa(t.name, (f.threads || {})[i])).join("")],
    ["Tensions", S.tensions.map((t, i) => qa(t, (f.tensions || {})[i])).join("")],
    ["Health checks", f.health.map(h => h.note ? qa(fmtLong(h.date), h.note) : "").join("")], ["Undated", undated]].filter(x => x[1]);
  count += rest.length;
  return { count, missing, html: `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My reflections</title><style>body{font:17px/1.6 Georgia,serif;max-width:42rem;margin:2rem auto;padding:0 1.2rem;color:#222}h1,h2{line-height:1.2}h2{margin-top:2.6rem;border-top:1px solid #ccc;padding-top:1.4rem}h4{margin:1rem 0 .2rem;color:#555;font-size:1rem}p{margin:.2rem 0 .8rem;overflow-wrap:anywhere}.m{color:#777}audio{width:100%}@media print{audio{display:none}h3,h4{break-after:avoid}}</style><h1>${esc(state.trip.title)}</h1><p class="m">${esc(fmtLong(state.trip.start))} – ${esc(fmtLong(state.trip.end))} · My reflections</p>${out.join("")}${rest.map(([t, h]) => `<section><h2>${t}</h2>${h}</section>`).join("")}</html>` };
}
async function exportReflections() {
  toast("Preparing your reflections…");
  const r = await reflectionsHtml();
  if (!r.count) { toast("Nothing written yet"); return; }
  const name = `my-india-reflections-${realToday()}.html`, file = new File([r.html], name, { type: "text/html" });
  if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  download(name, r.html, "text/html"); toast(r.missing ? `Exported; ${plural(r.missing, "voice note")} not on this device` : "Reflections exported");
}
Object.assign(actions, { exportReflections });
const baseJournal = filmJournal;
filmJournal = function () {
  return baseJournal() + `<section class="card">${H2("Export all my reflections")}<div class="hint">Everything you've written, in date order, with voice notes to play. One file you can open anywhere, or print to PDF.</div><button class="btn" data-act="exportReflections">Export all reflections</button></section>`;
};
