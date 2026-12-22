// The dictionaries agree with meta.json: every file there, of the right size, only the language's letters, no word
// twice, flags only of the kinds the language declares, and a sensible share of common words.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const FLAGS = { feminine: 1, plural: 2, conjugated: 4, proper: 8 };
const read = f => readFileSync(new URL(`../dict/${f}`, import.meta.url), 'utf8');
const meta = JSON.parse(read('meta.json'));

test('every language and length: its two files, as meta.json says', () => {
  for (const [code, l] of Object.entries(meta)) {
    assert.ok(l.letters && l.sources && l.flags.every(f => FLAGS[f]), `${code}: letters, sources, flags`);
    const allowed = l.flags.reduce((m, f) => m | FLAGS[f], 0),
      ok = new RegExp(`^[${l.letters}]+$`);
    for (const [len, { words, common }] of Object.entries(l.lengths)) {
      const text = read(`${code}-${len}.txt`).trim(),
        flags = read(`${code}-${len}.f.txt`).trim();
      assert.ok(ok.test(text), `${code}-${len}: only its letters`);
      assert.equal(text.length, words * +len, `${code}-${len}: ${words} words of ${len} letters`);
      assert.equal(flags.length, words, `${code}-${len}: one flag per word`);
      assert.equal(new Set(text.match(new RegExp(`.{${len}}`, 'g'))).size, words, `${code}-${len}: no word twice`);
      assert.ok(
        [...flags].every(c => c.charCodeAt(0) >= 48 && ((c.charCodeAt(0) - 48) & ~allowed) === 0),
        `${code}-${len}: only the flags it declares`,
      );
      assert.ok(common > 0 && common <= words, `${code}-${len}: common words`);
    }
  }
});

test('no file that meta.json does not describe', () => {
  for (const f of readdirSync(new URL('../dict/', import.meta.url))) {
    if (f === 'meta.json') continue;
    const m = f.match(/^([a-z]{2})-(\d+)(\.f)?\.txt$/);
    assert.ok(m && meta[m[1]]?.lengths[m[2]], f);
  }
});
