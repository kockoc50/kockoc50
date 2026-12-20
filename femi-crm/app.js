'use strict';

/* ===== הגדרות ===== */
const STORAGE_KEY = 'femi-crm-v1';

const TASK_STATUSES = [
  { id: 'todo', label: 'לביצוע' },
  { id: 'doing', label: 'בתהליך' },
  { id: 'waiting', label: 'ממתין לגורם חיצוני' },
  { id: 'done', label: 'הושלם' }
];
const DEAL_STAGES = [
  { id: 'lead', label: 'פנייה ראשונית' },
  { id: 'meeting', label: 'פגישת היכרות' },
  { id: 'proposal', label: 'הצעת מחיר' },
  { id: 'tender', label: 'מכרז או משא ומתן' },
  { id: 'won', label: 'נסגר בהצלחה' },
  { id: 'lost', label: 'לא התממש' }
];
const PRIORITIES = { high: 'גבוהה', medium: 'בינונית', low: 'נמוכה' };
const DEPARTMENTS = ['הנהלה', 'פיתוח עסקי', 'מוקד רפואי', 'טלרפואה', 'שירות לקוחות', 'תפעול', 'מערכות מידע', 'כספים'];
const CLIENT_TYPES = ['קופת חולים', 'חברת ביטוח', 'משרד ממשלתי', 'מערכת החינוך', 'מוסד רפואי', 'ארגון פרטי'];
const CLIENT_STATUS = ['פעיל', 'בהקמה', 'פוטנציאלי', 'לא פעיל'];
const ACTIVITY_TYPES = ['שיחה', 'פגישה', 'דוא"ל', 'הצעת מחיר', 'הערה'];

/* ===== נתוני דוגמה ===== */
function seed() {
  const d = (offset) => {
    const x = new Date();
    x.setDate(x.getDate() + offset);
    return x.toISOString().slice(0, 10);
  };
  const team = ['מנהל/ת פיתוח עסקי', 'מנהל/ת מוקד', 'מנהל/ת תפעול', 'מנהל/ת מערכות מידע', 'מנהל/ת לקוח'];
  const clients = [
    { id: 'c1', name: 'קופת חולים א\' (דוגמה)', type: 'קופת חולים', status: 'פעיל', owner: team[4], city: 'תל אביב', notes: 'שירותי טלרפואה ומוקד רפואי.' },
    { id: 'c2', name: 'חברת ביטוח ב\' (דוגמה)', type: 'חברת ביטוח', status: 'פעיל', owner: team[0], city: 'רמת גן', notes: 'חוות דעת רפואיות ושירותי בריאות למבוטחים.' },
    { id: 'c3', name: 'משרד ממשלתי ג\' (דוגמה)', type: 'משרד ממשלתי', status: 'בהקמה', owner: team[0], city: 'ירושלים', notes: 'זכייה במכרז, שלב הקמה.' },
    { id: 'c4', name: 'רשות חינוך ד\' (דוגמה)', type: 'מערכת החינוך', status: 'פוטנציאלי', owner: team[4], city: 'חולון', notes: 'עניין בשירותי טיפול רגשי מרחוק.' }
  ];
  const contacts = [
    { id: 'p1', clientId: 'c1', name: 'איש קשר לדוגמה 1', role: 'מנהל רכש', mobile: '050-0000001', email: 'contact1@example.com' },
    { id: 'p2', clientId: 'c2', name: 'איש קשר לדוגמה 2', role: 'סמנכ"ל תביעות', mobile: '050-0000002', email: 'contact2@example.com' },
    { id: 'p3', clientId: 'c3', name: 'איש קשר לדוגמה 3', role: 'ממונה על המכרז', mobile: '050-0000003', email: 'contact3@example.com' }
  ];
  const deals = [
    { id: 'd1', clientId: 'c1', title: 'הרחבת שירות הטלרפואה', amount: 1200000, stage: 'proposal', owner: team[0], close: d(30), probability: 60 },
    { id: 'd2', clientId: 'c2', title: 'חידוש הסכם חוות דעת', amount: 650000, stage: 'tender', owner: team[0], close: d(14), probability: 75 },
    { id: 'd3', clientId: 'c3', title: 'הקמת מוקד ייעודי', amount: 2400000, stage: 'won', owner: team[0], close: d(-10), probability: 100 },
    { id: 'd4', clientId: 'c4', title: 'פיילוט טיפול רגשי מרחוק', amount: 180000, stage: 'meeting', owner: team[4], close: d(45), probability: 30 }
  ];
  const tasks = [
    { id: 't1', title: 'הכנת הצעת מחיר להרחבת שירות', desc: 'כולל תמחור לפי היקף פניות חודשי.', status: 'doing', priority: 'high', assignee: team[0], department: 'פיתוח עסקי', due: d(3), clientId: 'c1', dealId: 'd1' },
    { id: 't2', title: 'גיוס צוות למוקד הייעודי', desc: '', status: 'todo', priority: 'high', assignee: team[1], department: 'מוקד רפואי', due: d(10), clientId: 'c3', dealId: 'd3' },
    { id: 't3', title: 'חיבור מערכות לממשק הלקוח', desc: 'בדיקת אבטחת מידע והרשאות.', status: 'waiting', priority: 'medium', assignee: team[3], department: 'מערכות מידע', due: d(-2), clientId: 'c3', dealId: '' },
    { id: 't4', title: 'תיאום פגישת היכרות', desc: '', status: 'todo', priority: 'medium', assignee: team[4], department: 'פיתוח עסקי', due: d(5), clientId: 'c4', dealId: 'd4' },
    { id: 't5', title: 'דוח רבעוני ללקוח', desc: 'מדדי שירות וזמני מענה.', status: 'done', priority: 'low', assignee: team[2], department: 'תפעול', due: d(-5), clientId: 'c2', dealId: '' }
  ];
  const activities = [
    { id: 'a1', clientId: 'c1', type: 'פגישה', date: d(-3), summary: 'הוצגו צרכי ההרחבה. סוכם על משלוח הצעה עד סוף השבוע.', by: team[0] },
    { id: 'a2', clientId: 'c2', type: 'שיחה', date: d(-1), summary: 'עדכון לגבי לוחות הזמנים של החידוש.', by: team[0] }
  ];
  return { team, clients, contacts, deals, tasks, activities };
}

