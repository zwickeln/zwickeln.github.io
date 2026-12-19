// Product-shaped "magnet" drawings. Each entry is the inside of an
// <svg viewBox="0 0 100 110"> whose default stroke is the dark outline.
// Items without a drawing get a plain colored magnet with their initial.

const ICONS = {
  milk: `<rect x="43" y="4" width="14" height="11" rx="2" fill="#2F6BC4"/>
    <path d="M24 40 L36 14 L64 14 L76 40 Z" fill="#E4EAF3"/>
    <rect x="24" y="40" width="52" height="64" rx="3" fill="#FFFFFF"/>
    <rect x="25.5" y="58" width="49" height="26" fill="#2F6BC4" stroke="none"/>
    <text x="50" y="76" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="12" fill="#FFFFFF" stroke="none">MILK</text>`,

  eggs: `<path d="M50 14 C70 14 82 48 82 70 C82 90 68 104 50 104 C32 104 18 90 18 70 C18 48 30 14 50 14 Z" fill="#FBEBD3"/>
    <ellipse cx="37" cy="48" rx="6" ry="11" fill="#FFFFFF" stroke="none" transform="rotate(20 37 48)"/>`,

  butter: `<path d="M10 56 L32 40 L90 40 L68 56 Z" fill="#FFE79A"/>
    <path d="M68 56 L90 40 L90 74 L68 90 Z" fill="#E3B93A"/>
    <rect x="10" y="56" width="58" height="34" fill="#F7D35C"/>
    <rect x="10" y="56" width="30" height="34" fill="#FFFFFF"/>
    <path d="M17 68 H33 M17 76 H29" stroke="#C8432B" stroke-width="2.5" stroke-linecap="round"/>`,

  cheese: `<path d="M8 80 L80 30 L92 38 L14 92 Z" fill="#FFD966"/>
    <path d="M14 92 L92 92 L92 38 Z" fill="#F5B82E"/>
    <circle cx="70" cy="76" r="6" fill="#D9951A" stroke="none"/>
    <circle cx="82" cy="58" r="4" fill="#D9951A" stroke="none"/>
    <circle cx="52" cy="84" r="4" fill="#D9951A" stroke="none"/>`,

  yogurt: `<path d="M18 30 L82 30 L72 102 L28 102 Z" fill="#FFFFFF"/>
    <path d="M21 52 L79 52 L75.5 78 L24.5 78 Z" fill="#F7C6D4" stroke="none"/>
    <circle cx="50" cy="65" r="7" fill="#D63A5E" stroke="none"/>
    <ellipse cx="50" cy="30" rx="34" ry="9" fill="#E86A8E"/>`,

  juice: `<path d="M60 24 L60 6 L72 2" fill="none" stroke="#E04848" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 30 L36 22 L86 22 L74 30 Z" fill="#F9B565"/>
    <path d="M74 30 L86 22 L86 96 L74 104 Z" fill="#D9731A"/>
    <rect x="24" y="30" width="50" height="74" fill="#F28C28"/>
    <circle cx="49" cy="70" r="14" fill="#FFC55C"/>
    <path d="M49 56 C52 50 58 48 62 50 C58 54 54 56 49 56 Z" fill="#4CA85A" stroke-width="2"/>`,

  bread: `<path d="M12 62 C10 40 28 32 50 32 C72 32 90 40 88 62 L82 98 L18 98 Z" fill="#E3A35E"/>
    <path d="M18 62 C18 46 32 40 50 40 C68 40 82 46 82 62" fill="none" stroke="#F4C98C" stroke-width="4" stroke-linecap="round"/>
    <path d="M34 50 L40 62 M50 48 L56 60 M66 50 L72 62" stroke="#A8662A" stroke-width="3" stroke-linecap="round"/>`,

  pasta: `<rect x="24" y="12" width="52" height="92" rx="6" fill="#F4D27A"/>
    <rect x="24" y="12" width="52" height="14" rx="6" fill="#C8432B"/>
    <rect x="32" y="40" width="36" height="44" rx="10" fill="#FFF6D6"/>
    <path d="M38 52 L48 46 M44 64 L56 56 M40 76 L50 70 M54 78 L62 72 M52 50 L62 46" stroke="#E0A530" stroke-width="4" stroke-linecap="round"/>`,

  rice: `<path d="M30 36 C20 60 18 84 22 100 L78 100 C82 84 80 60 70 36 Z" fill="#EFE8D8"/>
    <path d="M36 36 L64 36 L60 18 L40 18 Z" fill="#EFE8D8"/>
    <rect x="33" y="30" width="34" height="8" rx="4" fill="#C8432B"/>
    <text x="50" y="78" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="14" fill="#6B5A2E" stroke="none">RICE</text>`,

  coffee: `<path d="M36 30 C30 22 42 18 36 8 M54 30 C48 22 60 18 54 8" fill="none" stroke="#9AA3A8" stroke-width="3" stroke-linecap="round"/>
    <path d="M72 52 C90 52 90 84 72 84" fill="none" stroke-width="7"/>
    <path d="M72 52 C90 52 90 84 72 84" fill="none" stroke="#FFFFFF" stroke-width="2"/>
    <path d="M18 38 L74 38 L70 96 C70 100 66 102 62 102 L30 102 C26 102 22 100 22 96 Z" fill="#FFFFFF"/>
    <path d="M20.5 56 L71.6 56 L70.5 72 L21.7 72 Z" fill="#8C5A3C" stroke="none"/>
    <ellipse cx="46" cy="38" rx="28" ry="6" fill="#6B3E22"/>`,

  cereal: `<path d="M76 14 L86 22 L86 104 L76 104 Z" fill="#B83A28"/>
    <rect x="22" y="14" width="54" height="90" rx="3" fill="#E8513A"/>
    <circle cx="40" cy="54" r="5" fill="#F5B82E"/><circle cx="52" cy="50" r="5" fill="#F5B82E"/><circle cx="60" cy="56" r="5" fill="#F5B82E"/>
    <path d="M30 60 L68 60 C68 78 60 86 49 86 C38 86 30 78 30 60 Z" fill="#FFFFFF"/>
    <rect x="30" y="24" width="38" height="12" rx="3" fill="#FFF3A8" stroke="none"/>`,

  'olive oil': `<rect x="40" y="4" width="20" height="10" rx="2" fill="#2A2622"/>
    <rect x="43" y="14" width="14" height="18" fill="#B8C94A"/>
    <path d="M43 32 C32 40 28 50 28 60 L28 98 C28 102 30 104 34 104 L66 104 C70 104 72 102 72 98 L72 60 C72 50 68 40 57 32 Z" fill="#B8C94A"/>
    <rect x="34" y="62" width="32" height="28" rx="4" fill="#FFF6D6"/>
    <ellipse cx="50" cy="76" rx="7" ry="9" fill="#556B2F" stroke="none"/>`,

  'toilet paper': `<path d="M20 30 L20 94 A30 10 0 0 0 80 94 L80 30" fill="#FFFFFF"/>
    <path d="M80 44 L80 104 L64 100 L64 52" fill="#F7F7F2"/>
    <ellipse cx="50" cy="30" rx="30" ry="10" fill="#F2F2EC"/>
    <ellipse cx="50" cy="30" rx="10" ry="4" fill="#C9B79C"/>
    <circle cx="34" cy="60" r="2" fill="#C5CCD0" stroke="none"/><circle cx="46" cy="72" r="2" fill="#C5CCD0" stroke="none"/><circle cx="34" cy="84" r="2" fill="#C5CCD0" stroke="none"/><circle cx="52" cy="56" r="2" fill="#C5CCD0" stroke="none"/>`,

  toothpaste: `<rect x="22" y="8" width="56" height="12" rx="2" fill="#E4EAF3"/>
    <path d="M24 20 L76 20 L64 90 L36 90 Z" fill="#FFFFFF"/>
    <path d="M26.5 40 L73.5 40 L70 60 L30 60 Z" fill="#2F6BC4" stroke="none"/>
    <path d="M30 60 L70 60 L68.3 70 L31.7 70 Z" fill="#C8432B" stroke="none"/>
    <rect x="40" y="90" width="20" height="14" rx="3" fill="#2F6BC4"/>`,

  soap: `<rect x="12" y="50" width="76" height="46" rx="20" fill="#9AD6C8"/>
    <rect x="24" y="58" width="44" height="10" rx="5" fill="#C9EEE5" stroke="none"/>
    <circle cx="30" cy="34" r="9" fill="#FFFFFF"/>
    <circle cx="50" cy="22" r="7" fill="#FFFFFF"/>
    <circle cx="68" cy="34" r="10" fill="#FFFFFF"/>`,

  shampoo: `<rect x="36" y="6" width="28" height="16" rx="4" fill="#2A2622"/>
    <rect x="41" y="22" width="18" height="14" fill="#8C6BD8"/>
    <rect x="26" y="36" width="48" height="68" rx="13" fill="#8C6BD8"/>
    <rect x="34" y="56" width="32" height="30" rx="4" fill="#FFFFFF"/>
    <path d="M40 66 H60 M40 75 H54" stroke="#8C6BD8" stroke-width="3" stroke-linecap="round"/>`,

  'dish soap': `<path d="M48 20 L48 8 L64 8" fill="none" stroke-width="4" stroke-linecap="round"/>
    <rect x="40" y="18" width="20" height="16" rx="3" fill="#FFFFFF"/>
    <rect x="28" y="34" width="44" height="70" rx="12" fill="#4CB6E0"/>
    <circle cx="44" cy="62" r="7" fill="#FFFFFF" stroke-width="2.5"/>
    <circle cx="58" cy="76" r="5" fill="#FFFFFF" stroke-width="2.5"/>
    <circle cx="44" cy="86" r="4" fill="#FFFFFF" stroke-width="2.5"/>`,

  sponges: `<rect x="12" y="52" width="76" height="40" rx="8" fill="#F7D35C"/>
    <rect x="12" y="38" width="76" height="18" rx="6" fill="#3E9E5B"/>
    <circle cx="28" cy="70" r="4" fill="#E3B93A" stroke="none"/><circle cx="46" cy="78" r="3" fill="#E3B93A" stroke="none"/><circle cx="62" cy="68" r="4" fill="#E3B93A" stroke="none"/><circle cx="76" cy="80" r="3" fill="#E3B93A" stroke="none"/>`,

  'trash bags': `<path d="M42 36 C30 22 30 12 40 16 C46 18 48 28 50 34 C52 28 54 18 60 16 C70 12 70 22 58 36 Z" fill="#3C4248"/>
    <path d="M38 36 L62 36 C78 50 84 76 78 98 C76 102 72 104 68 104 L32 104 C28 104 24 102 22 98 C16 76 22 50 38 36 Z" fill="#3C4248"/>
    <path d="M34 54 C30 66 30 80 34 92" fill="none" stroke="#7A838B" stroke-width="3" stroke-linecap="round"/>`,

  'laundry detergent': `<path d="M58 40 L58 26 C58 20 62 18 68 18 L74 18 C80 18 82 22 82 28 L82 40" fill="none" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 40 L58 26 C58 20 62 18 68 18 L74 18 C80 18 82 22 82 28 L82 40" fill="none" stroke="#2F6BC4" stroke-width="3" stroke-linecap="round"/>
    <rect x="24" y="24" width="22" height="16" rx="3" fill="#2F6BC4"/>
    <path d="M18 40 L84 40 L84 98 C84 102 82 104 78 104 L24 104 C20 104 18 102 18 98 Z" fill="#5AA9E6"/>
    <rect x="28" y="56" width="46" height="32" rx="5" fill="#FFFFFF"/>
    <path d="M34 72 C40 64 46 80 52 72 C58 64 64 80 68 72" fill="none" stroke="#2F6BC4" stroke-width="3" stroke-linecap="round"/>`,

  apples: `<path d="M50 34 L52 16" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M53 24 C60 14 72 14 74 16 C70 26 60 28 53 24 Z" fill="#4CA85A"/>
    <path d="M50 34 C40 24 16 28 16 58 C16 86 36 104 50 98 C64 104 84 86 84 58 C84 28 60 24 50 34 Z" fill="#D94B3D"/>
    <ellipse cx="32" cy="54" rx="5" ry="10" fill="#FFFFFF" opacity=".7" stroke="none" transform="rotate(15 32 54)"/>`,

  bananas: `<path d="M22 22 L32 22 L32 32 L22 32 Z" fill="#6B5A2E"/>
    <path d="M24 30 C16 70 42 100 88 86 C90 80 86 74 80 76 C48 84 34 62 34 30 Z" fill="#F7D35C"/>
    <path d="M30 40 C32 64 48 80 76 80" fill="none" stroke="#E3B93A" stroke-width="3" stroke-linecap="round"/>`,

  tomatoes: `<path d="M50 34 C76 34 86 52 86 68 C86 88 70 102 50 102 C30 102 14 88 14 68 C14 52 24 34 50 34 Z" fill="#E04848"/>
    <path d="M50 42 L40 30 L50 34 L58 26 L56 36 L68 36 L54 42 L50 50 L46 42 L32 40 Z" fill="#4CA85A" stroke-width="2.5"/>
    <ellipse cx="32" cy="64" rx="5" ry="9" fill="#FFFFFF" opacity=".6" stroke="none"/>`,

  water: `<rect x="40" y="4" width="20" height="10" rx="2" fill="#2F6BC4"/>
    <path d="M42 14 L58 14 L60 24 C68 28 72 32 72 40 L72 98 C72 102 70 104 66 104 L34 104 C30 104 28 102 28 98 L28 40 C28 32 32 28 40 24 Z" fill="#D7EEFA"/>
    <rect x="29.5" y="56" width="41" height="22" fill="#2F6BC4" stroke="none"/>
    <path d="M30 88 H70 M30 46 H70" stroke="#A9D3EE" stroke-width="2.5"/>`,
};

