// Fridgy — NFC-friendly shopping list, "fridge note" style.
// Each NFC sticker holds a link like  https://your-site/#/spot/fridge
// Tapping it opens the "Fridge" note, where one tap on a magnet adds the item.

const STORE_KEY = 'groceries-v1';

const FRIDGE_ITEMS = ['Milk', 'Protein yogurt', 'Beer', 'Fuze tea', 'Cucumber', 'Tomato', 'Grapes',
  'White cheese', 'Cottage', 'Actimel', 'Ketchup', 'Lemon juice', 'Hummus'];

const PANTRY_ITEMS = ['Tuna', 'Olives', 'Corn', 'Chocolate waffle', 'Cookies', 'Bamba', 'Dubonim',
  'Red wine', 'White wine', 'Paper towel', 'Banana', 'Orange', 'Wet wipes', 'Coffee', 'Cold cups', 'Hot cups', 'Dish soap',
  'Kariot', 'Apropo', 'Milka', 'Trash bags'];
const PANTRY_ADDED = ['Kariot', 'Apropo', 'Milka', 'Trash bags'];

const BATHROOM_ITEMS = ['Deodorant', 'Toilet paper', 'Shampoo', 'Toothpaste', 'Hand soap', 'Mouthwash'];

const CLEANING_ITEMS = ['Laundry detergent', 'Softener', 'Toilet cleaner'];

const DEFAULT_DATA = {
  spots: [
    { id: 'fridge',   name: 'Fridge',   emoji: '🧊', items: FRIDGE_ITEMS },
    { id: 'pantry',   name: 'Pantry',   emoji: '🥫', items: PANTRY_ITEMS },
    { id: 'bathroom', name: 'Bathroom', emoji: '🧻', items: BATHROOM_ITEMS },
    { id: 'cleaning', name: 'Cleaning', emoji: '🧽', items: CLEANING_ITEMS },
  ],
  list: [], // { id, name, spot, done, addedAt }
};

// Sticky-note colors, picked per spot so each room keeps its own note.
const NOTE_COLORS = [
  { paper: '#FFF3A8', pin: '#C8432B' },
  { paper: '#CFEFE6', pin: '#6B4FC4' },
  { paper: '#FFDCE3', pin: '#2F6BC4' },
  { paper: '#DCE8FF', pin: '#2E7D4F' },
  { paper: '#FFE2C2', pin: '#1E7A80' },
];

