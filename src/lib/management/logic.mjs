// 学员管理页的纯逻辑：项目库整理、截止日期排序与筛选、CSV 导出。
import {finalDeadline} from '../tracker/school-list.mjs';

export const TIERS = [['', '—'], ['reach', '冲刺'], ['match', '稳健'], ['safety', '保底']];
export const RESULTS = [['', '—'], ['admit', '录取'], ['reject', '拒绝'], ['waitlist', '等待']];
const label = (pairs, v) => (pairs.find(([k]) => k === v) || ['', ''])[1].replace('—', '');

// 浏览器本地的今天，YYYY-MM-DD
export function localToday(d = new Date()) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export const daysLeft = (deadline, today) =>
  (deadline ? Math.round((Date.parse(`${deadline}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000) : null);

// 排序键：还没到的截止日期按日期从近到远，然后是已过期的，最后是没填日期的。
export const deadlineKey = (deadline, today) => (!deadline ? '9' : deadline < today ? `8${deadline}` : deadline);
export const sortByDeadline = (rows, today) =>
  [...rows].sort((a, b) => deadlineKey(a.deadline, today).localeCompare(deadlineKey(b.deadline, today)) || a.name.localeCompare(b.name));

// 未来 n 天内截止（含今天），不含已过期和没日期的
export const dueWithin = (rows, today, n) => rows.filter((r) => {
  const d = daysLeft(r.deadline, today);
  return d !== null && d >= 0 && d <= n;
});

// tracker 项目库 → 后端项目库的行。截止日期取最后一轮（最终截止）。
export function catalogFromTracker(data) {
  return data.rows.map((r) => ({
    id: r.id,
    name: `${r.school} ${r.program}`,
    deadline: finalDeadline(r),
    portalUrl: r.apply || '',
    siteUrl: r.site || '',
    ieltsReq: (r.lang && r.lang.ielts && r.lang.ielts.cell) || '',
  }));
}

// 后端项目库和 tracker 不一致时才需要同步（管理员手改的日期不算）
export function catalogNeedsSync(local, remote) {
  const byId = new Map(remote.map((r) => [r.id, r]));
  return local.some((l) => {
    const r = byId.get(l.id);
    return !r || r.name !== l.name || r.baseDeadline !== l.deadline || r.portalUrl !== l.portalUrl || r.siteUrl !== l.siteUrl || r.ieltsReq !== l.ieltsReq;
  });
}

const yes = (v) => (v ? '是' : '否');
// 导出只含进度，不含申请系统的账号密码
export function toCsv(rows) {
  const head = ['申请项目', '截止日期', 'SOP 已提交', 'PS 已提交', 'CV 已提交', '申请 Portal', '项目官网', '档位', '雅思要求', '推荐信', '成绩单', '语言成绩送分', '申请费', '已提交', '录取结果'];
  const body = rows.map((r) => [
    r.name, r.deadline, yes(r.sop), yes(r.ps), yes(r.cv), r.portalUrl, r.siteUrl, label(TIERS, r.tier), r.ieltsReq,
    `${r.recReceived}/${r.recNeeded}`, yes(r.transcript), yes(r.scoreSent), yes(r.feePaid), yes(r.submitted), label(RESULTS, r.result),
  ]);
  // 以 = + - @ 开头的内容前面加撇号，避免被 Excel 当公式执行
  const esc = (v) => `"${String(v ?? '').replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
  return [head, ...body].map((line) => line.map(esc).join(',')).join('\n');
}
