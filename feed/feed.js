// Watch feed, Explore, word cards and flashcards. Speaking practice is in speak.js. index.html calls HPFeed(app) once and passes the shared state in.
// app: { P() progress, save(), grade(word, ok), speak(text), stop(), voice(), tts(), audioOK(), py(pinyin), today(), award(xp), go(view) }
window.HPFeed = app => {
const CLIPS = window.HP_CLIPS, art = window.HP_ART;
const DICT = {}, CHARS = {};
window.HP_WORDS.split('\n').forEach(l => { const [cn, p, pos, en, hsk, freq, ex, exEn] = l.split('|'); DICT[cn] = { cn, p, py: app.py(p), pos, en, hsk: +hsk || 0, freq: +freq || 0, ex, exEn }; });
window.HP_CHARS.split('\n').forEach(l => { const [c, p, en] = l.split('|'); CHARS[c] = { c, py: app.py(p), en }; });
const FREQ = ['', 'Less common', 'Common', 'Very common'];
const PUNCT = /[，。！？、：…]+$/;
const byId = {};
CLIPS.forEach(c => {
  byId[c.id] = c; c.web = !!(c.yt || c.tt); c.tall ||= !!c.tt; // web: plays in YouTube's or TikTok's own player
  if (c.hear) c.lines = [[null, c.hear, '']]; // no captions, just words to listen for
  c.L = c.lines.map(([who, zh, en, o = {}]) => { const toks = zh.split(' ').map(t => { const w = t.replace(PUNCT, ''); return { w, tail: t.slice(w.length) }; }); return { who, toks, en, o, text: toks.map(t => t.w + t.tail).join('') }; });
  c.words = [...new Set(c.L.flatMap(l => l.toks.map(t => t.w)))];
  // Clip level: the lowest HSK level that covers about 85% of its listed words.
  const lv = c.words.map(w => DICT[w].hsk).filter(Boolean).sort((a, b) => a - b);
  c.hsk = c.level || lv[Math.min(lv.length - 1, Math.floor(lv.length * .85))];
});
const PITCH = { cat: 1.15, duck: 1.4, rabbit: 1.7, tortoise: .6, mum: .95 };
const RATES = [1, .75, .5, 1.25];

const I = {
  replay: '<path d="M5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M7.8 2.6v4.3h4.3"/>',
  mark: '<path d="M6.5 3.5h11v17L12 16.2 6.5 20.5z"/>',
  on: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.4 4.4 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>',
  off: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const $ = (s, r = document) => r.querySelector(s);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const known = w => !!app.P().know[w];
const savedWords = () => Object.keys(app.P().saved);
const due = () => savedWords().filter(w => (app.P().words[w]?.d ?? 0) <= app.today());

/* ---------- playback state ---------- */
let list = [], cur = -1, line = 0, gen = 0, timers = [], playing = false, unlocked = false, card = null, menu = false, warned = false, start = null;
let flash = null;
const later = (f, ms) => { const g = gen; timers.push(setTimeout(() => g === gen && f(), ms)); };
const halt = () => { gen++; timers.forEach(clearTimeout); timers = []; app.stop(); const v = vid(); if (v) v.pause(); holdTube(); };
const slideEl = n => $(`.slide[data-n="${n}"]`);
const vid = () => cur < 0 ? null : $('video', slideEl(cur) || document);
const clip = () => byId[list[cur]];
const hasSound = () => unlocked && !app.P().fs.mute;

/* ---------- feed order: unwatched first, easiest and most familiar first; then endless reshuffles ---------- */
const familiar = c => c.words.filter(w => known(w) || (app.P().words[w]?.b ?? 0) > 0).length / c.words.length;
const usable = () => navigator.onLine === false ? CLIPS.filter(c => !c.web) : CLIPS; // real videos need a connection
const firstPass = () => { const seen = app.P().seen, rank = c => (seen[c.id] ? 100 + seen[c.id] - app.today() : 0) + c.hsk - 3 * familiar(c); const from = c => c.kind === 'drama' ? 0 : c.tt ? 1 : c.kind === 'donghua' ? 2 : c.yt ? 3 : 4, piles = [[], [], [], [], []], all = []; usable().sort((a, b) => rank(a) - rank(b)).forEach(c => piles[from(c)].push(c));
  while (piles.some(p => p.length)) piles.forEach(p => all.push(...p.splice(0, 1))); // drama, TikTok, donghua, other video, drawn clip, and round again
  const fresh = c => !seen[c.id]; return [...all.filter(fresh), ...all.filter(c => !fresh(c))].map(c => c.id); };
const more = () => { let n = shuffle(usable().map(c => c.id)); while (n.length > 1 && n[0] === list[list.length - 1]) n = shuffle(n); list.push(...n); };

/* ---------- markup ---------- */
const caption = (c, i) => { const P = app.P(), l = c.L[i];
  return `<p class="zh">${l.toks.map((t, k) => `<span class="tk"><button class="tok${known(t.w) ? ' known' : ''}${P.saved[t.w] ? ' kept' : ''}" data-act="tok" data-w="${t.w}" data-k="${k}">${P.py ? `<span class="tpy">${known(t.w) ? '&nbsp;' : DICT[t.w].py}</span>` : ''}<span class="h">${t.w}</span></button>${t.tail ? `<i class="h">${t.tail}</i>` : ''}</span>`).join('')}</p>${P.fs.en && l.en ? `<p class="tr">${l.en}</p>` : ''}`; };
const thumb = c => c.tt ? `<div class="cover h"><b>${c.title}</b></div>` : `<img src="https://i.ytimg.com/vi/${c.yt}/hqdefault.jpg" alt="" loading="lazy">`; // TikTok's own covers expire
const site = c => c.tt ? 'TikTok' : 'YouTube', source = c => c.tt ? `https://www.tiktok.com/${c.by}/video/${c.tt}` : `https://www.youtube.com/watch?v=${c.yt}`;
const slide = n => { const c = byId[list[n]], P = app.P();
  if (c.web) return `<div class="pic" data-act="fpause"><div class="tv">${thumb(c)}</div></div>
<div class="low"><div class="tnote" role="status"></div><div class="fhead"><span class="lev">HSK ${c.hsk}</span><b class="h">${c.title}</b><span>${c.en}</span></div>
<div class="rail"><button data-act="freplay" aria-label="${c.hear ? 'Back 5 seconds' : 'Replay this line'}">${ic('replay')}</button><button data-act="fmenu" aria-label="Caption settings">Aa</button>${c.tt ? '' : '<button data-act="frate" aria-label="Playback speed"></button>'}<button data-act="fmark" aria-label="Bookmark clip" aria-pressed="${!!P.marks[c.id]}">${ic('mark')}</button><a href="${source(c)}" target="_blank" rel="noopener"><b>Open in ${site(c)}</b><span>${c.by}${c.license ? ` · ${c.license}` : ''}</span></a></div>
${c.hear ? `<p class="listen">${c.about ? 'Words for this clip' : 'Listen for these words'}</p>` : ''}<div class="cap" data-size="${P.fs.size}"></div>${c.hear ? '' : `<div class="segs">${c.L.map(() => '<i></i>').join('')}</div>`}</div>`;
  return `<div class="pic" data-act="fpause">${c.video ? `<video src="${c.video}" playsinline preload="auto" muted></video>` : art.scene(c, 's' + n)}</div><div class="scrim"></div>
<button class="bigplay" data-act="fpause" aria-label="Play">${ic('play')}</button>
<div class="low"><div class="side"><div class="fhead"><span class="lev">HSK ${c.hsk}</span><b class="h">${c.title}</b><span>${c.en}</span></div><div class="rail"><button data-act="fspeak" aria-label="Act out this scene">${ic('mic')}</button><button data-act="freplay" aria-label="Replay this line">${ic('replay')}</button><button data-act="fmenu" aria-label="Caption settings">Aa</button><button data-act="frate" aria-label="Playback speed"></button><button data-act="fmark" aria-label="Bookmark clip" aria-pressed="${!!P.marks[c.id]}">${ic('mark')}</button></div></div>
<div class="cap" data-size="${P.fs.size}"></div><div class="segs">${c.L.map(() => '<i></i>').join('')}</div></div>`; };

function build() { // keep only the clips next to the current one in the page
  list.forEach((_, n) => { const el = slideEl(n); if (!el) return; const near = Math.abs(n - cur) <= 1;
    if (near && !el.firstChild) { const c = byId[list[n]]; el.classList.toggle('tube', c.web); el.classList.toggle('tall', !!c.tall); el.innerHTML = slide(n); showLine(n, 0); } else if (!near && el.firstChild) el.innerHTML = ''; });
}
function grow() { const f = $('#feed'), from = f.children.length; more(); f.insertAdjacentHTML('beforeend', list.slice(from).map((_, i) => `<section class="slide" data-n="${from + i}"></section>`).join('')); }

// Set props, faces and camera for line i of a drawn clip.
function stage(el, c, i, s) { const l = c.L[i];
  el.querySelectorAll('[data-l]').forEach(e => { const [a, b] = e.dataset.l.split('-'); e.classList.toggle('on', i >= +a && i <= +b); });
  el.querySelectorAll('.ch').forEach(e => { e.dataset.face = l.o[e.dataset.who] || 'open'; e.classList.remove('talk'); });
  const x = art.SETS[c.scene].cast.find(k => k[0] === l.who)[1];
  const tx = Math.min(0, Math.max(400 - 400 * s, 200 - x * s)), ty = Math.min(0, Math.max(780 - 780 * s, 390 - 400 * s));
  $('.cam', el).style.transform = `translate(${tx}px,${ty}px) scale(${s})`; }
function showLine(n, i) { const el = slideEl(n), c = byId[list[n]], l = c.L[i]; if (!el?.firstChild) return;
  const pic = $('.pic', el); pic.dataset.line = i;
  $('.cap', el).innerHTML = caption(c, i); $('.cap', el).scrollTop = 0;
  el.querySelectorAll('.segs i').forEach((s, k) => s.className = k <= i ? 'on' : '');
  if (!c.video && !c.web) stage(el, c, i, i ? 1.13 : 1); }

function paint() { const el = slideEl(cur); if (!el?.firstChild) return; const P = app.P(), mute = !hasSound();
  el.classList.toggle('paused', !playing && !card && !menu); el.classList.toggle('carded', !!card || menu); $('.pic', el).classList.toggle('live', playing);
  document.body.classList.toggle('tubed', clip().web); if (clip().web) tubeNote();
  const snd = $('.snd'); snd.innerHTML = ic(mute ? 'off' : 'on') + (!unlocked && !P.fs.mute ? '<span>Tap for sound</span>' : ''); snd.setAttribute('aria-label', mute ? 'Turn sound on' : 'Mute');
  const speed = $('[data-act=frate]', el); if (speed) speed.textContent = P.fs.rate + '×';
  $('[data-act=fmark]', el).setAttribute('aria-pressed', !!P.marks[clip().id]);
  $('.cap', el).dataset.size = P.fs.size; }

/* ---------- playback ---------- */
const lit = k => slideEl(cur)?.querySelectorAll('.tok').forEach((t, j) => t.classList.toggle('now', j === k));
const talk = on => { const w = clip().L[line].who; slideEl(cur)?.querySelectorAll('.ch').forEach(e => e.classList.toggle('talk', on && e.dataset.who === w)); };
const tokAt = (l, ch) => { let n = 0; for (let k = 0; k < l.toks.length; k++) { n += l.toks[k].w.length + l.toks[k].tail.length; if (ch < n) return k; } return -1; };

// Speak a line in its character's voice.
function say(l, rate, on) { const v = app.voice(), tts = app.tts();
  if (v) { const u = new SpeechSynthesisUtterance(l.text); u.voice = v; u.lang = v.lang; u.rate = .9 * rate; u.pitch = PITCH[l.who] || 1;
    u.onstart = on.start; u.onboundary = e => on.word(tokAt(l, e.charIndex)); u.onend = on.end; u.onerror = on.fail;
    say.u = u; // Safari drops the events of an utterance nothing refers to
    speechSynthesis.speak(u);
  } else if (tts) { on.start(); tts.speak(l.text, { language: 'zh-CN', rate: Math.min(1.5, Math.max(.7, rate)) }).then(on.end, on.fail); } else on.fail(); }
function play(i = line) { halt(); if (cur < 0) return; const c = clip(); line = i; playing = true; showLine(cur, i); paint();
  if (c.video) return playVideo(c);
  if (c.web) return playTube(c);
  const l = c.L[i], rate = app.P().fs.rate, est = 700 + [...l.text].length * 270 / rate, g = gen; let ended = false;
  const done = () => { if (ended || g !== gen) return; ended = true; talk(false); lit(-1); later(next, 450 / rate); };
  const silent = () => { talk(true); let n = 0; l.toks.forEach((t, k) => { later(() => lit(k), n * 270 / rate); n += t.w.length + t.tail.length; }); later(done, est); };
  if (!hasSound() || !app.audioOK()) return silent();
  let begun = false; const g1 = f => (...a) => { if (g === gen) f(...a); };
  say(l, rate, { start: g1(() => { begun = true; talk(true); later(done, est * 2.5 + 2500); }), word: g1(k => lit(k)), end: done, fail: g1(() => { if (!begun) { begun = true; silent(); } }) });
  later(() => { if (!begun) { begun = true; silent(); } }, 1800); }

function playVideo(c) { const v = vid(), g = gen, at = c.L[line].o.at; v.muted = !hasSound(); v.playbackRate = app.P().fs.rate; v.currentTime = at[0];
  v.ontimeupdate = () => { if (g !== gen) return; const k = c.L.findIndex(l => v.currentTime >= l.o.at[0] && v.currentTime < l.o.at[1]); if (k > line) { line = k; showLine(cur, k); } if (v.ended || v.currentTime >= c.L[c.L.length - 1].o.at[1]) { v.ontimeupdate = null; finished(); } };
  v.play().catch(() => { if (g === gen) { playing = false; paint(); } }); }

/* ---------- YouTube and TikTok videos: always in their own player, with nothing drawn over it ---------- */
let tube = null, ytApi = null; // tube: the one live player, { n: its slide, p: player, ready, held, slow, broken, timer }
const loadYT = () => ytApi ||= new Promise((ok, fail) => { if (window.YT?.Player) return ok();
  window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ytApi = null; s.remove(); fail(); }; document.head.append(s); });
// TikTok's player behind the same few methods as YouTube's. It is steered by messages: developers.tiktok.com/doc/embed-player
class TikTokPlayer {
  constructor(box, id, events) { this.t = 0; this.s = -1; this.f = document.createElement('iframe'); this.f.allow = 'autoplay; fullscreen'; this.f.title = 'TikTok video'; this.f.src = `https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0&controls=1`; // without autoplay it often never reports ready
    this.on = e => { if (e.source !== this.f.contentWindow || e.origin !== 'https://www.tiktok.com' || !e.data?.['x-tiktok-player']) return; const { type, value } = e.data;
      if (type === 'onPlayerReady') events.onReady(); else if (type === 'onStateChange') events.onStateChange({ data: this.s = value });
      else if (type === 'onCurrentTime') this.t = value.currentTime; else if (type === 'onPlayerError') events.onError(); else if (type === 'onMute' && !value) events.onSound(); };
    addEventListener('message', this.on); box.replaceWith(this.f); }
  send(type, value) { this.f.contentWindow?.postMessage({ type, value, 'x-tiktok-player': true }, 'https://www.tiktok.com'); }
  playVideo() { this.send('play'); } pauseVideo() { this.send('pause'); } seekTo(t) { this.t = t; this.send('seekTo', t); }
  mute() { this.send('mute'); } unMute() { this.send('unMute'); } setPlaybackRate() {}
  getCurrentTime() { return this.t; } getPlayerState() { return this.s; }
  destroy() { removeEventListener('message', this.on); this.f.remove(); }
}
function dropTube() { const t = tube; if (!t) return; tube = null; clearInterval(t.timer); clearTimeout(t.wait); clearTimeout(t.quiet); try { t.p?.destroy(); } catch (e) {} t.host?.remove(); }
function holdTube() { if (!tube) return; tube.held = true; clearTimeout(tube.wait); if (tube.ready) tube.p.pauseVideo(); }
function tuneTube() { if (!tube?.ready) return; hasSound() ? tube.p.unMute() : tube.p.mute(); tube.p.setPlaybackRate(app.P().fs.rate); }
function tubeNote() { // one line above the title when something needs a tap
  const e = $('.tnote', slideEl(cur)); if (!e) return;
  const t = tube?.broken ? tube.broken : tube?.slow ? 'Tap the video if it hasn’t started' : playing && tube?.hushed && hasSound() ? 'Tap the speaker on the video for sound' : playing && !unlocked && !app.P().fs.mute ? '<button data-act="fsound">Tap for sound</button>' : '';
  if (e.innerHTML !== t) e.innerHTML = t; }
function playTube(c) { playing = false; // true once YouTube says it is playing
  if (tube?.n !== cur) { dropTube(); const t = tube = { n: cur }, el = slideEl(cur);
    t.host = document.createElement('div'); t.host.className = 'yt'; t.host.append(document.createElement('div')); $('.tv', el).append(t.host);
    const broke = m => { if (tube !== t) return; clearTimeout(t.wait); t.slow = false; t.broken = m; playing = false; paint(); };
    const events = { onSound: () => { if (tube === t && t.hushed) { t.hushed = false; paint(); } }, onReady: () => { if (tube !== t) return; t.ready = true; if (!t.held) runTube(c); }, onStateChange: e => tube === t && tubeState(c, e.data), onError: () => broke(`${site(c)} can’t play this one here. Swipe up for the next.`) };
    if (c.tt) t.p = new TikTokPlayer(t.host.firstChild, c.tt, events);
    else loadYT().then(() => { if (tube !== t) return;
      t.p = new YT.Player(t.host.firstChild, { width: '100%', height: '100%', videoId: c.yt, host: 'https://www.youtube-nocookie.com', playerVars: { playsinline: 1, rel: 0, start: c.hear ? 0 : c.L[0].o.at[0] }, events });
    }, () => broke('No connection to YouTube. Swipe up for the next clip.'));
    t.timer = setInterval(() => followTube(c), 250); }
  const t = tube; t.held = false; clearTimeout(t.wait); t.wait = setTimeout(() => { if (tube === t && !playing) { t.slow = true; tubeNote(); } }, 5000);
  if (t.ready) runTube(c); paint(); }
function runTube(c) { const t = tube, p = t.p; if (t.broken) return; clearTimeout(t.quiet); tuneTube();
  if (!c.hear) { const at = c.L[line].o.at; if (Math.abs(p.getCurrentTime() - at[0]) > .5) p.seekTo(at[0], true); }
  p.playVideo();
  if (c.tt && hasSound()) t.quiet = setTimeout(() => { if (tube === t && !playing && !t.held) { t.hushed = true; p.mute(); p.playVideo(); } }, 2500); } // a blocked start with sound still works muted
function tubeState(c, s) { // 0 ended, 1 playing, 2 paused, 3 loading; -1 also covers adverts
  if (s === 1) { if (tube.held) { if (card || menu) return tube.p.pauseVideo(); tube.held = false; } clearTimeout(tube.wait); tube.slow = false; playing = true; paint(); }
  else if (s === 2) { playing = false; paint(); }
  else if (s === 0) finished(); }
function followTube(c) { if (!tube.ready || !playing || c.hear || tube.p.getPlayerState() !== 1) return; const t = tube.p.getCurrentTime();
  if (t >= c.L[c.L.length - 1].o.at[1]) return finished();
  const k = c.L.findIndex(l => t >= l.o.at[0] && t < l.o.at[1]); if (k >= 0 && k !== line) { line = k; showLine(cur, k); } }

const next = () => line + 1 < clip().L.length ? play(line + 1) : finished();
function finished() { const P = app.P(), c = clip(), t = app.today();
  if (P.seen[c.id] !== t) { const first = !Object.keys(P.seen).length; P.seen[c.id] = t; app.award(2); if (first) toast('Swipe up for the next clip', 'up'); }
  if (c.web) { halt(); playing = false; line = 0; return paint(); } // no looping: that would replay the adverts
  const v = vid(); if (v) v.pause(); later(() => play(0), 900); }
const pause = () => { halt(); playing = false; talk(false); lit(-1); paint(); };
function moveTo(n) { if (n === cur || !list[n]) return; closeCard(true); menu = false; $('.fmenu')?.remove(); halt(); dropTube(); slideEl(cur)?.querySelector('.pic')?.classList.remove('live'); cur = n; line = 0; if (n >= list.length - 3) grow(); build(); play(0); }

/* ---------- word card ---------- */
const saveBtn = w => app.P().saved[w] ? `<button class="cbtn kept" data-act="csave">${ic('check')}Saved</button>` : `<button class="cbtn main" data-act="csave">Save</button>`;
function tabBody() { const d = DICT[card.w];
  if (card.tab === 'chars') return `<ul class="chs">${[...d.cn].map(ch => { const c = CHARS[ch] || { py: d.py, en: d.en }, also = Object.keys(DICT).filter(w => w !== d.cn && w.length > 1 && w.includes(ch)).slice(0, 3); return `<li><b class="h">${ch}</b><span><em>${c.py}</em> ${c.en}${also.length ? `<small>Also in <span class="h">${also.join('、')}</span></small>` : ''}</span></li>`; }).join('')}</ul>`;
  const ex = (zh, en) => `<li><button data-act="csay" data-t="${zh}" aria-label="Play sentence">${ic('on')}</button><span><span class="h">${zh.replace(d.cn, `<mark>${d.cn}</mark>`)}</span><small>${en}</small></span></li>`;
  if (card.tab === 'use') { const l = clip().L[line]; return `<ul class="uses">${ex(d.ex, d.exEn)}${clip().hear ? '' : ex(l.text, l.en)}</ul>`; }
  return `<p class="cen">${d.en}</p><p class="cmeta">${[d.pos[0].toUpperCase() + d.pos.slice(1), d.hsk && 'HSK ' + (d.hsk > 6 ? '7–9' : d.hsk), FREQ[d.freq]].filter(Boolean).join(' · ')}</p>`; }
function drawCard() { const el = slideEl(cur), d = DICT[card.w]; $('.wcard', el)?.remove(); const tok = $(`.tok[data-k="${card.k}"]`, el), box = el.getBoundingClientRect();
  el.querySelectorAll('.tok').forEach(t => t.classList.toggle('sel', t === tok));
  $('.low', el).insertAdjacentHTML('afterbegin', `<div class="wcard" role="dialog" aria-label="${d.cn}"><div class="ctop"><div><b class="h">${d.cn}</b><span>${d.py}</span></div><button class="cspk" data-act="csay" data-t="${d.cn}" aria-label="Play word">${ic('on')}</button><button class="cx" data-act="cclose" aria-label="Close">${ic('x')}</button></div>
<div class="ctabs" role="tablist">${[['mean', 'Meaning'], ['chars', 'Characters'], ['use', 'Usage']].map(([k, t]) => `<button role="tab" aria-selected="${card.tab === k}" data-act="ctab" data-t="${k}">${t}</button>`).join('')}</div><div class="cbody">${tabBody()}</div>
<div class="crow"><button class="cbtn" data-act="cknow" aria-pressed="${known(d.cn)}">${known(d.cn) ? ic('check') + 'Known' : 'I know this'}</button>${saveBtn(d.cn)}</div><i class="nub"></i></div>`);
  if (clip().web) return; // a sheet below the player, placed by feed.css
  const w = $('.wcard', el), r = tok.getBoundingClientRect(), wl = w.getBoundingClientRect(); w.style.bottom = ($('.low', el).getBoundingClientRect().bottom - r.top + 12) + 'px'; w.style.maxHeight = (r.top - box.top - 24) + 'px';
  $('.nub', w).style.left = Math.min(wl.width - 26, Math.max(12, r.left + r.width / 2 - wl.left - 9)) + 'px'; }
function openCard(b) { menu = false; $('.fmenu')?.remove(); halt(); playing = false; card = { w: b.dataset.w, k: +b.dataset.k, tab: 'mean' }; talk(false); lit(-1); drawCard(); paint(); if (hasSound()) app.speak(card.w); }
function closeCard(quiet) { if (!card) return; card = null; const el = slideEl(cur); $('.wcard', el)?.remove(); el?.querySelectorAll('.sel').forEach(t => t.classList.remove('sel')); if (!quiet) play(line); }
const recap = () => { const el = slideEl(cur); $('.cap', el).innerHTML = caption(clip(), line); if (card) drawCard(); };

function keep(w, c = clip().id, l = line) { const P = app.P();
  if (P.saved[w]) return drop(w);
  P.saved[w] = { c, l }; delete P.know[w];
  if (!P.words[w]) { P.words[w] = { b: 0, d: app.today(), n: 0, x: 0, l: 0 }; P.saved[w].f = 1; }
  toast('Added to your flashcards', 'check'); }
function drop(w) { const P = app.P(), s = P.saved[w]; delete P.saved[w]; if (s?.f && !P.words[w]?.n) delete P.words[w]; }

function toast(t, icon) { $('.toast')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${icon ? ic(icon) : ''}${t}</div>`); const e = $('.toast'); setTimeout(() => e.remove(), 2600); }
function drawMenu() { $('.fmenu')?.remove(); const P = app.P(); if (!menu) return; const sw = (k, on, t) => `<button class="sw" role="switch" aria-checked="${on}" data-act="fset" data-t="${k}">${t}<i></i></button>`;
  $('.low', slideEl(cur)).insertAdjacentHTML('afterbegin', `<div class="fmenu"><div class="sizes" role="group" aria-label="Text size">${[0, 1, 2].map(s => `<button data-act="fsize" data-i="${s}" aria-pressed="${P.fs.size === s}" style="font-size:${15 + s * 5}px" aria-label="${['Small', 'Medium', 'Large'][s]} text">字</button>`).join('')}</div>${sw('py', P.py, 'Pinyin')}${sw('en', P.fs.en, 'English')}</div>`); }

/* ---------- daily goal: minutes spent watching or speaking ---------- */
const spent = () => app.P().mins[app.today()] || 0, left = () => Math.max(0, app.P().fs.goal * 60 - spent());
function drawGoal() { const e = $('.goal'); if (!e) return; const s = left(), g = app.P().fs.goal; e.innerHTML = `<span>${s ? Math.ceil(s / 60) + ' min left' : 'Goal done'}</span><i><b style="width:${Math.min(100, spent() / g / .6)}%"></b></i>`; }
function drawGoals() { $('.gmenu')?.remove(); if (!goals) return; const g = app.P().fs.goal;
  $('.top2').insertAdjacentHTML('beforeend', `<div class="gmenu"><b>Minutes a day</b><div class="sizes">${[5, 10, 20, 30].map(n => `<button data-act="fgoal" data-i="${n}" aria-pressed="${g === n}">${n}</button>`).join('')}</div></div>`); }
let goals = false, ticks = 0;
setInterval(() => { if (document.hidden || !(playing || api.speaking?.())) return; const P = app.P(), t = app.today(), before = left(); P.mins[t] = spent() + 1;
  if (before && !left()) { app.award(5); toast('Daily goal reached. +5 XP', 'check'); } else if (++ticks % 15 === 0) app.save(); drawGoal(); }, 1000);

/* ---------- explore ---------- */
let level = 0, query = '', kind = '';
const KINDS = { '': 'Everything', tiktok: 'TikTok', drama: 'Dramas', donghua: 'Donghua', cartoon: 'Cartoons', story: 'Stories', song: 'Songs', people: 'Real people' }, isKind = (c, k) => !k || (k === 'tiktok' ? !!c.tt : (c.kind || 'cartoon') === k);
const topBar = v => `<div class="top2"><button class="goal" data-act="fgoals" aria-label="Daily goal"></button><div class="split"><button data-act="feed" ${v === 'feed' ? 'aria-current="page"' : ''}>For you</button><button data-act="explore" ${v === 'explore' ? 'aria-current="page"' : ''}>Explore</button></div>${v === 'feed' ? '<button class="snd" data-act="fsound" aria-label="Sound"></button>' : '<span class="snd0"></span>'}</div>`;
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\s，。！？'’]/g, '');
CLIPS.forEach(c => { c.find = flat([c.title, c.en, c.by || '', ...c.L.flatMap(l => [l.text, l.en]), ...c.words.flatMap(w => [DICT[w].py, DICT[w].en])].join('|')); });
function grid() { const P = app.P(), q = flat(query), cs = CLIPS.filter(c => (!level || c.hsk === level) && isKind(c, kind) && c.find.includes(q));
  return cs.map((c, i) => `<button data-act="fopen" data-t="${c.id}">${pic({ c: c.id, l: 0 }, 'e' + i)}<span class="lev">HSK ${c.hsk}</span>${P.seen[c.id] ? `<span class="seen" aria-label="Watched">${ic('check')}</span>` : ''}<b class="h">${c.title}</b><span>${c.en}</span></button>`).join('') || `<p class="mute none">No clips match. Try another word or level.</p>`; }
const explore = () => { const ls = [...new Set(CLIPS.map(c => c.hsk))].sort(); return `${topBar('explore')}<div class="wrap pg explore"><input class="ty" id="find" type="search" placeholder="Search for a word" value="${query.replace(/[&"<]/g, c => `&#${c.charCodeAt()};`)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search clips"><div class="levels kinds" role="group" aria-label="Kind of clip">${Object.entries(KINDS).map(([k, t]) => `<button data-act="fkind" data-t="${k}" aria-pressed="${kind === k}">${t}</button>`).join('')}</div><div class="levels" role="group" aria-label="Level">${[0, ...ls].map(n => `<button data-act="flevel" data-i="${n}" aria-pressed="${level === n}">${n ? 'HSK ' + n : 'All levels'}</button>`).join('')}</div><div class="marks" id="grid">${grid()}</div></div>`; };
document.addEventListener('input', e => { if (e.target.id === 'find') { query = e.target.value; $('#grid').innerHTML = grid(); dress($('#grid')); } });