const ICON_ALIASES = {
  egg: 'eggs', 'butter block': 'butter', yoghurt: 'yogurt', 'orange juice': 'juice',
  loaf: 'bread', spaghetti: 'pasta', noodles: 'pasta', cereals: 'cereal', oil: 'olive oil',
  'toilet roll': 'toilet paper', 'toilet rolls': 'toilet paper', tp: 'toilet paper',
  'hand soap': 'soap', 'dishwashing liquid': 'dish soap', 'washing up liquid': 'dish soap',
  sponge: 'sponges', 'garbage bags': 'trash bags', 'bin bags': 'trash bags', 'trash bag': 'trash bags',
  detergent: 'laundry detergent', laundry: 'laundry detergent', apple: 'apples', banana: 'bananas',
  tomato: 'tomatoes', 'mineral water': 'water', tea: 'coffee',
};

const MAGNET_COLORS = ['#2F6BC4', '#B85A12', '#2E7D4F', '#6B4FC4', '#C8432B', '#1E7A80', '#A0447A'];

function iconKey(name) {
  const n = name.trim().toLowerCase();
  if (ICONS[n]) return n;
  if (ICON_ALIASES[n]) return ICON_ALIASES[n];
  if (n.endsWith('s') && ICONS[n.slice(0, -1)]) return n.slice(0, -1);
  if (ICONS[n + 's']) return n + 's';
  return null;
}

// Full <svg> for an item: its drawing, or a colored magnet with its initial.
function magnetSvg(name) {
  const key = iconKey(name);
  const open = '<svg class="shape" viewBox="0 0 100 110" aria-hidden="true" stroke="#2A2622" stroke-width="3" stroke-linejoin="round">';
  if (key) return open + ICONS[key] + '</svg>';
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const color = MAGNET_COLORS[h % MAGNET_COLORS.length];
  const letter = (name.trim()[0] || '?').toUpperCase().replace(/[&<>"']/g, '');
  return open + `<rect x="14" y="20" width="72" height="72" rx="24" fill="${color}"/>
    <text x="50" y="72" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="46" fill="#FFFFFF" stroke="none">${letter}</text></svg>`;
}
