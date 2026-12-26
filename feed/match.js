// Compares what the phone heard with the line the learner was asked to say. No page access, so it can be tested alone.
// HP_MATCH(words, heard) → { words: ['ok' | 'tone' | 'miss' | 'name'], score: 0..1 }
//   words  [{ cn, p, name }] with numbered pinyin, e.g. { cn: '你好', p: 'ni3 hao3' }
//   heard  characters from speech recognition or a Chinese keyboard, or typed pinyin
{
const SOUND = {}; // character → ['ni3', …]
for (const [, s, t, cs] of window.HP_SOUNDS.matchAll(/([a-z]+)([1-5])([^a-z ]+)/g)) for (const c of cs) (SOUND[c] ||= []).push(s + t);
const NUM = '零一二三四五六七八九';
const digits = s => s.replace(/\d+/g, d => { const n = +d; if (n > 99) return [...d].map(x => NUM[x]).join(''); const t = n / 10 | 0, u = n % 10; return n < 10 ? NUM[n] : (t > 1 ? NUM[t] : '') + '十' + (u ? NUM[u] : ''); });
const base = s => s.slice(0, -1), tone = s => s.slice(-1);
// 1 same sound, .8 same syllable in another tone, 0 different. A neutral tone matches any tone.
const alike = (want, ch, c) => { if (ch === c) return 1; let best = 0; for (const s of SOUND[ch] || []) if (base(s) === base(want)) { if (tone(s) === tone(want) || tone(want) === '5' || tone(s) === '5') return 1; best = .8; } return best; };
const plain = s => s.normalize('NFD').replace(/u\u0308/g, 'v').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ü/g, 'v').replace(/[^a-z]/g, '');

window.HP_MATCH = (words, heard) => {
  const scored = words.map(w => w.name ? 'name' : 'miss'), total = words.filter(w => !w.name).length || 1;
  const done = () => ({ words: scored, score: scored.reduce((n, s) => n + (s === 'ok' ? 1 : s === 'tone' ? .8 : 0), 0) / total });
  if (/[a-zà-ǜ]/i.test(heard) && !/[\u4e00-\u9fff]/.test(heard)) { // typed pinyin: letters only, in order
    const h = plain(heard); let at = 0;
    words.forEach((w, i) => { const k = plain(w.p), j = k ? h.indexOf(k, at) : -1; if (j >= 0) { at = j + k.length; if (!w.name) scored[i] = 'ok'; } });
    return done();
  }
  const H = [...digits(heard)].filter(c => /[\u4e00-\u9fff]/.test(c));
  // The spoken "r" ending (儿) is optional.
  const W = words.flatMap((w, i) => w.p.split(' ').map((s, k) => ({ s, c: [...w.cn][k], i }))).filter(x => x.s !== 'r5');
  const D = Array.from({ length: W.length + 1 }, () => new Float32Array(H.length + 1));
  for (let a = W.length - 1; a >= 0; a--) for (let b = H.length - 1; b >= 0; b--) { const v = alike(W[a].s, H[b], W[a].c); D[a][b] = Math.max(D[a + 1][b], D[a][b + 1], v ? v + D[a + 1][b + 1] : 0); }
  const got = W.map(() => 0);
  for (let a = 0, b = 0; a < W.length && b < H.length;) { const v = alike(W[a].s, H[b], W[a].c); if (v && Math.abs(D[a][b] - v - D[a + 1][b + 1]) < 1e-4) { got[a] = v; a++; b++; } else if (D[a][b] === D[a + 1][b]) a++; else b++; }
  words.forEach((w, i) => { if (w.name) return; const g = got.filter((_, k) => W[k].i === i); scored[i] = g.some(v => !v) ? 'miss' : g.some(v => v < 1) ? 'tone' : 'ok'; });
  return done();
};
}
