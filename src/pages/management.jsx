import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import BrowserOnly from '@docusaurus/BrowserOnly';
import SignInButtons from '@site/src/lib/auth/SignInButtons';
import { startOAuth } from '@site/src/lib/auth/oauth';
import { signOut } from '@site/src/lib/dp/api';
import trackerData from '@site/src/lib/tracker/school-list.json';
import { searchIndex, matches } from '@site/src/lib/tracker/school-list.mjs';
import {
  TIERS, RESULTS, localToday, daysLeft, sortByDeadline, dueWithin, catalogFromTracker, catalogNeedsSync, toCsv,
} from '@site/src/lib/management/logic.mjs';
import * as api from '@site/src/lib/management/api';
import styles from './management.module.css';

const ERRORS = {
  unauthorized: '登录已过期，请刷新页面重新登录',
  not_invited: '这个账号还没有被邀请',
  forbidden: '没有权限',
  forbidden_field: '这一项只有老师能改',
  invalid_field: '格式不对，没有保存',
  invalid_email: '邮箱格式不对',
  already_invited: '这个邮箱已经在名单里了',
  already_added: '已经添加过这个项目',
  missing_name: '项目名称不能为空',
  too_many_programs: '项目数量已达上限',
  encryption_not_configured: '服务器还没有配置加密密钥，暂时不能保存账号密码',
  bad_origin: '请求被拒绝，请刷新页面再试',
};
const errText = (err) => ERRORS[err.message] || `出错了：${err.message}`;

// tracker 的搜索索引带中文别名（“卡梅”“斯坦福”），按项目库 id 复用
const SEARCH = new Map(trackerData.rows.map((r) => [r.id, searchIndex(r)]));

// 失焦时保存的输入框
function Field({ value, onSave, multiline, ...rest }) {
  const [v, setV] = useState(value ?? '');
  useEffect(() => setV(value ?? ''), [value]);
  const props = {
    className: styles.input,
    value: v,
    onChange: (e) => setV(e.target.value),
    onBlur: () => { if (v !== (value ?? '')) onSave(v); },
    ...rest,
  };
  return multiline ? <textarea rows={3} {...props} /> : <input {...props} />;
}

function Check({ checked, onChange, label, disabled }) {
  return (
    <input type="checkbox" className={styles.check} checked={!!checked} disabled={disabled} aria-label={label} title={label}
      onChange={(e) => onChange(e.target.checked)} />
  );
}

function Select({ value, options, onChange, label }) {
  return (
    <select className={styles.select} value={value} aria-label={label} onChange={(e) => onChange(e.target.value)}>
      {options.map(([k, text]) => <option key={k} value={k}>{text}</option>)}
    </select>
  );
}

function ExtLink({ href }) {
  return /^https?:\/\//i.test(href || '')
    ? <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">打开</a>
    : <span className={styles.muted}>—</span>;
}

function Days({ deadline, today, done }) {
  const d = daysLeft(deadline, today);
  if (d === null) return null;
  if (done) return <span className={styles.daysDone}>已提交</span>;
  if (d < 0) return <span className={styles.daysPast}>已过</span>;
  return <span className={d <= 3 ? styles.daysHot : d <= 7 ? styles.daysWarm : styles.days}>{d === 0 ? '今天' : `${d} 天`}</span>;
}

// ---------------- 账号密码 ----------------
function Credentials({ program, onSaved, onError }) {
  const [cred, setCred] = useState(null);
  const [show, setShow] = useState(false);
  const [state, setState] = useState('');

  async function open() {
    try {
      setCred(program.hasCred ? await api.getCredentials(program.id) : { account: '', password: '' });
    } catch (e) { onError(e); }
  }
  async function save() {
    setState('saving');
    try {
      const r = await api.saveCredentials(program.id, cred.account, cred.password);
      onSaved(r.hasCred);
      setState('saved');
    } catch (e) { setState(''); onError(e); }
  }

  if (!cred) {
    return <button type="button" className={styles.ghost} onClick={open}>{program.hasCred ? '查看账号密码' : '添加账号密码'}</button>;
  }
  const set = (patch) => { setCred({ ...cred, ...patch }); setState(''); };
  return (
    <div className={styles.cred}>
      <input className={styles.input} placeholder="账号" autoComplete="off" value={cred.account} onChange={(e) => set({ account: e.target.value })} />
      <input className={styles.input} placeholder="密码" autoComplete="new-password" type={show ? 'text' : 'password'}
        value={cred.password} onChange={(e) => set({ password: e.target.value })} />
      <button type="button" className={styles.ghost} onClick={() => setShow(!show)}>{show ? '隐藏' : '显示'}</button>
      <button type="button" className={styles.primary} disabled={state === 'saving'} onClick={save}>{state === 'saved' ? '已保存' : '保存'}</button>
    </div>
  );
}

