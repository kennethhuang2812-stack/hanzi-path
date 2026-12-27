// Checks how speaking practice marks what it heard.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const window = {};
for (const f of ['feed/dict.js', 'feed/clips.js', 'feed/sounds.js', 'feed/match.js']) new Function('window', readFileSync(new URL('../' + f, import.meta.url), 'utf8'))(window);
const dict = new Map(window.HP_WORDS.split('\n').map(l => l.split('|')).map(r => [r[0], { cn: r[0], p: r[1], name: r[2] === 'name' }]));
const words = zh => zh.split(' ').map(t => dict.get(t.replace(/[，。！？、…]+$/, '')));
const hear = (zh, heard) => window.HP_MATCH(words(zh), heard);

test('every line scores full marks when heard exactly, in characters or typed pinyin', () => {
  for (const c of window.HP_CLIPS) for (const [, zh] of c.lines) {
    assert.equal(hear(zh, zh.replace(/ /g, '')).score, 1, zh);
    assert.equal(hear(zh, words(zh).map(w => w.p.replace(/\d/g, '')).join(' ')).score, 1, zh);
  }
});
test('words that sound the same count, whatever characters the phone picks', () => assert.equal(hear('我 叫 小橘。', '我教小菊').score, 1));
test('digits count as spoken numbers', () => { assert.equal(hear('八 点 了！', '8点了').score, 1); assert.equal(hear('十 块 钱。', '10块钱').score, 1); });
test('the right sound in another tone is marked as a tone problem', () => assert.deepEqual(hear('要 糖 吗？', '要汤吗').words, ['ok', 'tone', 'ok']));
test('missing words are marked, extra words are ignored', () => assert.deepEqual(hear('我 不 喜欢 水。', '嗯我不水').words, ['ok', 'ok', 'miss', 'ok']));
test('an unrelated answer fails', () => assert.ok(hear('你 喜欢 游泳 吗？', '今天天气很好').score < .3));
test('a dropped final r still counts', () => assert.equal(hear('快 点儿！', '快点').score, 1));
test('names are not marked', () => assert.deepEqual(hear('我 叫 鸭鸭。', '我叫').words, ['ok', 'ok', 'name']));
