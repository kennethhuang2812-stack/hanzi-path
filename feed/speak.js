// Speaking practice: act out a clip. The app plays the other character; you say your character's lines.
// index.html calls HPSpeak(app, F) once. app is the same object HPFeed gets; F is what HPFeed returned.
window.HPSpeak = (app, F) => {
const { $, ic, toast, stage, say, keep, scene, SETS } = F.kit, { DICT, byId } = F;
const CAST = { duck: ['Yaya', '鸭鸭'], cat: ['Xiaoju', '小橘'], rabbit: ['Tutu', '兔兔'], tortoise: ['Grandpa Tortoise', '龟爷爷'], mum: ['Mum', '妈妈'] };
const PASS = .7;
const clips = Object.values(byId).filter(c => !c.video && !c.web).sort((a, b) => a.hsk - b.hsk);
const roles = c => SETS[c.scene].cast.map(k => k[0]);
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;

let s = null, gen = 0, rec = null; // s: the scene being acted
let typing = !Rec, why = Rec ? '' : 'This browser can\'t listen.';
const later = (f, ms) => { const g = gen; setTimeout(() => g === gen && f(), ms); };
const quiet = () => { gen++; app.stop(); if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) {} } };
const L = () => s.c.L[s.i];
const mine = () => L().who === s.me;

/* ---------- picking a scene ---------- */
const best = id => app.P().spoke[id] || {};
function list() { return `<div class="wrap pg speak"><div class="coach"><svg viewBox="-100 -250 200 262" aria-hidden="true"><g class="ch talk" data-face="happy" style="--skin:${window.HP_ART.CAST.duck.skin}">${window.HP_ART.CAST.duck.art}</g></svg><div><h1>Act out a scene</h1><p>Pick a clip and a part. I'll play the other character, and you say your lines out loud.</p></div></div>
<ul class="scenes">${clips.map((c, i) => { const b = best(c.id), n = roles(c).filter(r => b[r] >= PASS * 100).length; return `<li><button data-act="spick" data-t="${c.id}"><span class="still" data-still="${c.id}:0" data-line="0">${scene(c, 'k' + i)}</span><span class="st"><b class="h">${c.title}</b><span>${c.en}</span><small>HSK ${c.hsk} · ${n === 2 ? 'Both parts done' : n ? '1 of 2 parts done' : c.L.length + ' lines'}</small></span></button></li>`; }).join('')}</ul></div>${s?.pick ? picker() : ''}`; }
function picker() { const c = s.c, b = best(c.id); return `<div class="modal" data-act="sclose"><div class="cast" data-act=""><h3>Who do you want to be?</h3><p><span class="h">${c.title}</span> · ${c.en}</p><div class="row">${roles(c).map(r => `<button data-act="srole" data-t="${r}"><svg viewBox="-100 -${r === 'rabbit' ? 306 : 244} 200 ${r === 'rabbit' ? 316 : 254}" aria-hidden="true"><g class="ch" data-face="happy" style="--skin:${window.HP_ART.CAST[r].skin}">${window.HP_ART.CAST[r].art}</g></svg><b>${CAST[r][0]}</b><small>${c.L.filter(l => l.who === r).length} lines${b[r] != null ? ' · best ' + b[r] + '%' : ''}</small></button>`).join('')}</div></div></div>`; }