/* ---------- flashcards ---------- */
const still = (s, uid) => { const c = byId[s.c]; return c.web ? thumb(c) : c.video ? `<video src="${c.video}#t=${c.L[s.l].o.at[0]}" muted playsinline preload="metadata"></video>` : art.scene(c, uid); };
function dress(root) { root.querySelectorAll('[data-still]').forEach(e => { const [id, l] = e.dataset.still.split(':'), o = byId[id].L[+l].o; e.querySelectorAll('[data-l]').forEach(x => { const [a, b] = x.dataset.l.split('-'); x.classList.toggle('on', +l >= +a && +l <= +b); }); e.querySelectorAll('.ch').forEach(x => x.dataset.face = o[x.dataset.who] || 'open'); }); }
const pic = (s, uid) => !byId[s.c] ? '<div class="still"><div class="cover"></div></div>' : `<div class="still" data-still="${s.c}:${s.l}" data-line="${s.l}">${still(s, uid)}</div>`;
function deck() { const P = app.P(), ws = savedWords(), d = due(), t = app.today(), marks = Object.keys(P.marks).filter(id => byId[id]); // a clip can be taken out after it was saved
  return `<div class="wrap pg deck"><h1>Flashcards</h1><p class="mute">${ws.length ? `${ws.length} saved ${ws.length === 1 ? 'word' : 'words'} · ${d.length} to review today` : 'Every word you save while watching becomes a card here.'}</p>
${ws.length ? `<button class="btn" data-act="fcstart">${d.length ? `Review ${d.length} ${d.length === 1 ? 'card' : 'cards'}` : 'Practise anyway'}</button><ul class="saved">${ws.map((w, i) => { const r = P.words[w], n = r.d - t; return `<li>${pic(P.saved[w], 'd' + i)}<button class="sw1" data-act="csay" data-t="${w}"><b class="h">${w}</b><span>${DICT[w].py} · ${DICT[w].en}</span><small>${n <= 0 ? 'Due now' : 'Next in ' + n + (n === 1 ? ' day' : ' days')}</small></button><button class="ib" data-act="fcdrop" data-w="${w}" aria-label="Remove ${w}">${ic('x')}</button></li>`; }).join('')}</ul>` : `<button class="btn" data-act="feed">Start watching</button>`}
${marks.length ? `<h2>Bookmarked clips</h2><div class="marks">${marks.map((id, i) => `<button data-act="fopen" data-t="${id}">${pic({ c: id, l: 0 }, 'm' + i)}<b class="h">${byId[id].title}</b><span>${byId[id].en}</span></button>`).join('')}</div>` : ''}</div>`; }
function flashcard() { const P = app.P(), w = flash.q[flash.i];
  if (!w) return `<div class="wrap done"><span class="bigseal h">完成</span><h1>Cards done</h1><p class="mute">${flash.ok} remembered${flash.again ? `, ${flash.again} to see again` : ''}. Cards you remember come back after 1, 2, 4, 7, 15 and then 30 days.</p><button class="btn" data-act="feed">Back to watching</button></div>`;
  const d = DICT[w], s = P.saved[w], from = byId[s.c], l = !from || from.hear ? { text: d.ex, en: d.exEn } : from.L[s.l];
  return `<div class="wrap fc"><div class="ltop"><button class="ib" data-act="cards" aria-label="Stop reviewing">${ic('x')}</button><div class="prog"><i style="width:${flash.i / flash.q.length * 100}%"></i></div><span class="mute">${flash.i + 1}/${flash.q.length}</span></div>
<div class="fcard" ${flash.open ? '' : 'data-act="fcflip"'}>${pic(s, 'f')}<div class="fbody"><b class="h big">${w}</b>${flash.open ? `<span class="py">${d.py}</span><p class="en">${d.en}</p><p class="from"><span class="h">${l.text.replace(w, `<mark>${w}</mark>`)}</span><small>${l.en}</small></p>` : `<p class="from"><span class="h">${l.text.replace(w, `<mark>${w}</mark>`)}</span></p>`}</div></div></div>
<div class="foot"><div class="wrap">${flash.open ? `<button class="btn ghost" data-act="fcno">Forgot</button><button class="btn" data-act="fcyes">Remembered</button>` : `<button class="btn" data-act="fcflip">Show answer</button>`}</div></div>`; }
function answer(ok) { const w = flash.q[flash.i]; app.grade({ cn: w }, ok); if (ok) flash.ok++; else { flash.again++; if (!flash.re[w]) { flash.re[w] = 1; flash.q.push(w); } } flash.i++; flash.open = false; if (flash.i >= flash.q.length) app.award(Math.max(2, flash.ok)); app.go('flash'); }