/* ===== מצב ושמירה ===== */
let state = load();
let currentView = 'dashboard';
let taskFilter = { q: '', assignee: '', department: '', client: '' };
let clientFilter = { q: '', type: '', status: '' };

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* נתונים פגומים: חוזרים לדוגמה */ }
  return seed();
}
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ===== עזרים ===== */
const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (s) => (s ? s.split('-').reverse().join('.') : '');
const fmtMoney = (n) => '₪' + Number(n || 0).toLocaleString('he-IL');
const clientName = (id) => state.clients.find((c) => c.id === id)?.name || '';
const isOverdue = (t) => t.due && t.status !== 'done' && t.due < today();
const options = (list, sel, empty) =>
  (empty !== undefined ? `<option value="">${esc(empty)}</option>` : '') +
  list.map((o) => {
    const v = typeof o === 'string' ? o : o.id;
    const l = typeof o === 'string' ? o : (o.label || o.name);
    return `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(l)}</option>`;
  }).join('');

/* ===== ניווט ===== */
$('#tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-view]');
  if (!b) return;
  currentView = b.dataset.view;
  document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('active', x === b));
  render();
});

function render() {
  const v = $('#view');
  const views = { dashboard, tasks, clients, pipeline, activities, about, settings };
  v.innerHTML = views[currentView]();
  bind[currentView]?.(v);
}

/* ===== לוח בקרה ===== */
function dashboard() {
  const open = state.tasks.filter((t) => t.status !== 'done');
  const overdue = state.tasks.filter(isOverdue);
  const activeDeals = state.deals.filter((d) => !['won', 'lost'].includes(d.stage));
  const pipelineSum = activeDeals.reduce((s, d) => s + Number(d.amount || 0), 0);
  const weighted = activeDeals.reduce((s, d) => s + Number(d.amount || 0) * (Number(d.probability || 0) / 100), 0);
  const wonSum = state.deals.filter((d) => d.stage === 'won').reduce((s, d) => s + Number(d.amount || 0), 0);

  const byStage = DEAL_STAGES.map((st) => ({ ...st, sum: state.deals.filter((d) => d.stage === st.id).reduce((s, d) => s + Number(d.amount || 0), 0) }));
  const maxStage = Math.max(1, ...byStage.map((s) => s.sum));

  const upcoming = open.filter((t) => t.due).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 7);
  const recent = [...state.activities].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const byAssignee = {};
  open.forEach((t) => { byAssignee[t.assignee || 'ללא שיוך'] = (byAssignee[t.assignee || 'ללא שיוך'] || 0) + 1; });
  const maxA = Math.max(1, ...Object.values(byAssignee));

  return `
  <h1 class="page-title">לוח בקרה.</h1>
  <div class="grid-kpi">
    <div class="kpi"><div class="label">משימות פתוחות</div><div class="value">${open.length}</div></div>
    <div class="kpi alert"><div class="label">משימות בפיגור</div><div class="value">${overdue.length}</div></div>
    <div class="kpi"><div class="label">לקוחות פעילים</div><div class="value">${state.clients.filter((c) => c.status === 'פעיל').length}</div></div>
    <div class="kpi"><div class="label">צבר הזדמנויות פתוחות</div><div class="value">${fmtMoney(pipelineSum)}</div></div>
    <div class="kpi"><div class="label">צבר משוקלל לפי הסתברות</div><div class="value">${fmtMoney(Math.round(weighted))}</div></div>
    <div class="kpi"><div class="label">עסקאות שנסגרו</div><div class="value">${fmtMoney(wonSum)}</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <h2>משימות קרובות.</h2>
      ${upcoming.length ? `<ul class="list-plain">${upcoming.map((t) => `
        <li><strong>${esc(t.title)}</strong>
        <div class="small">${esc(t.assignee)} · ${esc(clientName(t.clientId))} · <span class="${isOverdue(t) ? 'overdue' : ''}">${fmtDate(t.due)}</span></div></li>`).join('')}</ul>`
        : '<div class="empty">אין משימות פתוחות עם תאריך יעד.</div>'}
    </div>
    <div class="card">
      <h2>צבר לפי שלב.</h2>
      ${byStage.map((s) => `<div class="bar-row"><span class="name">${s.label}</span><span class="track"><span class="fill" style="display:block;width:${(s.sum / maxStage) * 100}%"></span></span><span class="num">${fmtMoney(s.sum)}</span></div>`).join('')}
    </div>
    <div class="card">
      <h2>עומס משימות לפי אחראי.</h2>
      ${Object.keys(byAssignee).length ? Object.entries(byAssignee).map(([n, c]) => `<div class="bar-row"><span class="name">${esc(n)}</span><span class="track"><span class="fill" style="display:block;width:${(c / maxA) * 100}%"></span></span><span class="num">${c}</span></div>`).join('') : '<div class="empty">אין משימות פתוחות.</div>'}
    </div>
    <div class="card">
      <h2>פעילות אחרונה.</h2>
      ${recent.length ? `<ul class="list-plain">${recent.map((a) => `<li><span class="badge">${esc(a.type)}</span> <strong>${esc(clientName(a.clientId))}</strong><div>${esc(a.summary)}</div><div class="small">${fmtDate(a.date)} · ${esc(a.by)}</div></li>`).join('')}</ul>` : '<div class="empty">טרם נרשמה פעילות.</div>'}
    </div>
  </div>`;
}

