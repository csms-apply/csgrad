import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sortByDeadline, dueWithin, daysLeft, catalogFromTracker, catalogNeedsSync, toCsv, localToday} from './logic.mjs';

const today = '2026-12-01';
const row = (name, deadline, extra = {}) => ({name, deadline, sop: false, ps: false, cv: false, portalUrl: '', siteUrl: '', tier: '', ieltsReq: '',
  recNeeded: 0, recReceived: 0, transcript: false, scoreSent: false, feePaid: false, submitted: false, result: '', ...extra});

test('截止日期从近到远：未截止的在前，已过期的其次，没日期的最后', () => {
  const rows = [row('无日期', ''), row('已过期', '2026-11-20'), row('B', '2026-12-15'), row('今天', '2026-12-01'), row('A', '2026-12-15'), row('明年', '2027-01-05')];
  assert.deepEqual(sortByDeadline(rows, today).map((r) => r.name), ['今天', 'A', 'B', '明年', '已过期', '无日期']);
  assert.equal(rows[0].name, '无日期'); // 不改原数组
});

test('未来 7 天 / 30 天筛选：含今天和第 n 天，不含已过期和没日期的', () => {
  const rows = [row('过期', '2026-11-30'), row('今天', '2026-12-01'), row('第7天', '2026-12-08'), row('第8天', '2026-12-09'), row('第30天', '2026-12-31'), row('无', '')];
  assert.deepEqual(dueWithin(rows, today, 7).map((r) => r.name), ['今天', '第7天']);
  assert.deepEqual(dueWithin(rows, today, 30).map((r) => r.name), ['今天', '第7天', '第8天', '第30天']);
  assert.equal(daysLeft('2027-01-01', today), 31);
  assert.equal(daysLeft('', today), null);
  assert.equal(localToday(new Date(2026, 11, 1, 23, 30)), '2026-12-01');
});

test('项目库：每个 tracker 项目一行，日期是纯日期且取最后一轮，链接只有 http(s)', () => {
  const data = JSON.parse(fs.readFileSync(new URL('../tracker/school-list.json', import.meta.url)));
  const catalog = catalogFromTracker(data);
  assert.equal(catalog.length, data.rows.length);
  assert.equal(new Set(catalog.map((c) => c.id)).size, catalog.length);
  for (const c of catalog) {
    assert.ok(c.name.trim());
    assert.match(c.deadline, /^(\d{4}-\d{2}-\d{2})?$/);
    assert.match(c.portalUrl, /^(https?:\/\/\S+)?$/);
    assert.match(c.siteUrl, /^(https?:\/\/\S+)?$/);
    assert.ok(c.id.length <= 80 && c.name.length <= 200);
  }
  const multi = data.rows.find((r) => !r.halt && r.rounds.length > 1);
  assert.equal(catalog.find((c) => c.id === multi.id).deadline, multi.rounds.map((x) => x.date).sort().pop());

  const remote = catalog.map((c) => ({...c, baseDeadline: c.deadline, deadlineOverride: ''}));
  assert.equal(catalogNeedsSync(catalog, remote), false);
  // 管理员手改的日期不触发同步
  assert.equal(catalogNeedsSync(catalog, remote.map((r, i) => (i ? r : {...r, deadline: '2030-01-01', deadlineOverride: '2030-01-01'}))), false);
  assert.equal(catalogNeedsSync(catalog, remote.slice(1)), true);
  assert.equal(catalogNeedsSync(catalog, remote.map((r, i) => (i ? r : {...r, baseDeadline: '2030-01-01'}))), true);
});

test('CSV：表头和进度齐全，转义引号和公式，不含账号密码', () => {
  const csv = toCsv([row('CMU "MSCS"', '2026-12-10', {sop: true, tier: 'reach', recNeeded: 3, recReceived: 2, result: 'admit', ieltsReq: '=1+1',
    hasCred: true, account: 'alice', password: 'S3cret'})]);
  const [head, line] = csv.split('\n');
  assert.equal(head.split(',').length, 15);
  assert.ok(line.startsWith('"CMU ""MSCS""","2026-12-10","是","否","否"'));
  assert.ok(line.includes('"冲刺"') && line.includes('"2/3"') && line.includes('"录取"') && line.includes(`"'=1+1"`));
  assert.ok(!csv.includes('S3cret') && !csv.includes('alice') && !/密码|账号/.test(csv));
});