/* ---------- the stage ---------- */
const words = (l, res) => { const P = app.P(), hide = s.hide && l.who === s.me && !res && !s.peek;
  return `<p class="zh">${l.toks.map((t, k) => `<span class="tk"><button class="tok ${res ? res.words[k] : ''}" data-act="csay" data-t="${t.w}" ${hide ? 'disabled' : ''}>${P.py ? `<span class="tpy">${hide ? '&nbsp;' : DICT[t.w].py}</span>` : ''}<span class="h">${hide ? '＿'.repeat(t.w.length) : t.w}</span></button>${t.tail ? `<i class="h">${t.tail}</i>` : ''}</span>`).join('')}</p><p class="tr">${l.en}</p>`; };
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
function panel() { const l = L(), r = s.res;
  if (!mine()) return `<h2>${CAST[l.who][0]}</h2>${words(l)}<div class="ctrl"><button class="btn ghost" data-act="shear">Hear again</button><button class="btn" data-act="snext">Continue</button></div>`;
  const help = `<div class="help"><button data-act="shear">${ic('on')}Hear it</button><button data-act="shide" aria-pressed="${s.hide}">${s.hide ? 'Show the words' : 'Hide the words'}</button>${Rec ? `<button data-act="stype">${typing ? 'Use the mic' : 'Type instead'}</button>` : ''}</div>`;
  if (r) { const pass = r.score >= PASS, tone = r.words.includes('tone'), miss = l.toks.filter((t, k) => r.words[k] === 'miss').map(t => t.w);
    return `<h2 class="${pass ? 'good' : ''}">${pass ? (r.score > .95 ? 'Clear as a bell' : 'Good, I understood you') : 'Not quite clear yet'}</h2>${words(l, r)}<p class="heard">${typing ? 'You wrote' : 'I heard'} <span class="h">${esc(r.heard)}</span>${miss.length ? `. Try <span class="h">${miss.join('、')}</span> again.` : tone ? '. Check the tones on the words in yellow.' : '.'}</p><div class="ctrl"><button class="btn ${pass ? 'ghost' : ''}" data-act="sagain">Say it again</button><button class="btn ${pass ? '' : 'ghost'}" data-act="snext">${pass ? 'Continue' : 'Move on'}</button></div>`; }
  if (typing) return `<h2>Your line</h2>${words(l)}<p class="note">${why ? why + ' ' : ''}Say it out loud, then type it in characters or pinyin, or use the microphone key on a Chinese keyboard.</p><form class="say" id="sform"><input class="ty" id="stext" lang="zh-CN" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type or dictate" aria-label="Your line"><button class="btn">Check</button></form>${help}<button class="plain" data-act="snext">I said it, continue</button>`;
  return `<h2>Your line</h2>${words(l)}<div class="microw"><button class="mic${rec ? ' on' : ''}" data-act="smic" aria-label="${rec ? 'Stop listening' : 'Start speaking'}">${ic('mic')}</button><p id="live" aria-live="polite">${rec ? 'Listening…' : s.msg || 'Tap and say it'}</p></div>${help}`; }
function talk() { const c = s.c;
  if (s.end) return result();
  return `<div class="play"><div class="ptop"><button class="ib" data-act="speak" aria-label="Leave scene">${ic('x')}</button><div class="segs">${c.L.map((l, k) => `<i class="${k < s.i ? 'on' : ''}${k === s.i ? ' on now' : ''}${l.who === s.me ? ' me' : ''}"></i>`).join('')}</div></div><div class="pstage live" id="pstage" data-line="${s.i}">${scene(c, 'p')}<span class="you" style="left:${SETS[c.scene].cast.find(k => k[0] === s.me)[1] / 4}%">You</span></div><div class="panel" id="panel">${panel()}</div></div>`; }
function result() { const own = s.c.L.map((l, i) => ({ l, i })).filter(x => x.l.who === s.me), got = own.filter(x => s.scores[x.i] >= PASS).length, tested = own.filter(x => s.scores[x.i] != null).length, other = roles(s.c).find(r => r !== s.me), hard = Object.keys(s.hard).filter(w => !app.P().saved[w]);
  return `<div class="wrap done"><span class="bigseal h">完成</span><h1>${tested ? `${got} of ${own.length} lines clear` : 'Scene finished'}</h1>${hard.length ? `<p class="mute">Words to practise</p><p class="hard h">${hard.join('　')}</p><button class="btn ghost" data-act="ssave">Add to flashcards</button>` : ''}<div class="after"><button class="btn" data-act="srole" data-t="${other}">Swap: play ${CAST[other][0]}</button><button class="btn ghost" data-act="srole" data-t="${s.me}">Again as ${CAST[s.me][0]}</button><button class="plain" data-act="speak">Choose another scene</button></div></div>`; }
function dress() { const e = $('#pstage'); if (!e) return; stage(e, s.c, s.i, 1); }
const redraw = () => { $('#panel').innerHTML = panel(); };

/* ---------- turns ---------- */
function begin(me) { quiet(); s = { c: s.c, me, i: 0, res: null, scores: {}, hard: {}, hide: s.hide || false }; app.go('talk'); turn(); }
function turn() { quiet(); s.res = null; s.msg = ''; s.peek = false; app.go('talk'); if (!mine()) speakLine(true); }
function mouth(on) { document.querySelectorAll('#pstage .ch').forEach(e => e.classList.toggle('talk', on && e.dataset.who === L().who)); }
function speakLine(advance) { quiet(); const g = gen, l = L(); let ended = false, begun = false;
  const done = () => { if (g !== gen || ended) return; ended = true; mouth(false); if (advance) later(next, 700); };
  const silent = () => { if (g !== gen || begun) return; begun = true; mouth(true); later(done, 700 + l.text.length * 270); };
  if (!app.audioOK()) return silent();
  say(l, .9, { start: () => { if (g === gen) { begun = true; mouth(true); later(done, 4000 + l.text.length * 700); } }, word() {}, end: done, fail: silent }); later(silent, 1800); }