/* ---------- actions; returns true when it handled one ---------- */
let swallow = false;
document.addEventListener('click', e => { if (unlocked || !e.isTrusted) return; unlocked = true; if (cur < 0) return;
  if (!app.audioOK() && !warned) { warned = true; toast('No Chinese voice found on this device'); }
  const a = e.target.closest('[data-act]')?.dataset.act; swallow = a === 'fpause' || a === 'fsound'; if (swallow) { if (app.P().fs.mute && a === 'fsound') { app.P().fs.mute = false; app.save(); } play(0); } }, true);
function act(a, b) { const P = app.P(); if (swallow) { swallow = false; if (a === 'fpause' || a === 'fsound') return true; }
  switch (a) {
    case 'feed': app.go('feed'); break;
    case 'cards': app.go('cards'); break;
    case 'explore': app.go('explore'); break;
    case 'flevel': level = +b.dataset.i; app.go('explore'); break;
    case 'fkind': kind = b.dataset.t; app.go('explore'); break;
    case 'fspeak': api.openSpeak(clip().id); break;
    case 'fgoals': goals = !goals; drawGoals(); break;
    case 'fgoal': P.fs.goal = +b.dataset.i; app.save(); goals = false; drawGoals(); drawGoal(); break;
    case 'fopen': start = b.dataset.t; app.go('feed'); break;
    case 'fpause': if (goals) { goals = false; drawGoals(); } else if (card) closeCard(); else if (menu) { menu = false; drawMenu(); play(line); } else playing ? pause() : play(line); break;
    case 'fsound': P.fs.mute = !P.fs.mute; app.save(); if (clip().web) tuneTube(); if (card || menu || clip().web) paint(); else play(line); break;
    case 'freplay': closeCard(true); menu = false; drawMenu(); if (clip().hear && tube?.ready) tube.p.seekTo(Math.max(0, tube.p.getCurrentTime() - 5), true); play(line); break;
    case 'frate': P.fs.rate = RATES[(RATES.indexOf(P.fs.rate) + 1) % RATES.length]; app.save(); if (clip().web) tuneTube(); if (card || menu || !playing || clip().web) paint(); else play(line); break;
    case 'fmark': { const id = clip().id; if (P.marks[id]) delete P.marks[id]; else { P.marks[id] = 1; toast('Clip bookmarked in Cards', 'check'); } app.save(); paint(); break; }
    case 'fmenu': if (menu) { menu = false; drawMenu(); play(line); } else { closeCard(true); pause(); menu = true; drawMenu(); paint(); } break;
    case 'fsize': P.fs.size = +b.dataset.i; app.save(); drawMenu(); paint(); break;
    case 'fset': if (b.dataset.t === 'py') P.py = !P.py; else P.fs.en = !P.fs.en; app.save(); recap(); drawMenu(); break;
    case 'tok': if (card && card.k === +b.dataset.k) closeCard(); else openCard(b); break;
    case 'cclose': closeCard(); break;
    case 'ctab': card.tab = b.dataset.t; drawCard(); $(`[data-act=ctab][data-t=${card.tab}]`)?.focus({ preventScroll: true }); break;
    case 'csay': app.speak(b.dataset.t); break;
    case 'csave': keep(card.w); app.save(); app.badge(); recap(); break;
    case 'cknow': { const w = card.w; if (P.know[w]) delete P.know[w]; else { P.know[w] = 1; drop(w); toast('Got it. Pinyin hidden for ' + w, 'check'); } app.save(); app.badge(); recap(); break; }
    case 'fcstart': { const d = due(); flash = { q: shuffle(d.length ? d : savedWords()).slice(0, 20), i: 0, open: false, ok: 0, again: 0, re: {} }; app.go('flash'); break; }
    case 'fcflip': flash.open = true; app.go('flash'); app.speak(flash.q[flash.i]); break;
    case 'fcyes': answer(true); break;
    case 'fcno': answer(false); break;
    case 'fcdrop': drop(b.dataset.w); app.save(); app.go('cards'); break;
    default: return false;
  } return true; }