/* ===== משימות ===== */
function tasks() {
  const f = taskFilter;
  const list = state.tasks.filter((t) =>
    (!f.q || (t.title + ' ' + (t.desc || '')).includes(f.q)) &&
    (!f.assignee || t.assignee === f.assignee) &&
    (!f.department || t.department === f.department) &&
    (!f.client || t.clientId === f.client));
  return `
  <h1 class="page-title">ניהול משימות.</h1>
  <div class="toolbar">
    <input id="tf-q" placeholder="חיפוש משימה" value="${esc(f.q)}">
    <select id="tf-assignee">${options(state.team, f.assignee, 'כל האחראים')}</select>
    <select id="tf-department">${options(DEPARTMENTS, f.department, 'כל המחלקות')}</select>
    <select id="tf-client">${options(state.clients, f.client, 'כל הלקוחות')}</select>
    <span class="spacer"></span>
    <button class="btn primary" id="add-task">משימה חדשה</button>
  </div>
  <div class="board" data-board="tasks">
    ${TASK_STATUSES.map((s) => {
      const items = list.filter((t) => t.status === s.id);
      return `<div class="column" data-drop="${s.id}">
        <div class="column-head"><span>${s.label}</span><span class="badge">${items.length}</span></div>
        <div class="column-body">
          ${items.map(taskCard).join('') || '<div class="empty">אין משימות.</div>'}
        </div></div>`;
    }).join('')}
  </div>`;
}
function taskCard(t) {
  return `<div class="item p-${t.priority}" draggable="true" data-id="${t.id}">
    <div class="title">${esc(t.title)}</div>
    <div class="meta">
      <span class="badge ${t.priority}">${PRIORITIES[t.priority]}</span>
      ${t.department ? `<span>${esc(t.department)}</span>` : ''}
    </div>
    <div class="meta" style="margin-top:6px">
      ${t.assignee ? `<span>${esc(t.assignee)}</span>` : ''}
      ${t.clientId ? `<span>· ${esc(clientName(t.clientId))}</span>` : ''}
    </div>
    ${t.due ? `<div class="meta" style="margin-top:6px"><span class="${isOverdue(t) ? 'overdue' : ''}">יעד: ${fmtDate(t.due)}</span></div>` : ''}
  </div>`;
}