let data = load();
let justTapped = null; // the magnet to bounce on the next render

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return upgrade(JSON.parse(raw));
  } catch (e) { /* fall through */ }
  return structuredClone(DEFAULT_DATA);
}
// One-time changes to data already saved on the phone.
function upgrade(d) {
  d.done = d.done || [];
  if (!d.done.includes('fridge-list-1')) {
    const fridge = d.spots.find(s => s.id === 'fridge');
    if (fridge) fridge.items = [...FRIDGE_ITEMS];
    d.done.push('fridge-list-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  if (!d.done.includes('pantry-list-1')) {
    const pantry = d.spots.find(s => s.id === 'pantry');
    if (pantry) pantry.items = [...PANTRY_ITEMS];
    d.done.push('pantry-list-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  if (!d.done.includes('bathroom-list-1')) {
    const bathroom = d.spots.find(s => s.id === 'bathroom');
    if (bathroom) bathroom.items = [...BATHROOM_ITEMS];
    d.done.push('bathroom-list-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  if (!d.done.includes('cleaning-list-1')) {
    const cleaning = d.spots.find(s => s.id === 'cleaning');
    if (cleaning) cleaning.items = [...CLEANING_ITEMS];
    d.done.push('cleaning-list-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  if (!d.done.includes('pantry-add-1')) {
    const pantry = d.spots.find(s => s.id === 'pantry');
    if (pantry) PANTRY_ADDED.forEach(n => {
      if (!pantry.items.some(i => i.toLowerCase() === n.toLowerCase())) pantry.items.push(n);
    });
    d.done.push('pantry-add-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  if (!d.done.includes('fridge-add-1')) {
    const fridge = d.spots.find(s => s.id === 'fridge');
    if (fridge && !fridge.items.some(i => i.toLowerCase() === 'hummus')) fridge.items.push('Hummus');
    d.done.push('fridge-add-1');
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  }
  return d;
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }

// ---------- helpers ----------
const $app = document.getElementById('app');
const uid = () => Math.random().toString(36).slice(2, 10);
const norm = s => s.trim().toLowerCase();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || uid();
const baseUrl = () => location.origin + location.pathname;
const spotUrl = id => `${baseUrl()}#/spot/${id}`;
const findSpot = id => data.spots.find(s => s.id === id);
const openEntry = name => data.list.find(i => !i.done && norm(i.name) === norm(name));
const noteColor = spot => NOTE_COLORS[Math.max(0, data.spots.indexOf(spot)) % NOTE_COLORS.length];
const CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const PEN_CHECK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L21 5"/></svg>';

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 1800);
}
function buzz() { if (navigator.vibrate) navigator.vibrate(30); }

function addToList(name, spot) {
  if (openEntry(name)) return false;
  data.list.push({ id: uid(), name: name.trim(), spot: spot || null, done: false, addedAt: Date.now() });
  save();
  return true;
}
function removeOpen(name) {
  data.list = data.list.filter(i => !(i.done === false && norm(i.name) === norm(name)));
  save();
}

function noteHtml(spot, inner, extraClass = '') {
  const c = noteColor(spot);
  return `<div class="note ${extraClass}" style="background:${c.paper}">
    <span class="pin" style="background:${c.pin}"></span>${inner}</div>`;
}

function bottomBar(placeholder, rightHtml, formId) {
  return `<div class="bottombar"><form id="${formId}">
    <label class="sr" for="${formId}-in">${esc(placeholder)}</label>
    <input id="${formId}-in" type="text" placeholder="${esc(placeholder)}" autocomplete="off" enterkeyhint="done">
    ${rightHtml}
  </form></div>`;
}

// ---------- shopping list ----------
function viewList() {
  const open = data.list.filter(i => !i.done).sort((a, b) => a.addedAt - b.addedAt);
  const done = data.list.filter(i => i.done);

  const row = i => {
    const sp = i.spot && findSpot(i.spot);
    return `<li data-id="${i.id}" class="${i.done ? 'done' : ''}" role="checkbox" aria-checked="${i.done}" tabindex="0">
      <span class="box">${i.done ? PEN_CHECK : ''}</span>
      <span class="name">${esc(i.name.toLowerCase())}</span>
      ${sp ? `<span class="where">${esc(sp.name)}</span>` : ''}
    </li>`;
  };
  const blanks = Math.max(1, 4 - open.length - done.length);

  $app.innerHTML = `
    <div class="paper">
      <span class="pin"></span>
      <h1>Shopping list</h1>
      ${open.length || done.length ? '' : '<p class="empty-msg">nothing to buy right now ✓<br>tap a sticker to add things</p>'}
      <ul class="rows">
        ${open.map(row).join('')}${done.map(row).join('')}
        ${'<li class="blank" aria-hidden="true"></li>'.repeat(blanks)}
      </ul>
      ${done.length ? `<button class="tear" id="tear">✂ tear off ${done.length} bought item${done.length > 1 ? 's' : ''}</button>` : ''}
    </div>
    ${open.length || done.length ? `<div class="send-row">
      ${open.length ? `<button class="btn light" id="emailBtn">${MAIL_ICON}Email me</button>` : ''}
      ${open.length && navigator.share ? `<button class="btn light icon-only" id="shareBtn" aria-label="Share the list">${SHARE_ICON}</button>` : ''}
      <button class="btn light danger-text" id="clearBtn">${TRASH_ICON}Clear list</button>
    </div>` : ''}
    ${bottomBar('write an item…', '<button class="btn" type="submit">Add</button>', 'addForm')}
  `;

  document.getElementById('addForm').onsubmit = e => {
    e.preventDefault();
    const v = document.getElementById('addForm-in').value.trim();
    if (!v) return;
    if (!addToList(v)) toast(`${v} is already on the list`);
    render();
    document.getElementById('addForm-in').focus();
  };

  $app.querySelectorAll('.rows li[data-id]').forEach(li => {
    const toggle = () => {
      const item = data.list.find(i => i.id === li.dataset.id);
      item.done = !item.done;
      buzz(); save(); render();
    };
    li.onclick = toggle;
    li.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } };
  });

  const tear = document.getElementById('tear');
  if (tear) tear.onclick = () => { data.list = data.list.filter(i => !i.done); save(); render(); toast('torn off ✂'); };

  const emailBtn = document.getElementById('emailBtn');
  if (emailBtn) emailBtn.onclick = () => {
    if (data.email) return emailList();
    toast('add your email in Settings first');
    location.hash = '#/settings/email';
  };
  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) clearBtn.onclick = () => {
    const n = data.list.length;
    confirmSheet({
      title: 'Clear the list?',
      message: `This removes all ${n} item${n > 1 ? 's' : ''} from your shopping list. You can’t undo it.`,
      ok: 'Yes, clear it',
      onOk: () => { data.list = []; save(); render(); toast('list cleared'); },
    });
  };
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) shareBtn.onclick = () => navigator.share({ title: 'Shopping list', text: listText() }).catch(() => {});
}

