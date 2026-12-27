// Checks the clip scripts against the dictionary. Run: node --test tests/content.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const window = {};
for (const f of ['feed/dict.js', 'feed/clips.js', 'feed/videos.js', 'feed/art.js']) new Function('window', read(f))(window);
const words = new Map(window.HP_WORDS.split('\n').map(l => l.split('|')).map(r => [r[0], r]));
const chars = new Map(window.HP_CHARS.split('\n').map(l => l.split('|')).map(r => [r[0], r]));
const tokens = c => (c.hear ? [c.hear] : c.lines.map(l => l[1])).flatMap(l => l.split(' ').map(t => t.replace(/[，。！？、：…]+$/, '')));

test('every word in every clip has a dictionary entry', () => {
  for (const c of window.HP_CLIPS) for (const w of tokens(c)) assert.ok(words.has(w), `${c.id}: ${w}`);
});
test('dictionary entries are complete', () => {
  for (const [w, r] of words) {
    assert.equal(r.length, 8, w);
    assert.equal(r[1].split(' ').length, [...w].length, `pinyin syllables: ${w}`);
    for (const s of r[1].split(' ')) assert.match(s, /^[a-zv]+[1-5]$/, w);
    assert.ok(r[6].includes(w), `example does not use ${w}`);
    if ([...w].length > 1) for (const ch of w) assert.ok(chars.has(ch), `character ${ch} in ${w}`);
  }
});
test('clips are well formed', () => {
  assert.equal(new Set(window.HP_CLIPS.map(c => c.id)).size, window.HP_CLIPS.length);
  for (const c of window.HP_CLIPS) {
    if (c.yt || c.tt) continue;
    assert.ok(c.video || window.HP_ART.SETS[c.scene], c.id);
    const cast = c.video ? null : window.HP_ART.SETS[c.scene].cast.map(k => k[0]);
    for (const [who, , en, o] of c.lines) {
      assert.ok(en, c.id);
      if (c.video) assert.ok(o.at[1] > o.at[0], c.id);
      else { assert.ok(cast.includes(who), `${c.id}: ${who}`); for (const k of Object.keys(o)) assert.ok(cast.includes(k), `${c.id}: ${k}`); }
    }
  }
});
test('YouTube and TikTok videos are well formed', () => {
  const tubes = window.HP_CLIPS.filter(c => c.yt || c.tt);
  assert.equal(new Set(tubes.map(c => c.yt || c.tt)).size, tubes.length);
  for (const c of tubes) {
    assert.ok(!c.yt !== !c.tt, `${c.id}: one player`);
    if (c.yt) assert.match(c.yt, /^[\w-]{11}$/, c.id);
    else { assert.match(c.tt, /^\d{19}$/, c.id); assert.match(c.by, /^@[\w.]+$/, c.id); assert.ok(c.hear, `${c.id}: TikTok clips list words only`); }
    assert.ok(c.by && c.title && c.en, c.id);
    assert.ok(['story', 'song', 'people', 'drama', 'cartoon'].includes(c.kind), c.id);
    assert.ok(!c.hear !== !c.lines, `${c.id}: needs captions or words, not both`);
    if (!c.lines) continue;
    assert.equal(c.license, 'CC BY', `${c.id}: captions need a licence that allows reuse`);
    let end = 0;
    for (const [, , en, o] of c.lines) { assert.ok(en, c.id); assert.ok(o.at[0] >= end && o.at[1] > o.at[0], `${c.id}: ${o.at}`); end = o.at[1]; }
  }
});
test('the offline cache lists every feed file the page loads', () => {
  const sw = read('sw.js');
  for (const [, f] of read('index.html').matchAll(/(?:src|href)="(feed\/[^"]+)"/g)) assert.ok(sw.includes(`'./${f}'`), f);
});
