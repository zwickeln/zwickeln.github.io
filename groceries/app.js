// Groceries — NFC-friendly shopping list.
// Each NFC sticker holds a link like  https://your-site/#/spot/fridge
// Tapping it opens the "Fridge" page, where one tap adds an item to the list.

const STORE_KEY = 'groceries-v1';

const DEFAULT_DATA = {
  spots: [
    { id: 'fridge',   name: 'Fridge',   emoji: '🧊', items: ['Milk', 'Eggs', 'Butter', 'Cheese', 'Yogurt', 'Juice'] },
    { id: 'pantry',   name: 'Pantry',   emoji: '🥫', items: ['Bread', 'Pasta', 'Rice', 'Coffee', 'Cereal', 'Olive oil'] },
    { id: 'bathroom', name: 'Bathroom', emoji: '🧻', items: ['Toilet paper', 'Toothpaste', 'Soap', 'Shampoo'] },
    { id: 'cleaning', name: 'Cleaning', emoji: '🧽', items: ['Dish soap', 'Sponges', 'Trash bags', 'Laundry detergent'] },
  ],
  list: [], // { id, name, spot, done, addedAt }
};

let data = load();

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fall through */ }
  return structuredClone(DEFAULT_DATA);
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

// ---------- views ----------
function viewList() {
  const open = data.list.filter(i => !i.done).sort((a, b) => a.addedAt - b.addedAt);
  const done = data.list.filter(i => i.done);

  const row = i => {
    const sp = i.spot && findSpot(i.spot);
    return `<li data-id="${i.id}" class="${i.done ? 'done' : ''}">
      <span class="check">${i.done ? '✓' : ''}</span>
      <span class="name">${esc(i.name)}</span>
      ${sp ? `<span class="tag">${sp.emoji} ${esc(sp.name)}</span>` : ''}
      <button class="remove" data-remove="${i.id}" aria-label="Remove">×</button>
    </li>`;
  };

  $app.innerHTML = `
    <h1>Shopping list</h1>
    <p class="sub">${open.length ? `${open.length} item${open.length > 1 ? 's' : ''} to buy` : 'Nothing to buy right now'}</p>
    <form class="add-row" id="addForm">
      <input type="text" id="addInput" placeholder="Add something…" autocomplete="off" enterkeyhint="done">
      <button class="btn" type="submit">Add</button>
    </form>
    ${open.length ? `<ul class="list card">${open.map(row).join('')}</ul>`
      : `<div class="empty"><div class="big">🧺</div>Tap an NFC sticker around the house to add items.</div>`}
    ${done.length ? `
      <h2>In the cart</h2>
      <ul class="list card">${done.map(row).join('')}</ul>
      <p><button class="btn ghost small" id="clearDone">Clear ${done.length} bought item${done.length > 1 ? 's' : ''}</button></p>` : ''}
  `;

  document.getElementById('addForm').onsubmit = e => {
    e.preventDefault();
    const input = document.getElementById('addInput');
    const v = input.value.trim();
    if (!v) return;
    if (!addToList(v)) toast(`${v} is already on the list`);
    render();
    document.getElementById('addInput').focus();
  };

  $app.querySelectorAll('.list li').forEach(li => {
    li.onclick = e => {
      const rm = e.target.closest('[data-remove]');
      if (rm) {
        data.list = data.list.filter(i => i.id !== rm.dataset.remove);
      } else {
        const item = data.list.find(i => i.id === li.dataset.id);
        item.done = !item.done;
        buzz();
      }
      save(); render();
    };
  });

  const clear = document.getElementById('clearDone');
  if (clear) clear.onclick = () => { data.list = data.list.filter(i => !i.done); save(); render(); };
}

function viewSpot(id, editing) {
  const spot = findSpot(id);
  if (!spot) {
    $app.innerHTML = `<div class="empty"><div class="big">🤷</div>No spot called “${esc(id)}”.<br><br>
      <a href="#/spots">Manage spots</a></div>`;
    return;
  }

  if (editing) return viewSpotEdit(spot);

  $app.innerHTML = `
    <div class="spot-head">
      <span class="spot-emoji">${spot.emoji}</span>
      <div><h1>${esc(spot.name)}</h1><div class="sub" style="margin:0">Tap what’s running low</div></div>
    </div>
    <div class="grid">
      ${spot.items.map(name => {
        const on = !!openEntry(name);
        return `<button class="item-btn ${on ? 'on' : ''}" data-name="${esc(name)}">
          <span>${esc(name)}</span>
          <span class="state">${on ? '✓ On the list' : '+ Add'}</span>
        </button>`;
      }).join('')}
    </div>
    <h2>Something else?</h2>
    <form class="add-row" id="otherForm">
      <input type="text" id="otherInput" placeholder="e.g. Ketchup" autocomplete="off">
      <button class="btn" type="submit">Add</button>
    </form>
    <p class="actions" style="margin-top:20px">
      <a class="btn ghost small" href="#/">See full list</a>
      <a class="btn ghost small" href="#/spot/${spot.id}/edit">Edit items</a>
    </p>
  `;

  $app.querySelectorAll('.item-btn').forEach(b => {
    b.onclick = () => {
      const name = b.dataset.name;
      if (openEntry(name)) { removeOpen(name); toast(`Removed ${name}`); }
      else { addToList(name, spot.id); toast(`✓ ${name} added`); }
      buzz(); render();
    };
  });

  document.getElementById('otherForm').onsubmit = e => {
    e.preventDefault();
    const v = document.getElementById('otherInput').value.trim();
    if (!v) return;
    toast(addToList(v, spot.id) ? `✓ ${v} added` : `${v} is already on the list`);
    buzz(); render();
  };
}