// ---------- sending the list ----------
const MAIL_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
const SHARE_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';

function listText() {
  const open = data.list.filter(i => !i.done).sort((a, b) => a.addedAt - b.addedAt);
  const date = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  const lines = open.map(i => {
    const sp = i.spot && findSpot(i.spot);
    return `☐ ${i.name}${sp ? ` (${sp.name})` : ''}`;
  });
  return `Shopping list – ${date}\n\n${lines.join('\n')}\n\n— sent from Fridgy\n`;
}

// Opens your email app with the list filled in; you just tap Send.
function emailList() {
  const subject = `Shopping list (${data.list.filter(i => !i.done).length} items)`;
  location.href = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(listText())}`;
}

const TRASH_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

// A "are you sure?" box in the sticky-note style.
function confirmSheet({ title, message, ok, onOk }) {
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet" role="alertdialog" aria-labelledby="cs-t" aria-describedby="cs-m">
      <h1 id="cs-t">${esc(title)}</h1>
      <p class="msg" id="cs-m">${esc(message)}</p>
      <div class="actions" style="justify-content:center">
        <button class="btn light" data-no>Cancel</button>
        <button class="btn danger-fill" data-yes>${esc(ok)}</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('[data-no]').onclick = close;
  ov.onclick = e => { if (e.target === ov) close(); };
  ov.querySelector('[data-yes]').onclick = () => { close(); onOk(); };
  ov.querySelector('[data-no]').focus();
}

// ---------- a spot (what a sticker opens) ----------
function viewSpot(id, editing) {
  const spot = findSpot(id);
  if (!spot) {
    $app.innerHTML = `<div class="empty-state">no note called “${esc(id)}”<br><br><a href="#/spots">see all spots</a></div>`;
    return;
  }
  if (editing) return viewSpotEdit(spot);

  const low = data.list.filter(i => !i.done && i.spot === spot.id).map(i => i.name.toLowerCase());
  const openCount = data.list.filter(i => !i.done).length;

  $app.innerHTML = `
    ${noteHtml(spot, `
      <h1>${esc(spot.name)}</h1>
      <p class="low">running low on… ${low.length ? `<b>${esc(low.join(', '))}</b>` : 'nothing yet'}</p>`)}
    <p class="hint">Tap a magnet to add it</p>
    <div class="magnets">
      ${spot.items.map(name => {
        const on = !!openEntry(name);
        const pop = on && justTapped === norm(name);
        return `<button class="magnet ${on ? 'on' : ''} ${pop ? 'pop' : ''}" data-name="${esc(name)}" aria-pressed="${on}">
          ${magnetSvg(name)}
          <span class="label">${esc(name)}</span>
          ${on ? `<span class="badge">${CHECK}</span>` : ''}
        </button>`;
      }).join('')}
    </div>
    <p style="text-align:center;margin-top:22px"><a class="btn small light" href="#/spot/${spot.id}/edit">Edit magnets</a></p>
    ${bottomBar('write something else…', `<a class="btn" href="#/">List${openCount ? ` · ${openCount}` : ''}</a>`, 'otherForm')}
  `;
  justTapped = null;

  $app.querySelectorAll('.magnet').forEach(b => {
    b.onclick = () => {
      const name = b.dataset.name;
      if (openEntry(name)) { removeOpen(name); toast(`took ${name.toLowerCase()} off`); }
      else { addToList(name, spot.id); justTapped = norm(name); toast(`✓ ${name.toLowerCase()} added`); }
      buzz(); render();
    };
  });

  document.getElementById('otherForm').onsubmit = e => {
    e.preventDefault();
    const v = document.getElementById('otherForm-in').value.trim();
    if (!v) return;
    toast(addToList(v, spot.id) ? `✓ ${v.toLowerCase()} added` : `${v} is already on the list`);
    buzz(); render();
  };
}

function viewSpotEdit(spot) {
  $app.innerHTML = `
    ${noteHtml(spot, `
      <label class="sr" for="name">Spot name</label>
      <input id="name" class="field" value="${esc(spot.name)}" style="font-size:40px;font-weight:700;height:60px;background:rgba(255,255,255,.6);width:100%">
      <p class="low" style="margin-top:10px">tap × to take a magnet off</p>`)}
    <h3>Magnets</h3>
    <div class="magnets">
      ${spot.items.map((n, i) => `
        <button class="magnet" data-i="${i}" aria-label="Remove ${esc(n)}">
          ${magnetSvg(n)}
          <span class="label">${esc(n)}</span>
          <span class="x">×</span>
        </button>`).join('') || '<p class="empty-msg">no magnets yet</p>'}
    </div>
    <h3>Add a magnet</h3>
    <form class="edit-row" id="itemForm">
      <label class="sr" for="itemInput">Item name</label>
      <input id="itemInput" class="field" placeholder="e.g. bananas" autocomplete="off">
      <button class="btn" type="submit">Add</button>
    </form>
    <p class="note-text">Drawn magnets exist for milk, eggs, butter, cheese, yogurt, juice, bread, pasta, rice, coffee, cereal, olive oil, apples, bananas, tomatoes, water, toilet paper, toothpaste, soap, shampoo, dish soap, sponges, trash bags and laundry detergent. Anything else gets a colored magnet with its first letter.</p>
    <div class="done-row">
      <a class="btn" href="#/spot/${spot.id}">Done</a>
      <button class="btn danger" id="del">Delete spot</button>
    </div>
  `;

  const saveName = () => { spot.name = document.getElementById('name').value.trim() || spot.name; save(); };
  document.getElementById('name').onchange = saveName;

  $app.querySelectorAll('.magnet[data-i]').forEach(b => {
    b.onclick = () => { saveName(); spot.items.splice(+b.dataset.i, 1); save(); render(); };
  });
  document.getElementById('itemForm').onsubmit = e => {
    e.preventDefault();
    const v = document.getElementById('itemInput').value.trim();
    if (v && !spot.items.some(n => norm(n) === norm(v))) spot.items.push(v.charAt(0).toUpperCase() + v.slice(1));
    saveName(); save(); render();
    document.getElementById('itemInput').focus();
  };
  document.getElementById('del').onclick = () => {
    confirmSheet({
      title: `Delete ${spot.name}?`,
      message: 'Its NFC sticker will stop working until you write it again.',
      ok: 'Yes, delete it',
      onOk: () => { data.spots = data.spots.filter(s => s !== spot); save(); location.hash = '#/spots'; },
    });
  };
}

// ---------- all spots ----------
function viewSpots() {
  $app.innerHTML = `
    <p class="note-text">Tap a note to add things from it to your list.</p>
    <div class="spot-notes">
      ${data.spots.map((s, i) => {
        const c = noteColor(s);
        const onList = data.list.filter(x => !x.done && x.spot === s.id).length;
        return `<a class="note spot-card ${i % 2 ? 'tilt-r' : ''}" href="#/spot/${s.id}" style="background:${c.paper}">
          <span class="pin" style="background:${c.pin}"></span>
          <h2>${esc(s.name)}</h2>
          <div class="mini-magnets">${s.items.slice(0, 5).map(magnetSvg).join('')}</div>
          <span class="card-foot">${onList ? `${onList} on the list` : `${s.items.length} magnets`} <span aria-hidden="true">→</span></span>
        </a>`;
      }).join('')}
    </div>
    <h3>Add a spot</h3>
    <form class="add-spot" id="spotForm">
      <label class="sr" for="spotName">Spot name</label>
      <input id="spotName" class="field" placeholder="e.g. kids’ drawer" autocomplete="off">
      <button class="btn" type="submit">Add</button>
    </form>
    <p class="note-text">Write NFC stickers for your spots in Settings (⚙ top right).</p>
  `;

  document.getElementById('spotForm').onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById('spotName').value.trim();
    if (!name) return;
    let id = slug(name);
    while (findSpot(id)) id += '-' + uid().slice(0, 3);
    data.spots.push({ id, name: name.charAt(0).toUpperCase() + name.slice(1), emoji: '📍', items: [] });
    save();
    location.hash = `#/spot/${id}/edit`;
  };
}