document.addEventListener('keydown', e => { if (cur < 0) return; if (e.key === 'Escape') { if (card) closeCard(); else if (menu) act('fmenu'); return; }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); slideEl(cur + (e.key === 'ArrowDown' ? 1 : -1))?.scrollIntoView({ behavior: 'smooth' }); }
  else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); act('fpause'); } });
document.addEventListener('visibilitychange', () => { if (cur < 0) return; if (document.hidden) { if (playing) { pause(); act.resume = true; } } else if (act.resume) { act.resume = false; if (!card && !menu) play(line); } });

const api = {
  DICT, byId, due, act,
  kit: { $, ic, toast, stage, say, keep, scene: art.scene, SETS: art.SETS },
  // Called on every render of a feed view, after its markup is in the page.
  html: v => v === 'feed' ? '<div class="feed" id="feed"></div>' + topBar(v) : v === 'explore' ? explore() : v === 'cards' ? deck() : flashcard(),
  mount(v) { drawGoal(); if (v !== 'feed') return dress(document);
    list = firstPass(); if (start) { list = [start, ...list.filter(x => x !== start)]; start = null; }
    const f = $('#feed'); f.innerHTML = list.map((_, n) => `<section class="slide" data-n="${n}"></section>`).join('');
    let tick = 0; f.onscroll = () => { cancelAnimationFrame(tick); tick = requestAnimationFrame(() => { if (cur >= 0) moveTo(Math.round(f.scrollTop / f.clientHeight)); }); };
    dropTube(); cur = 0; line = 0; build(); play(0); },
  leave() { if (cur >= 0) { halt(); dropTube(); document.body.classList.remove('tubed'); $('.toast')?.remove(); } cur = -1; card = null; menu = false; goals = false; playing = false; }
};
return api;
};