function taskForm(t = {}) {
  const isNew = !t.id;
  openModal(isNew ? 'משימה חדשה' : 'עריכת משימה', `
  <form id="f" class="form-grid">
    <label class="full">כותרת<input name="title" required value="${esc(t.title)}"></label>
    <label class="full">תיאור<textarea name="desc">${esc(t.desc)}</textarea></label>
    <label>סטטוס<select name="status">${options(TASK_STATUSES, t.status || 'todo')}</select></label>
    <label>עדיפות<select name="priority">${options(Object.entries(PRIORITIES).map(([id, label]) => ({ id, label })), t.priority || 'medium')}</select></label>
    <label>אחראי<select name="assignee">${options(state.team, t.assignee, 'ללא שיוך')}</select></label>
    <label>מחלקה<select name="department">${options(DEPARTMENTS, t.department, 'ללא')}</select></label>
    <label>תאריך יעד<input type="date" name="due" value="${esc(t.due)}"></label>
    <label>לקוח<select name="clientId">${options(state.clients, t.clientId, 'ללא')}</select></label>
    <label class="full">הזדמנות מקושרת<select name="dealId">${options(state.deals.map((d) => ({ id: d.id, label: d.title + ' | ' + clientName(d.clientId) })), t.dealId, 'ללא')}</select></label>
  </form>
  <div class="form-actions">
    <button class="btn primary" id="save">שמירה</button>
    <span class="spacer"></span>
    ${isNew ? '' : '<button class="btn danger" id="del">מחיקה</button>'}
  </div>`);
  $('#save').onclick = () => {
    const data = formData('#f');
    if (!data.title.trim()) return alert('יש להזין כותרת.');
    if (isNew) state.tasks.push({ id: uid('t'), ...data });
    else Object.assign(state.tasks.find((x) => x.id === t.id), data);
    save(); closeModal(); render();
  };
  if (!isNew) $('#del').onclick = () => {
    if (!confirm('למחוק את המשימה?')) return;
    state.tasks = state.tasks.filter((x) => x.id !== t.id);
    save(); closeModal(); render();
  };
}

/* ===== לקוחות ===== */
function clients() {
  const f = clientFilter;
  const list = state.clients.filter((c) =>
    (!f.q || (c.name + ' ' + (c.city || '')).includes(f.q)) &&
    (!f.type || c.type === f.type) &&
    (!f.status || c.status === f.status));
  return `
  <h1 class="page-title">ניהול לקוחות.</h1>
  <div class="toolbar">
    <input id="cf-q" placeholder="חיפוש לקוח" value="${esc(f.q)}">
    <select id="cf-type">${options(CLIENT_TYPES, f.type, 'כל הסוגים')}</select>
    <select id="cf-status">${options(CLIENT_STATUS, f.status, 'כל הסטטוסים')}</select>
    <span class="spacer"></span>
    <button class="btn" id="export-clients">ייצוא ל-CSV</button>
    <button class="btn primary" id="add-client">לקוח חדש</button>
  </div>
  <table>
    <thead><tr><th>שם הלקוח</th><th>סוג</th><th>סטטוס</th><th>מנהל לקוח</th><th>עיר</th><th>הזדמנויות פתוחות</th><th>משימות פתוחות</th></tr></thead>
    <tbody>
      ${list.map((c) => {
        const deals = state.deals.filter((d) => d.clientId === c.id && !['won', 'lost'].includes(d.stage));
        const openT = state.tasks.filter((t) => t.clientId === c.id && t.status !== 'done').length;
        return `<tr class="clickable" data-id="${c.id}">
          <td><strong>${esc(c.name)}</strong></td><td>${esc(c.type)}</td>
          <td><span class="badge ${c.status === 'פעיל' ? 'yellow' : ''}">${esc(c.status)}</span></td>
          <td>${esc(c.owner)}</td><td>${esc(c.city)}</td>
          <td>${deals.length} · ${fmtMoney(deals.reduce((s, d) => s + Number(d.amount || 0), 0))}</td>
          <td>${openT}</td></tr>`;
      }).join('') || '<tr><td colspan="7" class="empty">לא נמצאו לקוחות.</td></tr>'}
    </tbody>
  </table>`;
}

function clientForm(c = {}) {
  const isNew = !c.id;
  openModal(isNew ? 'לקוח חדש' : 'עריכת לקוח', `
  <form id="f" class="form-grid">
    <label class="full">שם הלקוח<input name="name" required value="${esc(c.name)}"></label>
    <label>סוג<select name="type">${options(CLIENT_TYPES, c.type)}</select></label>
    <label>סטטוס<select name="status">${options(CLIENT_STATUS, c.status || 'פוטנציאלי')}</select></label>
    <label>מנהל לקוח<select name="owner">${options(state.team, c.owner, 'ללא שיוך')}</select></label>
    <label>עיר<input name="city" value="${esc(c.city)}"></label>
    <label class="full">הערות<textarea name="notes">${esc(c.notes)}</textarea></label>
  </form>
  <div class="form-actions">
    <button class="btn primary" id="save">שמירה</button>
    <span class="spacer"></span>
    ${isNew ? '' : '<button class="btn danger" id="del">מחיקת הלקוח</button>'}
  </div>`);
  $('#save').onclick = () => {
    const data = formData('#f');
    if (!data.name.trim()) return alert('יש להזין שם לקוח.');
    if (isNew) state.clients.push({ id: uid('c'), ...data });
    else Object.assign(state.clients.find((x) => x.id === c.id), data);
    save(); closeModal(); render();
  };
  if (!isNew) $('#del').onclick = () => {
    if (!confirm('מחיקת הלקוח תמחק גם את אנשי הקשר, ההזדמנויות והפעילות שלו. להמשיך?')) return;
    state.clients = state.clients.filter((x) => x.id !== c.id);
    state.contacts = state.contacts.filter((x) => x.clientId !== c.id);
    state.deals = state.deals.filter((x) => x.clientId !== c.id);
    state.activities = state.activities.filter((x) => x.clientId !== c.id);
    state.tasks.forEach((t) => { if (t.clientId === c.id) t.clientId = ''; });
    save(); closeModal(); render();
  };
}