// ---------- settings: a small menu, then one page each for email and NFC ----------
const CHEVRON = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const NFC_ICON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8.5a6 6 0 0 1 0 7M9.5 6a10 10 0 0 1 0 12M13 4a13 13 0 0 1 0 16"/><circle cx="3.5" cy="12" r="1.2" fill="currentColor"/></svg>';

function settingsPage(title, inner) {
  $app.innerHTML = `
    <a class="back" href="#/settings">‹ Settings</a>
    <div class="paper settings">
      <span class="pin"></span>
      <h1>${title}</h1>
      ${inner}
    </div>`;
}

function viewSettings(page) {
  if (page === 'email') return viewSettingsEmail();
  if (page === 'nfc') return viewSettingsNfc();
  const n = data.spots.length;
  $app.innerHTML = `
    <div class="paper settings">
      <span class="pin"></span>
      <h1>Settings</h1>
      <ul class="menu">
        <li><a href="#/settings/email">
          <span class="menu-icon">${MAIL_ICON}</span>
          <span class="menu-text"><b>Enter email</b><small>${data.email ? esc(data.email) : 'Not set yet'}</small></span>
          ${CHEVRON}
        </a></li>
        <li><a href="#/settings/nfc">
          <span class="menu-icon">${NFC_ICON}</span>
          <span class="menu-text"><b>NFC stickers</b><small>${n} spot${n === 1 ? '' : 's'} to write</small></span>
          ${CHEVRON}
        </a></li>
      </ul>
    </div>`;
}