function next() { quiet(); if (s.i + 1 < s.c.L.length) { s.i++; turn(); } else finish(); }
function finish() { const own = s.c.L.map((l, i) => i).filter(i => s.c.L[i].who === s.me), P = app.P(), tested = own.some(i => s.scores[i] != null);
  if (tested) { const pc = Math.round(own.reduce((n, i) => n + (s.scores[i] || 0), 0) / own.length * 100), b = P.spoke[s.c.id] ||= {}; b[s.me] = Math.max(b[s.me] || 0, pc); app.award(5); }
  s.end = true; app.go('talk'); }
function judge(heard) { const l = L(), r = window.HP_MATCH(l.toks.map(t => ({ cn: t.w, p: DICT[t.w].p, name: DICT[t.w].pos === 'name' })), heard); return { ...r, heard }; }
function settle(r) { s.res = r; s.scores[s.i] = Math.max(s.scores[s.i] || 0, r.score); L().toks.forEach((t, k) => { if (r.words[k] === 'miss') s.hard[t.w] = s.i; else if (r.words[k] === 'ok') delete s.hard[t.w]; }); redraw(); }

/* ---------- listening ---------- */
const giveUp = m => { typing = true; why = m; quiet(); redraw(); };
function listen() { quiet(); s.res = null; s.msg = ''; const g = gen; let alts = [], live = false, timer = 0;
  try { rec = new Rec(); } catch (e) { return giveUp('This browser can\'t listen.'); }
  const r = rec; r.lang = 'zh-CN'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
  const end = () => { if (g !== gen) return; gen++; clearTimeout(timer); rec = null;
    if (alts.length) return settle(alts.map(judge).sort((a, b) => b.score - a.score)[0]);
    s.quiet = (s.quiet || 0) + 1; s.msg = s.quiet > 1 ? 'Still nothing. You can type instead.' : 'I didn\'t hear anything. Tap to try again.'; redraw(); };
  r.onstart = r.onaudiostart = () => { live = true; };
  r.onresult = e => { if (g !== gen) return; live = true; s.quiet = 0; const parts = [...e.results]; alts = [parts.map(p => p[0].transcript).join('')];
    if (parts.length === 1) alts = [...parts[0]].map(a => a.transcript);
    alts = alts.filter(t => t.trim()); const el = $('#live'); if (el && alts.length) el.textContent = alts[0];
    clearTimeout(timer); timer = setTimeout(() => { try { r.stop(); } catch (x) {} setTimeout(end, 700); }, 1400); }; // Safari may not stop by itself
  r.onerror = e => { if (g !== gen || e.error === 'no-speech' || e.error === 'aborted') return;
    giveUp({ 'not-allowed': 'The microphone is off for this app.', 'service-not-allowed': 'Voice recognition isn\'t available here. On iPhone, try Safari with Siri or Dictation turned on.', 'audio-capture': 'No microphone was found.', network: 'Voice recognition needs a connection.', 'language-not-supported': 'This browser can\'t recognise Chinese.' }[e.error] || 'Voice recognition stopped working.'); };
  r.onend = end;
  try { r.start(); } catch (e) { return giveUp('Voice recognition isn\'t available here.'); }
  setTimeout(() => { if (g === gen && !live) giveUp('Voice recognition didn\'t start.'); }, 8000);
  redraw(); }

/* ---------- actions; returns true when it handled one ---------- */
document.addEventListener('submit', e => { if (e.target.id !== 'sform') return; e.preventDefault(); const t = $('#stext').value.trim(); if (t) { app.stop(); settle(judge(t)); } });
function act(a, b) { switch (a) {
  case 'speak': quiet(); s = null; app.go('speak'); break;
  case 'spick': open(b.dataset.t); break;
  case 'sclose': s = null; app.go('speak', true); break;
  case 'srole': begin(b.dataset.t); break;
  case 'shear': speakLine(false); if (mine()) redraw(); break;
  case 'shide': s.hide = !s.hide; redraw(); break;
  case 'stype': quiet(); typing = !typing; why = ''; redraw(); if (typing) $('#stext').focus(); break;
  case 'smic': if (rec) { try { rec.stop(); } catch (e) {} } else listen(); break;
  case 'sagain': s.res = null; if (typing) redraw(); else listen(); break;
  case 'snext': next(); break;
  case 'ssave': Object.entries(s.hard).forEach(([w, i]) => { if (!app.P().saved[w]) keep(w, s.c.id, i); }); s.hard = {}; app.save(); app.go('talk'); break;
  default: return false;
} return true; }
const open = id => { s = { c: byId[id], pick: true }; app.go('speak', true); };
document.addEventListener('visibilitychange', () => { if (document.hidden && s?.me && !s.end) { const was = rec; quiet(); if (was) redraw(); } });

F.openSpeak = open;
F.speaking = () => !!(s?.me && !s.end);
return { act, html: v => v === 'talk' && s?.me ? talk() : list(), mount(v) { if (v === 'talk') dress(); }, leave() { quiet(); if (s?.me) s = null; } };
};