function clientCard(id) {
  const c = state.clients.find((x) => x.id === id);
  if (!c) return;
  const contacts = state.contacts.filter((x) => x.clientId === id);
  const deals = state.deals.filter((x) => x.clientId === id);
  const acts = state.activities.filter((x) => x.clientId === id).sort((a, b) => b.date.localeCompare(a.date));
  const tks = state.tasks.filter((x) => x.clientId === id);
  openModal(c.name, `
    <div class="small">${esc(c.type)} · ${esc(c.status)} · ${esc(c.city)} · מנהל לקוח: ${esc(c.owner)}</div>
    ${c.notes ? `<p>${esc(c.notes)}</p>` : ''}
    <div class="form-actions" style="margin-top:8px"><button class="btn" id="edit-client">עריכת פרטי הלקוח</button></div>

    <div class="section"><div class="section-head"><h3>אנשי קשר.</h3><button class="btn" id="add-contact">הוספה</button></div>
      ${contacts.length ? `<table><thead><tr><th>שם</th><th>תפקיד</th><th>נייד</th><th>דוא"ל</th><th></th></tr></thead><tbody>
        ${contacts.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.role)}</td><td dir="ltr">${esc(p.mobile)}</td><td dir="ltr">${esc(p.email)}</td>
        <td><button class="icon-btn" data-edit-contact="${p.id}" title="עריכה">✎</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">אין אנשי קשר.</div>'}
    </div>

    <div class="section"><div class="section-head"><h3>הזדמנויות.</h3><button class="btn" id="add-deal">הוספה</button></div>
      ${deals.length ? `<ul class="list-plain">${deals.map((d) => `<li><strong>${esc(d.title)}</strong> · ${fmtMoney(d.amount)} · <span class="badge">${DEAL_STAGES.find((s) => s.id === d.stage)?.label}</span></li>`).join('')}</ul>` : '<div class="empty">אין הזדמנויות.</div>'}
    </div>

    <div class="section"><div class="section-head"><h3>משימות.</h3><button class="btn" id="add-ctask">הוספה</button></div>
      ${tks.length ? `<ul class="list-plain">${tks.map((t) => `<li><strong>${esc(t.title)}</strong> · ${TASK_STATUSES.find((s) => s.id === t.status)?.label} · <span class="${isOverdue(t) ? 'overdue' : ''}">${fmtDate(t.due)}</span></li>`).join('')}</ul>` : '<div class="empty">אין משימות.</div>'}
    </div>

    <div class="section"><div class="section-head"><h3>יומן פעילות.</h3></div>
      <form id="act" class="form-grid">
        <label>סוג<select name="type">${options(ACTIVITY_TYPES, 'שיחה')}</select></label>
        <label>תאריך<input type="date" name="date" value="${today()}"></label>
        <label class="full">תקציר<textarea name="summary" placeholder="מה סוכם ומה הצעד הבא."></textarea></label>
      </form>
      <div class="form-actions"><button class="btn primary" id="add-act">רישום פעילות</button></div>
      ${acts.length ? `<ul class="list-plain">${acts.map((a) => `<li><span class="badge">${esc(a.type)}</span> ${fmtDate(a.date)} · ${esc(a.by)}<div>${esc(a.summary)}</div></li>`).join('')}</ul>` : ''}
    </div>`);
  $('#edit-client').onclick = () => clientForm(c);
  $('#add-contact').onclick = () => contactForm({ clientId: id });
  document.querySelectorAll('[data-edit-contact]').forEach((b) => {
    b.onclick = () => contactForm(state.contacts.find((p) => p.id === b.dataset.editContact));
  });
  $('#add-deal').onclick = () => dealForm({ clientId: id });
  $('#add-ctask').onclick = () => taskForm({ clientId: id });
  $('#add-act').onclick = () => {
    const data = formData('#act');
    if (!data.summary.trim()) return alert('יש להזין תקציר.');
    state.activities.push({ id: uid('a'), clientId: id, by: c.owner || '', ...data });
    save(); clientCard(id);
  };
}

function contactForm(p = {}) {
  const isNew = !p.id;
  openModal(isNew ? 'איש קשר חדש' : 'עריכת איש קשר', `
  <form id="f" class="form-grid">
    <label>שם מלא<input name="name" required value="${esc(p.name)}"></label>
    <label>תפקיד<input name="role" value="${esc(p.role)}"></label>
    <label>נייד<input name="mobile" dir="ltr" value="${esc(p.mobile)}"></label>
    <label>דוא"ל<input name="email" type="email" dir="ltr" value="${esc(p.email)}"></label>
    <label class="full">לקוח<select name="clientId">${options(state.clients, p.clientId)}</select></label>
  </form>
  <div class="form-actions">
    <button class="btn primary" id="save">שמירה</button>
    <span class="spacer"></span>
    ${isNew ? '' : '<button class="btn danger" id="del">מחיקה</button>'}
  </div>`);
  $('#save').onclick = () => {
    const data = formData('#f');
    if (!data.name.trim()) return alert('יש להזין שם.');
    if (isNew) state.contacts.push({ id: uid('p'), ...data });
    else Object.assign(state.contacts.find((x) => x.id === p.id), data);
    save(); clientCard(data.clientId);
  };
  if (!isNew) $('#del').onclick = () => {
    state.contacts = state.contacts.filter((x) => x.id !== p.id);
    save(); clientCard(p.clientId);
  };
}

/* ===== הזדמנויות ===== */
function pipeline() {
  return `
  <h1 class="page-title">צבר הזדמנויות עסקיות.</h1>
  <div class="toolbar"><span class="spacer"></span><button class="btn primary" id="add-deal">הזדמנות חדשה</button></div>
  <div class="board" data-board="deals">
    ${DEAL_STAGES.map((s) => {
      const items = state.deals.filter((d) => d.stage === s.id);
      const sum = items.reduce((a, d) => a + Number(d.amount || 0), 0);
      return `<div class="column" data-drop="${s.id}">
        <div class="column-head"><span>${s.label}</span><span class="small">${fmtMoney(sum)}</span></div>
        <div class="column-body">
          ${items.map((d) => `<div class="item" draggable="true" data-id="${d.id}">
            <div class="title">${esc(d.title)}</div>
            <div class="meta">${esc(clientName(d.clientId))}</div>
            <div class="amount">${fmtMoney(d.amount)}</div>
            <div class="meta">הסתברות ${Number(d.probability || 0)}% · יעד סגירה ${fmtDate(d.close)}</div>
          </div>`).join('') || '<div class="empty">אין הזדמנויות.</div>'}
        </div></div>`;
    }).join('')}
  </div>`;
}
function dealForm(d = {}) {
  const isNew = !d.id;
  if (!state.clients.length) return alert('יש להוסיף לקוח לפני יצירת הזדמנות.');
  openModal(isNew ? 'הזדמנות חדשה' : 'עריכת הזדמנות', `
  <form id="f" class="form-grid">
    <label class="full">שם ההזדמנות<input name="title" required value="${esc(d.title)}"></label>
    <label>לקוח<select name="clientId">${options(state.clients, d.clientId)}</select></label>
    <label>שלב<select name="stage">${options(DEAL_STAGES, d.stage || 'lead')}</select></label>
    <label>היקף כספי (₪)<input type="number" min="0" name="amount" value="${esc(d.amount)}"></label>
    <label>הסתברות (%)<input type="number" min="0" max="100" name="probability" value="${esc(d.probability ?? 20)}"></label>
    <label>אחראי<select name="owner">${options(state.team, d.owner, 'ללא שיוך')}</select></label>
    <label>יעד סגירה<input type="date" name="close" value="${esc(d.close)}"></label>
  </form>
  <div class="form-actions">
    <button class="btn primary" id="save">שמירה</button>
    <span class="spacer"></span>
    ${isNew ? '' : '<button class="btn danger" id="del">מחיקה</button>'}
  </div>`);
  $('#save').onclick = () => {
    const data = formData('#f');
    if (!data.title.trim()) return alert('יש להזין שם להזדמנות.');
    data.amount = Number(data.amount || 0);
    data.probability = Math.min(100, Math.max(0, Number(data.probability || 0)));
    if (data.stage === 'won') data.probability = 100;
    if (data.stage === 'lost') data.probability = 0;
    if (isNew) state.deals.push({ id: uid('d'), ...data });
    else Object.assign(state.deals.find((x) => x.id === d.id), data);
    save(); closeModal(); render();
  };
  if (!isNew) $('#del').onclick = () => {
    if (!confirm('למחוק את ההזדמנות?')) return;
    state.deals = state.deals.filter((x) => x.id !== d.id);
    state.tasks.forEach((t) => { if (t.dealId === d.id) t.dealId = ''; });
    save(); closeModal(); render();
  };
}

/* ===== יומן פעילות ===== */
function activities() {
  const list = [...state.activities].sort((a, b) => b.date.localeCompare(a.date));
  return `
  <h1 class="page-title">יומן פעילות מול לקוחות.</h1>
  <div class="card" style="margin-bottom:18px">
    <form id="act" class="form-grid">
      <label>לקוח<select name="clientId">${options(state.clients, '')}</select></label>
      <label>סוג<select name="type">${options(ACTIVITY_TYPES, 'שיחה')}</select></label>
      <label>תאריך<input type="date" name="date" value="${today()}"></label>
      <label>מבצע<select name="by">${options(state.team, '', 'ללא שיוך')}</select></label>
      <label class="full">תקציר<textarea name="summary" placeholder="מה סוכם ומה הצעד הבא."></textarea></label>
    </form>
    <div class="form-actions"><button class="btn primary" id="add-act">רישום פעילות</button></div>
  </div>
  <table>
    <thead><tr><th>תאריך</th><th>לקוח</th><th>סוג</th><th>תקציר</th><th>מבצע</th><th></th></tr></thead>
    <tbody>${list.map((a) => `<tr><td>${fmtDate(a.date)}</td><td>${esc(clientName(a.clientId))}</td><td><span class="badge">${esc(a.type)}</span></td><td>${esc(a.summary)}</td><td>${esc(a.by)}</td>
      <td><button class="icon-btn" data-del-act="${a.id}" title="מחיקה">✕</button></td></tr>`).join('') || '<tr><td colspan="6" class="empty">טרם נרשמה פעילות.</td></tr>'}</tbody>
  </table>`;
}

/* ===== אודות החברה ===== */
function about() {
  return `
  <div class="about">
  <h1 class="page-title">אודות פמי פרימיום.</h1>
  <div class="card">
    <h2>פרופיל החברה.</h2>
    <p>פמי פרימיום בע"מ (Femi Premium Ltd.)
    <br>היא ספקית ישראלית עצמאית של שירותי בריאות ופתרונות טלרפואה, ומטה החברה ממוקם בחולון.
    <br>החברה פועלת למעלה משלושה עשורים ומשלבת הפעלת שירותי בריאות בהיקף ארצי עם פיתוח פלטפורמות טכנולוגיות רפואיות מתקדמות.</p>
  </div>
  <div class="card">
    <h2>לקוחות עיקריים.</h2>
    <ul>
      <li>משרדי ממשלה ויחידות ממשלתיות.</li>
      <li>קופות החולים בישראל.</li>
      <li>חברות ביטוח מובילות.</li>
      <li>מערכת החינוך וגופים ציבוריים נוספים.</li>
    </ul>
  </div>
  <div class="card">
    <h2>תחומי פעילות ומוצרים.</h2>
    <ul>
      <li>שירותי בריאות ומוקדים רפואיים בהיקף ארצי.</li>
      <li>פלטפורמות טלרפואה מתקדמות, בין היתר באמצעות החברה הבת Ummanu Health.</li>
      <li>פלטפורמה לניהול טיפולים התפתחותיים בילדים (Poppins).</li>
      <li>פלטפורמה לטיפול רגשי ונפשי מרחוק (Ifeel).</li>
    </ul>
  </div>
  <div class="card">
    <h2>כיצד המערכת מותאמת לחברה.</h2>
    <ul>
      <li>סוגי הלקוחות במערכת תואמים את מגזרי הפעילות: קופות חולים, ביטוח, ממשלה וחינוך.</li>
      <li>שלבי הצבר כוללים שלב ייעודי למכרזים, המאפיין עבודה מול גופים ציבוריים.</li>
      <li>המחלקות במערכת משקפות את מבנה הפעילות: מוקד רפואי, טלרפואה, פיתוח עסקי, תפעול ומערכות מידע.</li>
    </ul>
    <p class="small">המידע נאסף ממקורות פומביים ויש לאמתו מול החברה.
    <br>מקורות: <a href="https://www.cbinsights.com/company/femi" target="_blank" rel="noopener">CB Insights</a>,
    <a href="https://mergr.com/company/femi" target="_blank" rel="noopener">Mergr</a>,
    <a href="https://finance.walla.co.il/item/3466527" target="_blank" rel="noopener">וואלה כסף</a>.</p>
  </div>
  </div>`;
}

/* ===== הגדרות ===== */
function settings() {
  return `
  <h1 class="page-title">הגדרות ונתונים.</h1>
  <div class="grid-2">
    <div class="card">
      <h2>צוות.</h2>
      <p class="small">שמות אנשי הצוות משמשים לשיוך משימות, לקוחות והזדמנויות.</p>
      <ul class="list-plain">${state.team.map((m, i) => `<li style="display:flex;justify-content:space-between">${esc(m)}<button class="icon-btn" data-del-member="${i}" title="הסרה">✕</button></li>`).join('')}</ul>
      <div class="toolbar" style="margin-top:12px"><input id="new-member" placeholder="שם איש צוות"><button class="btn primary" id="add-member">הוספה</button></div>
    </div>
    <div class="card">
      <h2>גיבוי ושחזור.</h2>
      <p class="small">הנתונים נשמרים בדפדפן זה בלבד.
      <br>מומלץ לייצא גיבוי באופן קבוע.</p>
      <div class="toolbar">
        <button class="btn primary" id="export-json">ייצוא גיבוי</button>
        <label class="btn">ייבוא גיבוי<input type="file" id="import-json" accept=".json" hidden></label>
        <button class="btn danger" id="reset">איפוס לנתוני דוגמה</button>
        <button class="btn danger" id="clear">מחיקת כל הנתונים</button>
      </div>
    </div>
  </div>`;
}

/* ===== קישור אירועים לכל תצוגה ===== */
const bind = {
  tasks(v) {
    ['q', 'assignee', 'department', 'client'].forEach((k) => {
      const el = $('#tf-' + k, v);
      el.addEventListener(k === 'q' ? 'input' : 'change', () => {
        taskFilter[k] = el.value;
        const pos = el.selectionStart;
        render();
        if (k === 'q') { const n = $('#tf-q'); n.focus(); n.setSelectionRange(pos, pos); }
      });
    });
    $('#add-task', v).onclick = () => taskForm();
    v.querySelectorAll('.item').forEach((el) => { el.onclick = () => taskForm(state.tasks.find((t) => t.id === el.dataset.id)); });
    dnd(v, state.tasks, 'status');
  },
  clients(v) {
    ['q', 'type', 'status'].forEach((k) => {
      const el = $('#cf-' + k, v);
      el.addEventListener(k === 'q' ? 'input' : 'change', () => {
        clientFilter[k] = el.value;
        const pos = el.selectionStart;
        render();
        if (k === 'q') { const n = $('#cf-q'); n.focus(); n.setSelectionRange(pos, pos); }
      });
    });
    $('#add-client', v).onclick = () => clientForm();
    $('#export-clients', v).onclick = exportClientsCsv;
    v.querySelectorAll('tr.clickable').forEach((tr) => { tr.onclick = () => clientCard(tr.dataset.id); });
  },
  pipeline(v) {
    $('#add-deal', v).onclick = () => dealForm();
    v.querySelectorAll('.item').forEach((el) => { el.onclick = () => dealForm(state.deals.find((d) => d.id === el.dataset.id)); });
    dnd(v, state.deals, 'stage', (d) => {
      if (d.stage === 'won') d.probability = 100;
      if (d.stage === 'lost') d.probability = 0;
    });
  },
  activities(v) {
    $('#add-act', v).onclick = () => {
      const data = formData('#act');
      if (!data.clientId) return alert('יש לבחור לקוח.');
      if (!data.summary.trim()) return alert('יש להזין תקציר.');
      state.activities.push({ id: uid('a'), ...data });
      save(); render();
    };
    v.querySelectorAll('[data-del-act]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('למחוק את הרישום?')) return;
        state.activities = state.activities.filter((a) => a.id !== b.dataset.delAct);
        save(); render();
      };
    });
  },
  settings(v) {
    $('#add-member', v).onclick = () => {
      const n = $('#new-member').value.trim();
      if (!n || state.team.includes(n)) return;
      state.team.push(n); save(); render();
    };
    v.querySelectorAll('[data-del-member]').forEach((b) => {
      b.onclick = () => { state.team.splice(Number(b.dataset.delMember), 1); save(); render(); };
    });
    $('#export-json', v).onclick = () => download('femi-crm-backup-' + today() + '.json', JSON.stringify(state, null, 2), 'application/json');
    $('#import-json', v).onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      file.text().then((txt) => {
        try {
          const data = JSON.parse(txt);
          if (!Array.isArray(data.tasks) || !Array.isArray(data.clients)) throw new Error();
          state = { team: [], contacts: [], deals: [], activities: [], ...data };
          save(); render(); alert('הגיבוי שוחזר בהצלחה.');
        } catch { alert('הקובץ אינו גיבוי תקין.'); }
      });
    };
    $('#reset', v).onclick = () => { if (confirm('לאפס את כל הנתונים לנתוני הדוגמה?')) { state = seed(); save(); render(); } };
    $('#clear', v).onclick = () => {
      if (confirm('למחוק את כל הנתונים? הפעולה אינה הפיכה.')) {
        state = { team: state.team, clients: [], contacts: [], deals: [], tasks: [], activities: [] };
        save(); render();
      }
    };
  }
};

/* גרירה ושחרור בין עמודות */
function dnd(v, list, field, after) {
  let dragId = null;
  v.querySelectorAll('.item[draggable]').forEach((el) => {
    el.addEventListener('dragstart', (e) => { dragId = el.dataset.id; e.dataTransfer.effectAllowed = 'move'; });
  });
  v.querySelectorAll('[data-drop]').forEach((col) => {
    col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('drag-over'); });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', (e) => {
      e.preventDefault();
      const item = list.find((x) => x.id === dragId);
      if (item) { item[field] = col.dataset.drop; after?.(item); save(); render(); }
    });
  });
}

/* ===== חלון קופץ ===== */
function openModal(title, html) {
  $('#modal-title').textContent = title;
  $('#modal-body').innerHTML = html;
  $('#modal').hidden = false;
}
function closeModal() { $('#modal').hidden = true; }
$('#modal-close').onclick = closeModal;
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function formData(sel) {
  return Object.fromEntries(new FormData($(sel)).entries());
}

/* ===== ייצוא ===== */
function download(name, content, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
function exportClientsCsv() {
  const rows = [['שם', 'סוג', 'סטטוס', 'מנהל לקוח', 'עיר', 'הערות']]
    .concat(state.clients.map((c) => [c.name, c.type, c.status, c.owner, c.city, c.notes]));
  const csv = '\uFEFF' + rows.map((r) => r.map((x) => '"' + String(x ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
  download('femi-clients-' + today() + '.csv', csv, 'text/csv;charset=utf-8');
}

render();