function viewSettingsEmail() {
  settingsPage('Email', `
    <p class="note-text">Where “Email me” sends your list. Saved only on this phone.</p>
    <form class="edit-row" id="emailForm">
      <label class="sr" for="emailIn">Email address</label>
      <input id="emailIn" class="field" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${esc(data.email || '')}">
      <button class="btn" type="submit">Save</button>
    </form>`);
  const input = document.getElementById('emailIn');
  if (!data.email) input.focus();
  document.getElementById('emailForm').onsubmit = e => {
    e.preventDefault();
    const v = input.value.trim();
    if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { toast('that email looks wrong'); return; }
    data.email = v; save();
    toast(v ? '✓ email saved' : 'email removed');
    input.blur();
    location.hash = '#/settings';
  };
}

function viewSettingsNfc() {
  const canWriteNfc = 'NDEFReader' in window;
  settingsPage('NFC stickers', `
    <p class="note-text">${canWriteNfc
      ? 'Tap “Write”, then hold a sticker to the back of your phone. A green ✓ shows once a sticker is written or has been tapped.'
      : 'Writing stickers works in the app on your Android phone. Here you can copy each sticker’s link.'}</p>
    <ul class="nfc-rows">
      ${data.spots.map(s => `<li>
        <span class="dot" style="background:${noteColor(s).pin}"></span>
        <span class="nfc-name">${esc(s.name)}${s.sticker ? `<span class="nfc-ok" title="Sticker written" aria-label="sticker written">${CHECK}</span>` : ''}</span>
        ${canWriteNfc ? `<button class="btn small" data-write="${s.id}">Write</button>` : ''}
        <button class="btn small light" data-copy="${s.id}" aria-label="Copy link for ${esc(s.name)}">Copy</button>
      </li>`).join('')}
    </ul>`);
  $app.querySelectorAll('[data-copy]').forEach(b => {
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(spotUrl(b.dataset.copy)); toast('link copied'); }
      catch { prompt('Copy this link:', spotUrl(b.dataset.copy)); }
    };
  });
  $app.querySelectorAll('[data-write]').forEach(b => {
    b.onclick = () => writeSticker(findSpot(b.dataset.write));
  });
}

