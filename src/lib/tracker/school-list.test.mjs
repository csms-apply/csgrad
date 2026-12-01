import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodeShare, encodeShare, enCell, shortCell, searchIndex, matches, picksFromLegacyCards, finalDeadline, finalDeadlineKey, UI} from './school-list.mjs';

const data = JSON.parse(fs.readFileSync(new URL('./school-list.json', import.meta.url)));
const row = (name) => data.rows.find((r) => r.name === name);

test('share links round-trip ids, still open older links with a title, and reject junk', () => {
  const ids = [row('mscs@cmu').id, row('mscs@columbia').id, row('eecs@mit').id];
  const code = encodeShare(ids, data.order);
  assert.match(code, /^[0-9A-Za-z]{1,14}$/);
  assert.deepEqual([...decodeShare(`?s=${code}`, '', data.order).ids].sort(), [...ids].sort());
  // Every program picked still fits in a short code.
  assert.ok(encodeShare(data.order, data.order).length <= 14);
  // Links made before ?s= existed: CMU MSCS + Columbia MSCS, one with an old title suffix.
  const old = [row('mscs@cmu').id, row('mscs@columbia').id].sort();
  assert.deepEqual([...decodeShare('', '#pick-CAAAAAAAAAAgAAA', data.order).ids].sort(), old);
  assert.deepEqual([...decodeShare('', '#pick-CAAAAAAAAAAgAAA.5oiR55qEMjdGYWxs', data.order).ids].sort(), old);
  assert.equal(decodeShare('?s=0', '', data.order), null);
  assert.equal(decodeShare('?s=a-b', '', data.order), null);
  assert.equal(decodeShare('', '#pick-AAAA', data.order), null);
  assert.equal(decodeShare('', '#courses', data.order), null);
  assert.equal(decodeShare('', '#pick-!!', data.order), null);
});

test('data is consistent: every row is in the append-only share order and has an English label', () => {
  assert.deepEqual([...data.order].sort(), data.rows.map((r) => r.id).sort());
  for (const r of data.rows) for (const x of r.rounds) assert.ok(!/\p{Script=Han}/u.test(x.label) || data.en[x.label], x.label);
});

test('language cells: English abbreviations and short table form', () => {
  assert.equal(enCell('96(阅读26 口语22 其余24)'), '96(R 26 S 22 others 24)');
  assert.equal(enCell('口语23 阅读/听力22 写作24'), 'S 23 R/L 22 W 24');
  assert.equal(enCell('无'), 'None');
  assert.equal(enCell('无', 'ja'), 'なし');
  assert.equal(enCell('无', 'es'), 'Ninguno');
  assert.equal(enCell('96(阅读26 口语22 其余24)', 'vi'), '96(R 26 S 22 còn lại 24)');
  assert.equal(shortCell('96(阅读26 口语22 其余24)', 'zh'), '96*');
  assert.equal(shortCell('口语23 阅读/听力22 写作24', 'zh'), '口语23*');
  assert.equal(shortCell('S 23 R/L 22 W 24', 'en'), 'S 23*');
  assert.equal(shortCell('7(口语 6.5)', 'zh'), '7(口语 6.5)');
});

test('search matches Chinese aliases, prefixes and Latin substrings', () => {
  const cmu = searchIndex(row('mscs@cmu'));
  assert.ok(matches(cmu, '卡梅'));
  assert.ok(matches(cmu, 'cmu mscs'));
  assert.ok(matches(cmu, 'scs'));
  assert.ok(!matches(cmu, '斯坦福'));
});

test('old kanban cards from the program library become picks', () => {
  const cards = JSON.stringify([{slug: '/SS/cmu mscs'}, {slug: ''}, {school: 'Custom'}, {slug: '/SS/cmu mscs'}]);
  assert.deepEqual(picksFromLegacyCards(cards, data.rows), [row('mscs@cmu').id]);
  assert.deepEqual(picksFromLegacyCards('not json', data.rows), []);
  // UCLA MEng moved from B+ to A+ after some cards were saved.
  assert.deepEqual(picksFromLegacyCards(JSON.stringify([{slug: '/B+/UCLA MENG'}]), data.rows), [row('meng@ucla').id]);
  // Pages moved from /<tier>/<file name> to /<tier>/<kebab-case> (briefly /programs/<kebab-case>), and Rics became rice.
  assert.deepEqual(picksFromLegacyCards(JSON.stringify([{slug: '/programs/cmu-mscs'}, {slug: '/B+/Rics MCS'}, {slug: '/B/USC CS37'}]), data.rows),
    [row('mscs@cmu').id, data.rows.find((r) => r.slug === '/B+/rice-mcs').id, data.rows.find((r) => r.slug === '/B/usc-cs28').id]);
});

test('all UI copy has the same keys', () => {
  for (const l of ['ko', 'vi', 'ja', 'es']) assert.deepEqual(Object.keys(UI[l]).sort(), Object.keys(UI.zh).sort(), l);
  assert.deepEqual(Object.keys(UI.en).filter((k) => !k.endsWith('One')).sort(), Object.keys(UI.zh).sort());
});

test('final deadline is the latest round; sorting puts open ones first, then passed, then programs without a date', () => {
  assert.equal(finalDeadline({rounds: [{date: '2026-12-01'}, {date: '2027-03-01'}]}), '2027-03-01');
  assert.equal(finalDeadline({rounds: [{date: '2027-03-01'}, {date: '2026-12-01'}]}), '2027-03-01');
  assert.equal(finalDeadline({rounds: []}), '');
  assert.equal(finalDeadline({halt: true, rounds: [{date: '2027-03-01'}]}), '');
  const rows = [
    {id: 'none', rounds: []},
    {id: 'late', rounds: [{date: '2026-12-15'}, {date: '2027-04-01'}]},
    {id: 'passed', rounds: [{date: '2026-11-01'}]},
    {id: 'soon', rounds: [{date: '2026-12-15'}]},
    {id: 'halt', halt: true, rounds: []},
  ];
  const isPast = (d) => d < '2026-11-30';
  const sorted = [...rows].sort((a, b) => finalDeadlineKey(a, isPast).localeCompare(finalDeadlineKey(b, isPast)));
  assert.deepEqual(sorted.map((r) => r.id), ['soon', 'late', 'passed', 'none', 'halt']);
  // Real data: every date is ISO, so string order is date order.
  for (const r of data.rows) for (const x of r.rounds) assert.match(x.date, /^\d{4}-\d{2}-\d{2}$/);
});