function viewSpotEdit(spot) {
  $app.innerHTML = `
    <h1>Edit ${esc(spot.name)}</h1>
    <h2>Name &amp; icon</h2>
    <div class="add-row">
      <input type="text" id="emoji" value="${esc(spot.emoji)}" style="flex:0 0 64px;text-align:center" maxlength="4">
      <input type="text" id="name" value="${esc(spot.name)}">
    </div>
    <h2>Items</h2>
    <div class="chips">
      ${spot.items.map((n, i) => `<span class="chip">${esc(n)}<button data-i="${i}" aria-label="Remove">×</button></span>`).join('') || '<span class="note">No items yet</span>'}
    </div>
    <form class="add-row" id="itemForm">
      <input type="text" id="itemInput" placeholder="Add an item…" autocomplete="off">
      <button class="btn" type="submit">Add</button>
    </form>
    <p class="actions" style="margin-top:24px">
      <a class="btn" href="#/spot/${spot.id}">Done</a>
      <button class="btn danger" id="del">Delete spot</button>
    </p>
  `;

  const saveMeta = () => {
    spot.emoji = document.getElementById('emoji').value.trim() || '📍';
    spot.name = document.getElementById('name').value.trim() || spot.name;
    save();
  };
  document.getElementById('emoji').onchange = saveMeta;
  document.getElementById('name').onchange = saveMeta;

  $app.querySelectorAll('.chip button').forEach(b => {
    b.onclick = () => { saveMeta(); spot.items.splice(+b.dataset.i, 1); save(); render(); };
  });
  document.getElementById('itemForm').onsubmit = e => {
    e.preventDefault();
    const v = document.getElementById('itemInput').value.trim();
    if (v && !spot.items.some(n => norm(n) === norm(v))) spot.items.push(v);
    saveMeta(); save(); render();
    document.getElementById('itemInput').focus();
  };
  document.getElementById('del').onclick = () => {
    if (!confirm(`Delete “${spot.name}”? Its NFC sticker will stop working.`)) return;
    data.spots = data.spots.filter(s => s !== spot);
    save(); location.hash = '#/spots';
  };
}

function viewSpots() {
  const canWriteNfc = 'NDEFReader' in window;
  $app.innerHTML = `
    <h1>Spots</h1>
    <p class="sub">One spot per NFC sticker. Put the link on the sticker; tapping it opens that spot.</p>
    <div class="card">
      ${data.spots.map(s => `
        <div class="spot-row">
          <div class="top">
            <span style="font-size:26px">${s.emoji}</span>
            <a href="#/spot/${s.id}">${esc(s.name)}</a>
            <span class="tag">${s.items.length} items</span>
          </div>
          <div class="url">${esc(spotUrl(s.id))}</div>
          <div class="actions">
            ${canWriteNfc ? `<button class="btn small" data-write="${s.id}">📲 Write to NFC tag</button>` : ''}
            <button class="btn ghost small" data-copy="${s.id}">Copy link</button>
            <a class="btn ghost small" href="#/spot/${s.id}/edit">Edit</a>
          </div>
        </div>`).join('')}
    </div>
    <h2>Add a spot</h2>
    <form class="add-row" id="spotForm">
      <input type="text" id="spotEmoji" placeholder="📍" style="flex:0 0 64px;text-align:center" maxlength="4">
      <input type="text" id="spotName" placeholder="e.g. Kids’ drawer" autocomplete="off">
      <button class="btn" type="submit">Add</button>
    </form>
    <p class="note">${canWriteNfc
      ? 'Tap “Write to NFC tag”, then hold your phone against the sticker.'
      : 'To write stickers from this page, open it in Chrome on Android. On iPhone, use the free “NFC Tools” app: Write → Add a record → URL, and paste the link.'}</p>
  `;

  $app.querySelectorAll('[data-copy]').forEach(b => {
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(spotUrl(b.dataset.copy)); toast('Link copied'); }
      catch { prompt('Copy this link:', spotUrl(b.dataset.copy)); }
    };
  });

  $app.querySelectorAll('[data-write]').forEach(b => {
    b.onclick = () => writeSticker(findSpot(b.dataset.write));
  });

  document.getElementById('spotForm').onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById('spotName').value.trim();
    if (!name) return;
    let id = slug(name);
    while (findSpot(id)) id += '-' + uid().slice(0, 3);
    data.spots.push({ id, name, emoji: document.getElementById('spotEmoji').value.trim() || '📍', items: [] });
    save();
    location.hash = `#/spot/${id}/edit`;
  };
}

// ---------- NFC writing (Chrome on Android) ----------
async function writeSticker(spot) {
  const ctrl = new AbortController();
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet">
      <div class="nfc-icon">${spot.emoji}</div>
      <h1>${esc(spot.name)}</h1>
      <p class="msg">Hold the sticker against the back of your phone, near the camera.</p>
      <button class="btn ghost" data-close>Cancel</button>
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
  else viewList();
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
// Keep multiple open tabs (e.g. one per NFC tap) in sync.
window.addEventListener('storage', e => { if (e.key === STORE_KEY) { data = load(); render(); } });
render();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