// ---------------- 添加项目 ----------------
function AddProgram({ catalog, taken, onAdd }) {
  const [q, setQ] = useState('');
  const term = q.trim();
  const hits = term
    ? catalog.filter((c) => !taken.has(c.id) && (SEARCH.has(c.id) ? matches(SEARCH.get(c.id), term) : c.name.toLowerCase().includes(term.toLowerCase()))).slice(0, 8)
    : [];
  const pick = (body) => { onAdd(body); setQ(''); };
  return (
    <div className={styles.add}>
      <input className={styles.input} placeholder="添加项目：搜学校或项目，如 CMU、斯坦福" value={q} onChange={(e) => setQ(e.target.value)} />
      {term && (
        <div className={styles.hits}>
          {hits.map((c) => (
            <button type="button" key={c.id} className={styles.hit} onClick={() => pick({ catalogId: c.id })}>
              <span>{c.name}</span><span className={styles.muted}>{c.deadline || '暂无日期'}</span>
            </button>
          ))}
          <button type="button" className={styles.hit} onClick={() => pick({ name: term })}>
            <span>库里没有，手动添加「{term}」</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------- 学员的选校表 ----------------
function ProgramRows({ p, today, admin, open, onToggle, onPatch, onDelete, onError }) {
  const canEditInfo = admin || !p.catalogId;
  const counts = Array.from({ length: 10 }, (_, i) => [String(i), String(i)]);
  return (
    <>
      <tr className={p.submitted ? styles.rowDone : undefined}>
        <td className={styles.name}>{p.name}{!p.catalogId && <span className={styles.custom}>自建</span>}</td>
        <td className={styles.date}>{p.deadline || <span className={styles.muted}>未定</span>} <Days deadline={p.deadline} today={today} done={p.submitted} /></td>
        <td><Check label="SOP 已提交" checked={p.sop} onChange={(v) => onPatch({ sop: v })} /></td>
        <td><Check label="PS 已提交" checked={p.ps} onChange={(v) => onPatch({ ps: v })} /></td>
        <td><Check label="CV 已提交" checked={p.cv} onChange={(v) => onPatch({ cv: v })} /></td>
        <td><ExtLink href={p.portalUrl} /></td>
        <td><ExtLink href={p.siteUrl} /></td>
        <td><Select label="档位" value={p.tier} options={TIERS} onChange={(v) => onPatch({ tier: v })} /></td>
        <td className={styles.ielts}>{p.ieltsReq || <span className={styles.muted}>—</span>}</td>
        <td><Check label="已提交申请" checked={p.submitted} onChange={(v) => onPatch({ submitted: v })} /></td>
        <td><Select label="录取结果" value={p.result} options={RESULTS} onChange={(v) => onPatch({ result: v })} /></td>
        <td><button type="button" className={styles.ghost} aria-expanded={open} onClick={onToggle}>{open ? '收起' : '更多'}</button></td>
      </tr>
      {open && (
        <tr className={styles.detailRow}>
          <td colSpan={12}>
            <div className={styles.detail}>
              <div className={styles.group}>
                <span className={styles.groupTitle}>材料</span>
                <label className={styles.inline}>推荐信
                  <Select label="推荐信已到" value={String(p.recReceived)} options={counts} onChange={(v) => onPatch({ recReceived: Number(v) })} />
                  /
                  <Select label="推荐信需要" value={String(p.recNeeded)} options={counts} onChange={(v) => onPatch({ recNeeded: Number(v) })} />
                  封
                </label>
                <label className={styles.inline}><Check label="成绩单" checked={p.transcript} onChange={(v) => onPatch({ transcript: v })} />成绩单</label>
                <label className={styles.inline}><Check label="语言成绩送分" checked={p.scoreSent} onChange={(v) => onPatch({ scoreSent: v })} />语言成绩送分</label>
                <label className={styles.inline}><Check label="申请费" checked={p.feePaid} onChange={(v) => onPatch({ feePaid: v })} />申请费</label>
              </div>
              <div className={styles.group}>
                <span className={styles.groupTitle}>申请系统账号</span>
                <Credentials program={p} onError={onError} onSaved={(hasCred) => onPatch({ hasCred }, true)} />
              </div>
              {canEditInfo && (
                <div className={styles.group}>
                  <span className={styles.groupTitle}>项目信息</span>
                  <div className={styles.infoGrid}>
                    <label>名称<Field value={p.name} onSave={(v) => onPatch({ name: v })} /></label>
                    <label>截止日期<Field type="date" value={p.deadline} onSave={(v) => onPatch({ deadline: v })} /></label>
                    <label>申请 Portal<Field type="url" placeholder="https://" value={p.portalUrl} onSave={(v) => onPatch({ portalUrl: v })} /></label>
                    <label>项目官网<Field type="url" placeholder="https://" value={p.siteUrl} onSave={(v) => onPatch({ siteUrl: v })} /></label>
                    <label>雅思要求<Field value={p.ieltsReq} onSave={(v) => onPatch({ ieltsReq: v })} /></label>
                  </div>
                </div>
              )}
              <button type="button" className={styles.danger} onClick={onDelete}>删除这个项目</button>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function StudentView({ studentId, admin, catalog, onBack }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);
  const today = localToday();
  const fail = useCallback((e) => setError(errText(e)), []);
  const load = useCallback(() => api.getStudent(studentId).then(setData).catch(fail), [studentId, fail]);
  useEffect(() => { load(); }, [load]);

  const rows = useMemo(() => (data ? sortByDeadline(data.programs, today) : []), [data, today]);
  if (!data) return <p className={styles.muted}>{error || '加载中…'}</p>;
  const { student } = data;
  const setPrograms = (fn) => setData((d) => ({ ...d, programs: fn(d.programs) }));

  // 先改界面再存；存失败就重新拉一次，回到服务器上的真实状态
  function patchProgram(id, patch, localOnly) {
    setError('');
    setPrograms((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    if (localOnly) return;
    api.updateProgram(id, patch).catch((e) => { fail(e); load(); });
  }
  function patchStudent(patch) {
    setError('');
    api.updateStudent(studentId, patch).then(({ student: s }) => setData((d) => ({ ...d, student: s }))).catch((e) => { fail(e); load(); });
  }
  function add(body) {
    setError('');
    api.addProgram(studentId, body).then(({ program }) => { setPrograms((list) => [...list, program]); if (!program.catalogId) setOpen(program.id); }).catch(fail);
  }
  function remove(p) {
    if (!window.confirm(`删除「${p.name}」？进度和保存的账号密码会一起删除。`)) return;
    api.deleteProgram(p.id).then(() => setPrograms((list) => list.filter((x) => x.id !== p.id))).catch(fail);
  }
  function exportCsv() {
    // BOM 让 Excel 正确识别中文
    const blob = new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${student.name || 'my'}-applications-${today}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const done = rows.filter((p) => p.submitted).length;
  return (
    <>
      <div className={styles.bar}>
        {onBack && <button type="button" className={styles.ghost} onClick={onBack}>← 全部学员</button>}
        <h2 className={styles.h2}>{student.name || student.email}</h2>
        <span className={styles.muted}>{rows.length} 个项目 · 已提交 {done}</span>
        <button type="button" className={styles.ghost} disabled={!rows.length} onClick={exportCsv}>导出 CSV</button>
      </div>
      {error && <div className={styles.error} role="alert">{error}</div>}

      <div className={styles.card}>
        <div className={styles.profile}>
          {admin && <label>姓名<Field value={student.name} onSave={(v) => patchStudent({ name: v })} /></label>}
          <label>Overleaf 链接
            <span className={styles.withLink}>
              <Field type="url" placeholder="https://www.overleaf.com/…" value={student.overleafUrl} onSave={(v) => patchStudent({ overleafUrl: v })} />
              {student.overleafUrl && <ExtLink href={student.overleafUrl} />}
            </span>
          </label>
          <label>雅思分数<Field placeholder="如 7.5（6.5）" value={student.ielts} onSave={(v) => patchStudent({ ielts: v })} /></label>
          <label className={styles.wide}>备注<Field multiline value={student.notes} onSave={(v) => patchStudent({ notes: v })} /></label>
        </div>
      </div>

      <AddProgram catalog={catalog} taken={new Set(rows.map((p) => p.catalogId).filter(Boolean))} onAdd={add} />

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>申请项目</th><th>截止日期</th><th>SOP</th><th>PS</th><th>CV</th><th>申请 Portal</th><th>项目官网</th>
              <th>档位</th><th>雅思要求</th><th>已提交</th><th>结果</th><th />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <ProgramRows key={p.id} p={p} today={today} admin={admin} open={open === p.id}
                onToggle={() => setOpen(open === p.id ? null : p.id)}
                onPatch={(patch, localOnly) => patchProgram(p.id, patch, localOnly)}
                onDelete={() => remove(p)} onError={fail} />
            ))}
          </tbody>
        </table>
        {!rows.length && <p className={styles.empty}>还没有项目，在上面的搜索框里添加。</p>}
      </div>
    </>
  );
}

// ---------------- 管理员 ----------------
function Students({ onOpen }) {
  const [students, setStudents] = useState(null);
  const [form, setForm] = useState({ email: '', name: '' });
  const [error, setError] = useState('');
  const today = localToday();
  const fail = (e) => setError(errText(e));
  const load = useCallback(() => api.listStudents().then((r) => setStudents(r.students)).catch((e) => setError(errText(e))), []);
  useEffect(() => { load(); }, [load]);

  function invite(e) {
    e.preventDefault();
    setError('');
    api.inviteStudent(form.email, form.name).then(() => { setForm({ email: '', name: '' }); load(); }).catch(fail);
  }
  function remove(s) {
    if (!window.confirm(`把 ${s.name || s.email} 移出名单？这位学员的选校、进度和账号密码会全部删除，无法恢复。`)) return;
    api.removeStudent(s.id).then(load).catch(fail);
  }

  return (
    <>
      <form className={styles.invite} onSubmit={invite}>
        <input className={styles.input} type="email" required placeholder="学员登录用的邮箱" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className={styles.input} placeholder="姓名" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <button type="submit" className={styles.primary}>邀请</button>
      </form>
      {error && <div className={styles.error} role="alert">{error}</div>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>学员</th><th>邮箱</th><th>项目</th><th>已提交</th><th>最近截止</th><th /></tr></thead>
          <tbody>
            {(students || []).map((s) => (
              <tr key={s.id}>
                <td className={styles.name}><button type="button" className={styles.rowLink} onClick={() => onOpen(s.id)}>{s.name || s.email}</button></td>
                <td>{s.email}</td>
                <td>{s.programCount}</td>
                <td>{s.submittedCount}</td>
                <td className={styles.date}>{s.nextDeadline || <span className={styles.muted}>—</span>} <Days deadline={s.nextDeadline} today={today} /></td>
                <td><button type="button" className={styles.danger} onClick={() => remove(s)}>移除</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {students && !students.length && <p className={styles.empty}>还没有学员，填邮箱邀请第一位。</p>}
      </div>
    </>
  );
}

const mark = (v) => (v ? '✓' : <span className={styles.muted}>·</span>);

function Overview({ onOpen }) {
  const [rows, setRows] = useState(null);
  const [range, setRange] = useState(0);
  const [error, setError] = useState('');
  const today = localToday();
  useEffect(() => { api.getOverview().then((r) => setRows(r.rows)).catch((e) => setError(errText(e))); }, []);
  const shown = useMemo(() => sortByDeadline(range ? dueWithin(rows || [], today, range) : rows || [], today), [rows, range, today]);

  return (
    <>
      <div className={styles.chips}>
        {[[0, '全部'], [7, '未来 7 天'], [30, '未来 30 天']].map(([n, text]) => (
          <button type="button" key={n} className={range === n ? styles.chipOn : styles.chip} onClick={() => setRange(n)}>{text}</button>
        ))}
        <span className={styles.muted}>{shown.length} 个项目</span>
      </div>
      {error && <div className={styles.error} role="alert">{error}</div>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>截止日期</th><th>学员</th><th>申请项目</th><th>SOP</th><th>PS</th><th>CV</th><th>推荐信</th><th>已提交</th></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className={r.submitted ? styles.rowDone : undefined}>
                <td className={styles.date}>{r.deadline || <span className={styles.muted}>未定</span>} <Days deadline={r.deadline} today={today} done={r.submitted} /></td>
                <td><button type="button" className={styles.rowLink} onClick={() => onOpen(r.studentId)}>{r.studentName || r.studentEmail}</button></td>
                <td className={styles.name}>{r.name}{!r.catalogId && <span className={styles.custom}>自建</span>}</td>
                <td>{mark(r.sop)}</td><td>{mark(r.ps)}</td><td>{mark(r.cv)}</td>
                <td>{r.recReceived}/{r.recNeeded}</td>
                <td>{mark(r.submitted)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows && !shown.length && <p className={styles.empty}>这个范围内没有项目。</p>}
      </div>
    </>
  );
}

function CatalogAdmin({ catalog, onChange }) {
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const term = q.trim().toLowerCase();
  const shown = catalog.filter((c) => !term || (SEARCH.has(c.id) ? matches(SEARCH.get(c.id), term) : c.name.toLowerCase().includes(term)));
  function save(c, deadlineOverride) {
    setError('');
    api.setCatalogDeadline(c.id, deadlineOverride === c.baseDeadline ? '' : deadlineOverride)
      .then(({ row }) => onChange((list) => list.map((x) => (x.id === row.id ? row : x))))
      .catch((e) => setError(errText(e)));
  }
  return (
    <>
      <div className={styles.chips}>
        <input className={styles.input} placeholder="搜索项目" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {error && <div className={styles.error} role="alert">{error}</div>}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>项目</th><th>截止日期</th><th>申请 Portal</th><th>项目官网</th></tr></thead>
          <tbody>
            {shown.map((c) => (
              <tr key={c.id}>
                <td className={styles.name}>{c.name}</td>
                <td className={styles.date}>
                  <Field type="date" aria-label={`${c.name} 截止日期`} value={c.deadline} onSave={(v) => save(c, v)} />
                  {c.deadlineOverride && (
                    <button type="button" className={styles.rowLink} onClick={() => save(c, '')}>恢复 {c.baseDeadline || '空'}</button>
                  )}
                </td>
                <td><ExtLink href={c.portalUrl} /></td>
                <td><ExtLink href={c.siteUrl} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Admin({ catalog, setCatalog }) {
  const [tab, setTab] = useState('students');
  const [viewing, setViewing] = useState(null);
  if (viewing) return <StudentView studentId={viewing} admin catalog={catalog} onBack={() => setViewing(null)} />;
  return (
    <>
      <div className={styles.tabs} role="tablist">
        {[['students', '学员'], ['overview', '截止总览'], ['catalog', '项目库']].map(([k, text]) => (
          <button type="button" role="tab" key={k} aria-selected={tab === k} className={tab === k ? styles.tabOn : styles.tab} onClick={() => setTab(k)}>{text}</button>
        ))}
      </div>
      {tab === 'students' && <Students onOpen={setViewing} />}
      {tab === 'overview' && <Overview onOpen={setViewing} />}
      {tab === 'catalog' && <CatalogAdmin catalog={catalog} onChange={setCatalog} />}
    </>
  );
}

// ---------------- 入口 ----------------
function App() {
  const [me, setMe] = useState(null);
  const [gate, setGate] = useState(''); // 'signin' | 'denied' | 错误文字
  const [catalog, setCatalog] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const who = await api.getMe();
        let { rows } = await api.getCatalog();
        if (who.role === 'admin') {
          // 项目库跟着 tracker 走：管理员打开页面时发现不一致就同步一次
          const local = catalogFromTracker(trackerData);
          if (catalogNeedsSync(local, rows)) {
            await api.syncCatalog(local);
            ({ rows } = await api.getCatalog());
          }
        }
        setCatalog(rows);
        setMe(who);
      } catch (e) {
        setGate(e.status === 401 ? 'signin' : e.status === 403 ? 'denied' : errText(e));
      }
    })();
  }, []);

  const leave = () => signOut().then(() => window.location.reload());

  if (gate === 'signin') {
    return (
      <div className={styles.gate}>
        <h1 className={styles.h1}>申请管理</h1>
        <p className={styles.muted}>用老师邀请你时登记的邮箱登录。</p>
        <SignInButtons variant="group" t={{ signInGoogle: 'Google 登录', signInGitHub: 'GitHub 登录' }}
          onSignIn={(provider) => startOAuth(provider).catch((e) => setGate(`登录失败：${e.message}`))} />
      </div>
    );
  }
  if (gate === 'denied') {
    return (
      <div className={styles.gate}>
        <h1 className={styles.h1}>这个账号还没有被邀请</h1>
        <p className={styles.muted}>请换成老师登记的邮箱登录，或者联系老师把你加进名单。</p>
        <button type="button" className={styles.primary} onClick={leave}>换个账号登录</button>
      </div>
    );
  }
  if (gate) return <div className={styles.error} role="alert">{gate}</div>;
  if (!me) return <p className={styles.muted}>加载中…</p>;

  return (
    <>
      <div className={styles.bar}>
        <h1 className={styles.h1}>申请管理</h1>
        <span className={styles.muted}>{me.email}</span>
        <button type="button" className={styles.ghost} onClick={leave}>登出</button>
      </div>
      {me.role === 'admin'
        ? <Admin catalog={catalog} setCatalog={setCatalog} />
        : <StudentView studentId={me.student.id} catalog={catalog} />}
    </>
  );
}

export default function Management() {
  return (
    <Layout title="申请管理" description="CSGrad 学员申请管理">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page}>
        <div className={styles.container}>
          <BrowserOnly>{() => <App />}</BrowserOnly>
        </div>
      </main>
    </Layout>
  );
}