// ---------- NFC writing (Chrome on Android) ----------
async function writeSticker(spot) {
  const ctrl = new AbortController();
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet" style="background:${noteColor(spot).paper}">
      <div class="nfc-icon">📲</div>
      <h1>${esc(spot.name)}</h1>
      <p class="msg">Hold the sticker against the back of your phone, near the camera.</p>
      <button class="btn light" data-close>Cancel</button>
    </div>`;
  document.body.appendChild(ov);
  const msg = ov.querySelector('.msg');
  const btn = ov.querySelector('[data-close]');
  const close = () => { ctrl.abort(); ov.remove(); };
  btn.onclick = close;

  try {
    const ndef = new NDEFReader();
    await ndef.write(
      { records: [{ recordType: 'url', data: spotUrl(spot.id) }] },
      { signal: ctrl.signal, overwrite: true }
    );
    buzz();
    spot.sticker = true; save();
    btn.onclick = () => { close(); render(); };
    ov.querySelector('.sheet').classList.add('ok');
    ov.querySelector('.nfc-icon').textContent = '✅';
    msg.textContent = `Sticker ready! Tapping it now opens ${spot.name}.`;
    btn.textContent = 'Done';
    btn.className = 'btn';
  } catch (err) {
    if (ctrl.signal.aborted) return;
    ov.querySelector('.nfc-icon').textContent = '⚠️';
    msg.textContent = err.name === 'NotAllowedError'
      ? 'NFC permission was blocked. Allow NFC for this app in Chrome’s site settings, then try again.'
      : err.name === 'NotReadableError' || err.name === 'NotSupportedError'
        ? 'NFC is off or unavailable. Turn on NFC in quick settings, then try again.'
        : `Couldn’t write the sticker (${err.message}). Hold it still for a second and try again.`;
    btn.textContent = 'Close';
  }
}

// ---------- router ----------
function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let nav = 'list';
  if (parts[0] === 'spot' && parts[1]) { viewSpot(decodeURIComponent(parts[1]), parts[2] === 'edit'); nav = ''; }
  else if (parts[0] === 'spots') { viewSpots(); nav = 'spots'; }
  else if (parts[0] === 'settings') { viewSettings(parts[1]); nav = 'settings'; }
  else viewList();
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
}

// A spot page opened from outside the app means its NFC sticker works:
// remember it so Settings › NFC stickers shows a green check.
let visibleAt = 0;
function markSticker() {
  const m = location.hash.match(/^#\/spot\/([^/]+)$/);
  const spot = m && findSpot(decodeURIComponent(m[1]));
  if (spot && !spot.sticker) { spot.sticker = true; save(); }
}
window.addEventListener('hashchange', () => {
  if (document.hidden || Date.now() - visibleAt < 2000) markSticker();
  render(); window.scrollTo(0, 0);
});
// Keep multiple open tabs (e.g. one per NFC tap) in sync.
window.addEventListener('storage', e => { if (e.key === STORE_KEY) { data = load(); render(); } });

// Android keeps the app alive in the background, so reopening it would show
// whatever page you left. Opening the app should show the shopping list:
//  - Leaving a sticker page (e.g. the Fridge) switches back to the list right
//    away, so the next sticker tap is always a new address and opens its page.
//  - Leaving any other page (Spots, Edit) for a while also comes back on the list.
const BACK_TO_LIST_AFTER_MS = 15000;
const isStickerPage = () => /^#\/spot\/[^/]+$/.test(location.hash);
let hiddenAt = 0, hashWhenHidden = '';
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (isStickerPage()) { history.replaceState(null, '', '#/'); render(); }
    hiddenAt = Date.now(); hashWhenHidden = location.hash;
    return;
  }
  visibleAt = Date.now();
  if (!hiddenAt) return;
  const away = Date.now() - hiddenAt;
  hiddenAt = 0;
  if (away < BACK_TO_LIST_AFTER_MS) return;
  setTimeout(() => {
    const cameFromSticker = location.hash !== hashWhenHidden;
    if (!cameFromSticker && location.hash.replace(/^#\/?/, '') !== '') location.hash = '#/';
  }, 400);
});

markSticker(); // opened straight onto a spot page, e.g. by a sticker tap
render();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
