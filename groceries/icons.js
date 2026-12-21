// Product-shaped "magnet" drawings. Each entry is the inside of an
// <svg viewBox="0 0 100 110"> whose default stroke is the dark outline.
// Items without a drawing get a plain colored magnet with their initial.

const ICONS = {
  milk: `<path d="M24 40 L36 14 L64 14 L76 40 Z" fill="#E4EAF3"/>
    <rect x="43" y="4" width="14" height="11" rx="2" fill="#FFFFFF"/>
    <rect x="24" y="40" width="52" height="64" rx="3" fill="#FFFFFF"/>
    <g fill="#2F6BC4" stroke="none" opacity=".85">
      <rect x="26" y="42" width="8" height="8"/><rect x="42" y="42" width="8" height="8"/><rect x="58" y="42" width="8" height="8"/>
      <rect x="34" y="50" width="8" height="8"/><rect x="50" y="50" width="8" height="8"/><rect x="66" y="50" width="8" height="8"/>
      <rect x="26" y="58" width="8" height="8"/><rect x="42" y="58" width="8" height="8"/><rect x="58" y="58" width="8" height="8"/>
    </g>
    <rect x="30" y="72" width="40" height="22" rx="4" fill="#FFFFFF" stroke="#2F6BC4" stroke-width="2.5"/>
    <text x="50" y="88" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="13" fill="#2F6BC4" stroke="none">3%</text>`,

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

  coffee: `<g transform="rotate(-30 34 44)"><ellipse cx="34" cy="44" rx="17" ry="24" fill="#6B3E22"/>
      <path d="M34 22 C26 34 42 52 34 66" fill="none" stroke="#3A1F0E" stroke-width="3.5" stroke-linecap="round"/></g>
    <g transform="rotate(25 66 50)"><ellipse cx="66" cy="50" rx="17" ry="24" fill="#7E4A2A"/>
      <path d="M66 28 C58 40 74 58 66 72" fill="none" stroke="#3A1F0E" stroke-width="3.5" stroke-linecap="round"/></g>
    <g transform="rotate(-5 48 82)"><ellipse cx="48" cy="82" rx="17" ry="22" fill="#5A3318"/>
      <path d="M48 62 C40 74 56 90 48 102" fill="none" stroke="#2E170A" stroke-width="3.5" stroke-linecap="round"/></g>`,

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

  shampoo: `<rect x="36" y="6" width="28" height="18" rx="4" fill="#FFFFFF"/>
    <path d="M30 24 L70 24 C76 24 80 28 80 34 L78 98 C78 102 74 104 70 104 L30 104 C26 104 22 102 22 98 L20 34 C20 28 24 24 30 24 Z" fill="#1E3F8F"/>
    <rect x="28" y="40" width="44" height="12" rx="3" fill="#FFFFFF" stroke="none"/>
    <path d="M26 72 C40 62 60 82 74 70 L74 92 L26 92 Z" fill="#2E9E5B" stroke="none"/>
    <path d="M30 58 C30 64 34 66 38 66" fill="none" stroke="#7FB2EA" stroke-width="3" stroke-linecap="round"/>`,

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

  'laundry detergent': `<path d="M14 12 L86 12 L82 24 C88 50 88 80 84 94 L88 104 L12 104 L16 94 C12 80 12 50 18 24 Z" fill="#5B2FA8"/>
    <path d="M18 24 L82 24 M16 94 L84 94" stroke="#3E1F78" stroke-width="2.5"/>
    <path d="M24 34 C40 28 60 40 76 32" fill="none" stroke="#E0322A" stroke-width="6" stroke-linecap="round"/>
    <path d="M24 42 C40 36 60 48 76 40" fill="none" stroke="#2E9E5B" stroke-width="4" stroke-linecap="round"/>
    <path d="M20 60 C34 54 66 66 82 58 L82 90 L18 90 Z" fill="#9FD3F0" stroke="none"/>
    <circle cx="62" cy="72" r="11" fill="#FBEBD3" stroke-width="2"/>
    <path d="M51 70 C52 60 72 60 73 70" fill="#FFFFFF" stroke-width="2"/>
    <circle cx="59" cy="73" r="1.4" fill="#2A2622" stroke="none"/><circle cx="65" cy="73" r="1.4" fill="#2A2622" stroke="none"/>
    <rect x="26" y="66" width="20" height="10" rx="3" fill="#FFFFFF" stroke="none"/>`,

  apples: `<path d="M50 34 L52 16" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M53 24 C60 14 72 14 74 16 C70 26 60 28 53 24 Z" fill="#4CA85A"/>
    <path d="M50 34 C40 24 16 28 16 58 C16 86 36 104 50 98 C64 104 84 86 84 58 C84 28 60 24 50 34 Z" fill="#D94B3D"/>
    <ellipse cx="32" cy="54" rx="5" ry="10" fill="#FFFFFF" opacity=".7" stroke="none" transform="rotate(15 32 54)"/>`,

  bananas: `<path d="M25 29 L23 12 C23 8 33 8 34 12 L39 27 Z" fill="#7A6A2E"/>
    <path d="M21 29 C7 67 32 104 77 101 C85 101 91 98 95 93 C95 87 91 83 85 85 C79 86 73 85 67 83 C50 77 40 56 41 28 C39 22 23 22 21 29 Z" fill="#F7D35C"/>
    <path d="M27 38 C25 67 45 91 78 95" fill="none" stroke="#E3B93A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M93 87 C97 89 97 93 95 93" fill="#5A4A22" stroke-width="2"/>
    <path d="M36 42 C38 60 48 74 64 81" fill="none" stroke="#FFF3B0" stroke-width="3.5" stroke-linecap="round"/>`,

  tomatoes: `<path d="M50 34 C76 34 86 52 86 68 C86 88 70 102 50 102 C30 102 14 88 14 68 C14 52 24 34 50 34 Z" fill="#E04848"/>
    <path d="M50 42 L40 30 L50 34 L58 26 L56 36 L68 36 L54 42 L50 50 L46 42 L32 40 Z" fill="#4CA85A" stroke-width="2.5"/>
    <ellipse cx="32" cy="64" rx="5" ry="9" fill="#FFFFFF" opacity=".6" stroke="none"/>`,

  water: `<rect x="40" y="4" width="20" height="10" rx="2" fill="#2F6BC4"/>
    <path d="M42 14 L58 14 L60 24 C68 28 72 32 72 40 L72 98 C72 102 70 104 66 104 L34 104 C30 104 28 102 28 98 L28 40 C28 32 32 28 40 24 Z" fill="#D7EEFA"/>
    <rect x="29.5" y="56" width="41" height="22" fill="#2F6BC4" stroke="none"/>
    <path d="M30 88 H70 M30 46 H70" stroke="#A9D3EE" stroke-width="2.5"/>`,

  'protein yogurt': `<path d="M18 30 L82 30 L72 102 L28 102 Z" fill="#1E1E1E"/>
    <ellipse cx="50" cy="30" rx="34" ry="9" fill="#E8C66A"/>
    <text x="50" y="74" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="19" fill="#E8C66A" stroke="none">PRO</text>
    <path d="M30 84 H70" stroke="#E8C66A" stroke-width="2.5" stroke-linecap="round"/>`,

  beer: `<rect x="42" y="4" width="16" height="8" rx="2" fill="#E3B93A"/>
    <path d="M43 12 L57 12 L57 32 C57 38 70 42 70 54 L70 100 C70 103 68 105 65 105 L35 105 C32 105 30 103 30 100 L30 54 C30 42 43 38 43 32 Z" fill="#5A2A14"/>
    <path d="M31.5 58 L68.5 58 L68.5 88 L31.5 88 Z" fill="#B3262E" stroke="none"/>
    <path d="M50 62 L53 70 L61 70 L55 75 L57 83 L50 78 L43 83 L45 75 L39 70 L47 70 Z" fill="#FFFFFF" stroke="none"/>
    <path d="M44 18 L44 30" stroke="#E3B93A" stroke-width="3" stroke-linecap="round"/>`,

  'fuze tea': `<rect x="40" y="2" width="20" height="10" rx="2" fill="#2E9E5B"/>
    <path d="M41 12 L59 12 L60 22 C68 26 72 30 72 38 L72 100 C72 103 70 105 66 105 L34 105 C30 105 28 103 28 100 L28 38 C28 30 32 26 40 22 Z" fill="#F08A1C"/>
    <path d="M29.5 52 L70.5 52 L70.5 80 L29.5 80 Z" fill="#2E9E5B" stroke="none"/>
    <circle cx="44" cy="66" r="8" fill="#F4A07A" stroke="#2A2622" stroke-width="2"/>
    <path d="M52 62 C58 56 64 58 66 60 C62 66 56 66 52 62 Z" fill="#8ED07A" stroke-width="2"/>
    <path d="M34 34 C34 30 36 28 40 28" fill="none" stroke="#FFC27A" stroke-width="3" stroke-linecap="round"/>`,

  cucumber: `<path d="M22 92 C12 82 18 66 34 50 L58 26 C70 14 86 16 90 22 C96 30 90 44 78 56 L54 80 C40 94 30 100 22 92 Z" fill="#4CA85A"/>
    <path d="M30 80 C40 70 60 46 80 28" fill="none" stroke="#8ED07A" stroke-width="3" stroke-linecap="round"/>
    <circle cx="44" cy="68" r="2" fill="#2E7D4F" stroke="none"/><circle cx="62" cy="50" r="2" fill="#2E7D4F" stroke="none"/>
    <circle cx="56" cy="64" r="2" fill="#2E7D4F" stroke="none"/><circle cx="74" cy="40" r="2" fill="#2E7D4F" stroke="none"/>`,

  grapes: `<path d="M50 22 L54 8" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M54 14 C62 6 74 8 78 12 C70 20 60 20 54 14 Z" fill="#4CA85A"/>
    <g fill="#B5D96A">
      <circle cx="34" cy="34" r="11"/><circle cx="54" cy="32" r="11"/><circle cx="72" cy="38" r="11"/>
      <circle cx="42" cy="52" r="11"/><circle cx="62" cy="54" r="11"/>
      <circle cx="30" cy="56" r="10"/><circle cx="50" cy="72" r="11"/><circle cx="68" cy="72" r="10"/>
      <circle cx="40" cy="88" r="10"/><circle cx="58" cy="92" r="10"/>
    </g>
    <g fill="#E4F3B8" stroke="none" opacity=".8"><circle cx="31" cy="31" r="3"/><circle cx="51" cy="29" r="3"/><circle cx="39" cy="49" r="3"/><circle cx="47" cy="69" r="3"/></g>`,

  'white cheese': `<path d="M16 46 L84 46 L80 100 L20 100 Z" fill="#2F6BC4"/>
    <rect x="12" y="36" width="76" height="12" rx="4" fill="#FFFFFF"/>
    <path d="M19 60 C34 54 66 66 81 58 L80 72 C64 80 36 68 20 74 Z" fill="#FFFFFF" stroke="none"/>
    <path d="M22 88 C36 82 64 92 78 86" fill="none" stroke="#7FB2EA" stroke-width="3" stroke-linecap="round"/>
    <text x="50" y="70" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="11" fill="#2F6BC4" stroke="none">5%</text>`,

  cottage: `<path d="M16 46 L84 46 L80 100 L20 100 Z" fill="#FFFFFF"/>
    <rect x="12" y="36" width="76" height="12" rx="4" fill="#FFFFFF"/>
    <path d="M18 76 C34 70 66 82 82 74 L81 88 C66 96 34 84 19 90 Z" fill="#2E7D4F" stroke="none"/>
    <path d="M19 60 L81 60" stroke="#2F6BC4" stroke-width="4"/>
    <ellipse cx="50" cy="68" rx="12" ry="6" fill="#2F6BC4" stroke="none"/>
    <path d="M44 68 H56" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>`,

  actimel: `<rect x="34" y="20" width="32" height="10" rx="3" fill="#C8432B"/>
    <path d="M36 30 L64 30 C68 38 72 44 72 56 L72 96 C72 101 68 104 63 104 L37 104 C32 104 28 101 28 96 L28 56 C28 44 32 38 36 30 Z" fill="#FFFFFF"/>
    <path d="M29.5 62 L70.5 62 L70.5 84 L29.5 84 Z" fill="#F7C6D4" stroke="none"/>
    <circle cx="50" cy="73" r="6" fill="#C8432B" stroke="none"/>`,

  ketchup: `<path d="M44 4 L56 4 L58 14 L42 14 Z" fill="#FFFFFF"/>
    <rect x="34" y="14" width="32" height="12" rx="3" fill="#FFFFFF"/>
    <path d="M36 26 L64 26 C74 32 78 42 78 56 L76 98 C76 102 72 104 68 104 L32 104 C28 104 24 102 24 98 L22 56 C22 42 26 32 36 26 Z" fill="#D93A2B"/>
    <rect x="28" y="56" width="44" height="26" rx="4" fill="#FFFFFF" stroke="none"/>
    <path d="M42 64 C46 60 54 60 58 64 C58 72 54 76 50 76 C46 76 42 72 42 64 Z" fill="#D93A2B" stroke="none"/>
    <path d="M50 62 L50 58" stroke="#4CA85A" stroke-width="3" stroke-linecap="round"/>`,

  'lemon juice': `<rect x="42" y="4" width="16" height="10" rx="2" fill="#F7D35C"/>
    <path d="M43 14 L57 14 L57 28 C66 32 72 38 72 48 L72 98 C72 102 70 104 66 104 L34 104 C30 104 28 102 28 98 L28 48 C28 38 34 32 43 28 Z" fill="#FFF7C2"/>
    <path d="M36 72 C36 62 44 56 52 56 C62 56 66 62 66 70 C66 80 58 86 50 86 C42 86 36 80 36 72 Z" fill="#F7D35C"/>
    <path d="M62 58 C66 54 70 54 72 56" fill="none" stroke="#4CA85A" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 70 L58 70 M51 63 L51 78" stroke="#E3B93A" stroke-width="2" stroke-linecap="round"/>`,

  tuna: `<path d="M12 50 L12 84 A38 12 0 0 0 88 84 L88 50" fill="#C9D3DA"/>
    <path d="M13.5 56 L86.5 56 L86.5 80 C72 88 28 88 13.5 80 Z" fill="#1E4F9E" stroke="none"/>
    <path d="M13.5 70 C34 64 66 76 86.5 68 L86.5 76 C66 84 34 72 13.5 78 Z" fill="#E0322A" stroke="none"/>
    <path d="M34 60 L36.4 65 L42 65.6 L37.8 69.2 L39 74.6 L34 71.8 L29 74.6 L30.2 69.2 L26 65.6 L31.6 65 Z" fill="#F7D35C" stroke="none"/>
    <path d="M50 64 C56 58 66 58 72 64 C66 70 56 70 50 64 Z M72 64 L78 59 L78 69 Z" fill="#FFFFFF" stroke="none"/>
    <ellipse cx="50" cy="50" rx="38" ry="12" fill="#E4EAF3"/>
    <ellipse cx="50" cy="50" rx="28" ry="7.5" fill="none" stroke-width="2"/>
    <path d="M62 46 C66 44 70 46 70 48" fill="none" stroke-width="2.5" stroke-linecap="round"/>`,

  olives: `<rect x="26" y="14" width="48" height="14" rx="3" fill="#2E7D4F"/>
    <path d="M24 28 L76 28 C82 34 84 40 84 48 L84 98 C84 102 80 104 76 104 L24 104 C20 104 16 102 16 98 L16 48 C16 40 18 34 24 28 Z" fill="#E6EFD8"/>
    <g fill="#4C6B2A"><ellipse cx="34" cy="56" rx="9" ry="7"/><ellipse cx="58" cy="52" rx="9" ry="7"/><ellipse cx="46" cy="72" rx="9" ry="7"/><ellipse cx="68" cy="76" rx="9" ry="7"/><ellipse cx="32" cy="88" rx="9" ry="7"/><ellipse cx="56" cy="92" rx="9" ry="7"/></g>
    <g fill="#C8432B" stroke="none"><circle cx="34" cy="56" r="2.5"/><circle cx="58" cy="52" r="2.5"/><circle cx="46" cy="72" r="2.5"/><circle cx="68" cy="76" r="2.5"/><circle cx="32" cy="88" r="2.5"/><circle cx="56" cy="92" r="2.5"/></g>`,

  corn: `<path d="M18 30 L18 92 A32 10 0 0 0 82 92 L82 30" fill="#C9D3DA"/>
    <path d="M19.5 40 L80.5 40 L80.5 84 C66 92 34 92 19.5 84 Z" fill="#2E7D4F" stroke="none"/>
    <ellipse cx="50" cy="30" rx="32" ry="10" fill="#E4EAF3"/>
    <path d="M50 46 C60 50 62 70 50 82 C38 70 40 50 50 46 Z" fill="#F7D35C" stroke-width="2"/>
    <path d="M46 56 H54 M45 64 H55 M46 72 H54" stroke="#D9A21A" stroke-width="2"/>`,

  'chocolate waffle': `<rect x="4" y="34" width="92" height="44" rx="5" fill="#E0322A"/>
    <path d="M78 34 L96 34 L96 78 L78 78 Z" fill="#D7DDE2" stroke="none"/>
    <path d="M78 34 L78 78" stroke-width="2"/>
    <g transform="rotate(-14 42 60)">
      <rect x="16" y="46" width="52" height="24" fill="#E8B866"/>
      <path d="M16 52 H68 M16 58 H68 M16 64 H68" stroke="#5A3318" stroke-width="3"/>
      <path d="M16 49 H68 M16 55 H68 M16 61 H68 M16 67 H68" stroke="#F4D39A" stroke-width="1.2"/>
      <rect x="16" y="46" width="52" height="24" fill="none"/>
    </g>
    <rect x="70" y="58" width="16" height="12" rx="2" fill="#5A3318" transform="rotate(8 78 64)"/>`,

  cookies: `<circle cx="50" cy="60" r="38" fill="#D9A15C"/>
    <g fill="#5A3318" stroke="none"><circle cx="34" cy="46" r="5"/><circle cx="58" cy="40" r="4.5"/><circle cx="66" cy="62" r="5"/><circle cx="44" cy="70" r="5"/><circle cx="30" cy="66" r="3.5"/><circle cx="56" cy="82" r="4"/><circle cx="72" cy="80" r="3"/></g>`,

  bamba: `<path d="M16 10 L84 10 L80 22 C86 48 86 78 82 94 L86 106 L14 106 L18 94 C14 78 14 48 20 22 Z" fill="#F08A1C"/>
    <path d="M20 22 L80 22 M18 94 L82 94" stroke="#C86A10" stroke-width="2.5"/>
    <path d="M30 34 H70" stroke="#E0322A" stroke-width="7" stroke-linecap="round"/>
    <circle cx="52" cy="66" r="21" fill="#F7C46A" stroke="#1E3F8F" stroke-width="5"/>
    <path d="M73 66 A21 21 0 0 1 52 87" fill="none" stroke="#E0322A" stroke-width="5"/>
    <g fill="#E8A13A" stroke="#2A2622" stroke-width="1.8">
      <rect x="38" y="56" width="16" height="9" rx="4.5" transform="rotate(-20 46 60)"/>
      <rect x="51" y="60" width="16" height="9" rx="4.5" transform="rotate(15 59 64)"/>
      <rect x="41" y="70" width="16" height="9" rx="4.5" transform="rotate(5 49 74)"/>
    </g>`,

  dubonim: `<path d="M16 10 L84 10 L80 22 C86 48 86 78 82 94 L86 106 L14 106 L18 94 C14 78 14 48 20 22 Z" fill="#B3262E"/>
    <path d="M20 22 L80 22 M18 94 L82 94" stroke="#8A1A22" stroke-width="2.5"/>
    <circle cx="50" cy="60" r="28" fill="#BFE0F5" stroke="none"/>
    <path d="M30 32 H70" stroke="#F7D35C" stroke-width="7" stroke-linecap="round"/>
    <circle cx="36" cy="56" r="6" fill="#9A5A2A" stroke-width="2"/><circle cx="64" cy="56" r="6" fill="#9A5A2A" stroke-width="2"/>
    <circle cx="50" cy="70" r="17" fill="#9A5A2A" stroke-width="2.5"/>
    <path d="M32 62 C32 46 68 46 68 62 Z" fill="#E0322A" stroke-width="2.5"/>
    <ellipse cx="50" cy="77" rx="8" ry="6" fill="#E8C690" stroke="none"/>
    <circle cx="44" cy="69" r="2.4" fill="#2A2622" stroke="none"/><circle cx="56" cy="69" r="2.4" fill="#2A2622" stroke="none"/>
    <circle cx="50" cy="75" r="2.2" fill="#2A2622" stroke="none"/>`,

  'red wine': `<rect x="43" y="4" width="14" height="18" rx="2" fill="#7A1E2C"/>
    <path d="M43 22 L57 22 L57 36 C66 40 70 46 70 56 L70 100 C70 103 68 105 65 105 L35 105 C32 105 30 103 30 100 L30 56 C30 46 34 40 43 36 Z" fill="#5A1420"/>
    <rect x="31.5" y="64" width="37" height="26" fill="#F4E6C4" stroke="none"/>
    <path d="M42 72 L58 72 M44 80 L56 80" stroke="#7A1E2C" stroke-width="2.5" stroke-linecap="round"/>`,

  'white wine': `<rect x="43" y="4" width="14" height="18" rx="2" fill="#E3B93A"/>
    <path d="M43 22 L57 22 L57 36 C66 40 70 46 70 56 L70 100 C70 103 68 105 65 105 L35 105 C32 105 30 103 30 100 L30 56 C30 46 34 40 43 36 Z" fill="#E9E38A"/>
    <rect x="31.5" y="64" width="37" height="26" fill="#FFFFFF" stroke="none"/>
    <path d="M42 72 L58 72 M44 80 L56 80" stroke="#B89A1E" stroke-width="2.5" stroke-linecap="round"/>`,

  'paper towel': `<path d="M24 22 L24 96 A26 8 0 0 0 76 96 L76 22" fill="#FFFFFF"/>
    <ellipse cx="50" cy="22" rx="26" ry="8" fill="#F2F4F6"/>
    <ellipse cx="50" cy="22" rx="8" ry="3" fill="#B5A68E"/>
    <path d="M76 40 L92 44 L92 100 L76 96" fill="#FFFFFF"/>
    <path d="M24 50 C40 54 60 54 76 50 M24 74 C40 78 60 78 76 74" fill="none" stroke="#9FC2DF" stroke-width="2"/>`,

  orange: `<circle cx="50" cy="64" r="36" fill="#F28C28"/>
    <path d="M50 28 L52 18" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 22 C60 12 72 14 76 18 C70 26 60 28 52 22 Z" fill="#4CA85A"/>
    <ellipse cx="34" cy="52" rx="5" ry="9" fill="#FFFFFF" opacity=".55" stroke="none" transform="rotate(25 34 52)"/>
    <g fill="#D9731A" stroke="none"><circle cx="60" cy="70" r="1.6"/><circle cx="66" cy="58" r="1.6"/><circle cx="52" cy="82" r="1.6"/><circle cx="40" cy="74" r="1.6"/></g>`,

  'wet wipes': `<rect x="8" y="34" width="84" height="62" rx="12" fill="#2F6BC4"/>
    <path d="M10 76 C30 66 60 86 90 72 L90 84 C90 90 86 96 80 96 L20 96 C14 96 10 90 10 84 Z" fill="#4CA85A" stroke="none"/>
    <rect x="30" y="28" width="40" height="18" rx="7" fill="#FFFFFF"/>
    <path d="M38 36 C44 32 56 40 62 36" fill="none" stroke="#9AA3A8" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="50" cy="62" r="10" fill="#FBEBD3" stroke-width="2"/>
    <circle cx="47" cy="61" r="1.4" fill="#2A2622" stroke="none"/><circle cx="53" cy="61" r="1.4" fill="#2A2622" stroke="none"/>
    <path d="M47 65 C49 67 51 67 53 65" fill="none" stroke-width="1.6" stroke-linecap="round"/>`,

  'cold cups': `<path d="M20 20 L80 20 L72 100 L28 100 Z" fill="#E8F4FB" opacity=".9"/>
    <path d="M22 34 L78 34 M24 48 L76 48" stroke="#9FC2DF" stroke-width="2.5"/>
    <path d="M30 64 L70 64 L67 96 L33 96 Z" fill="#9FD3F0" stroke="none" opacity=".7"/>
    <rect x="34" y="60" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#9FC2DF" stroke-width="2" transform="rotate(12 40 65)"/>
    <ellipse cx="50" cy="20" rx="30" ry="6" fill="#FFFFFF"/>`,

  'hot cups': `<path d="M20 28 L80 28 L72 102 L28 102 Z" fill="#FFFFFF"/>
    <path d="M22.5 50 L77.5 50 L74.8 76 L25.2 76 Z" fill="#B5763A" stroke="none"/>
    <rect x="16" y="18" width="68" height="12" rx="4" fill="#3C4248"/>
    <path d="M38 12 C34 6 42 4 38 -2 M58 12 C54 6 62 4 58 -2" fill="none" stroke="#9AA3A8" stroke-width="3" stroke-linecap="round"/>`,

  deodorant: `<rect x="36" y="4" width="28" height="20" rx="4" fill="#4A5056"/>
    <rect x="34" y="22" width="32" height="6" rx="2" fill="#2A2622"/>
    <rect x="32" y="28" width="36" height="76" rx="6" fill="#9AA3A8"/>
    <path d="M38 34 V98" stroke="#DCE3E8" stroke-width="5" stroke-linecap="round"/>
    <rect x="44" y="50" width="18" height="34" rx="2" fill="#4A5056" stroke="none"/>
    <path d="M48 58 H58 M48 66 H58" stroke="#DCE3E8" stroke-width="2" stroke-linecap="round"/>`,

  mouthwash: `<rect x="36" y="6" width="28" height="16" rx="3" fill="#FFFFFF"/>
    <path d="M36 14 H64" stroke-width="2"/>
    <path d="M40 22 L60 22 L60 30 C72 34 78 42 78 54 L78 98 C78 102 74 104 70 104 L30 104 C26 104 22 102 22 98 L22 54 C22 42 28 34 40 30 Z" fill="#3FC1B0"/>
    <path d="M23.5 58 L76.5 58 L76.5 84 L23.5 84 Z" fill="#FFFFFF" stroke="none"/>
    <path d="M40 66 C40 62 46 62 50 66 C54 62 60 62 60 66 C60 74 56 78 52 78 L48 78 C44 78 40 74 40 66 Z" fill="#E4F7F4" stroke="#1E7A80" stroke-width="2.2"/>
    <path d="M30 44 C30 38 34 36 38 36" fill="none" stroke="#B5ECE4" stroke-width="3" stroke-linecap="round"/>`,

  softener: `<rect x="40" y="2" width="20" height="12" rx="3" fill="#1E4F9E"/>
    <path d="M42 14 L58 14 L58 22 C66 26 70 32 70 40 L70 100 C70 103 68 105 64 105 L36 105 C32 105 30 103 30 100 L30 40 C30 32 34 26 42 22 Z" fill="#3FA9D9"/>
    <path d="M31.5 46 L68.5 46 L68.5 92 L31.5 92 Z" fill="#7FCBEE" stroke="none"/>
    <g fill="#1E6FC4" stroke="#FFFFFF" stroke-width="1.5">
      <ellipse cx="50" cy="58" rx="5" ry="9"/><ellipse cx="50" cy="58" rx="5" ry="9" transform="rotate(72 50 66)"/>
      <ellipse cx="50" cy="58" rx="5" ry="9" transform="rotate(144 50 66)"/><ellipse cx="50" cy="58" rx="5" ry="9" transform="rotate(216 50 66)"/>
      <ellipse cx="50" cy="58" rx="5" ry="9" transform="rotate(288 50 66)"/>
    </g>
    <circle cx="50" cy="66" r="3.5" fill="#F7D35C" stroke="none"/>
    <path d="M36 82 H64" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    <path d="M35 34 C35 30 37 28 41 28" fill="none" stroke="#BDE6F7" stroke-width="3" stroke-linecap="round"/>`,

  'toilet cleaner': `<path d="M44 2 L56 2 L58 14 L42 14 Z" fill="#F7D35C"/>
    <rect x="38" y="14" width="24" height="10" rx="2" fill="#F7D35C"/>
    <path d="M40 24 L60 24 L62 32 C70 36 74 42 74 50 L74 100 C74 103 72 105 68 105 L32 105 C28 105 26 103 26 100 L26 50 C26 42 30 36 38 32 Z" fill="#2E9E5B"/>
    <path d="M27.5 46 L72.5 46 L72.5 60 L27.5 60 Z" fill="#F7D35C" stroke="none"/>
    <path d="M38 70 L62 70 L58 80 C56 84 44 84 42 80 Z" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
    <path d="M36 70 H64 M46 84 V90 H54 V84" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="34" cy="82" r="3" fill="#F7D35C" stroke="none"/><circle cx="66" cy="76" r="2.5" fill="#E0322A" stroke="none"/>`,

  kariot: `<path d="M18 22 L28 12 L90 12 L80 22 Z" fill="#3A4FB0"/>
    <path d="M80 22 L90 12 L90 94 L80 104 Z" fill="#1A2566"/>
    <rect x="18" y="22" width="62" height="82" fill="#26348A"/>
    <path d="M18 70 C34 56 56 64 80 44 L80 56 C58 74 36 66 18 80 Z" fill="#6F86E0" stroke="none" opacity=".8"/>
    <rect x="60" y="26" width="16" height="8" rx="2" fill="#E0322A" stroke="none"/>
    <path d="M24 52 C24 44 36 42 48 44 C60 42 74 44 74 52 C74 60 62 62 48 60 C36 62 24 60 24 52 Z" fill="#FFFFFF" stroke-width="2.5"/>
    <path d="M34 50 C40 47 56 47 64 50 M38 55 C44 53 54 53 60 55" fill="none" stroke="#9FB0EE" stroke-width="2.5" stroke-linecap="round"/>
    <g stroke-width="2"><rect x="24" y="30" width="16" height="12" rx="3" fill="#D9A15C" transform="rotate(-15 32 36)"/>
      <rect x="40" y="78" width="18" height="14" rx="3" fill="#D9A15C" transform="rotate(10 49 85)"/>
      <rect x="58" y="72" width="18" height="16" rx="3" fill="#D9A15C" transform="rotate(-8 67 80)"/></g>
    <ellipse cx="67" cy="79" rx="6" ry="4.5" fill="#8A4B1E" stroke="none"/>
    <ellipse cx="66" cy="78" rx="2" ry="1.4" fill="#C98B4A" stroke="none"/>
    <g fill="#B5763A" stroke="none" opacity=".7"><circle cx="45" cy="84" r="1"/><circle cx="52" cy="86" r="1"/><circle cx="29" cy="36" r="1"/></g>`,

  apropo: `<path d="M16 10 L84 10 L80 22 C86 48 86 78 82 94 L86 106 L14 106 L18 94 C14 78 14 48 20 22 Z" fill="#E07A1C"/>
    <path d="M20 22 L80 22 M18 94 L82 94" stroke="#B5600F" stroke-width="2.5"/>
    <path d="M24 30 L76 26 L76 46 L24 50 Z" fill="#4A2A14" stroke="none"/>
    <path d="M32 40 H68" stroke="#F7D35C" stroke-width="5" stroke-linecap="round"/>
    <circle cx="52" cy="72" r="17" fill="#FFFFFF" stroke="none" opacity=".85"/>
    <g fill="#F2B640" stroke="#2A2622" stroke-width="2" stroke-linejoin="round">
      <path d="M40 64 L52 69 L40 74 Z"/><path d="M52 60 L64 66 L52 70 Z"/><path d="M46 76 L58 80 L46 86 Z"/>
    </g>`,

  milka: `<path d="M4 38 L96 38 L96 82 L4 82 Z" fill="#B7A6E3"/>
    <path d="M4 38 L18 38 L18 82 L4 82 Z M82 38 L96 38 L96 82 L82 82 Z" fill="#8A6FC9"/>
    <path d="M18 38 V82 M82 38 V82" stroke-width="2.5"/>
    <rect x="26" y="44" width="28" height="12" rx="6" fill="#FFFFFF" stroke="none"/>
    <path d="M30 76 C34 66 40 64 44 70 C48 64 56 64 60 72" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(-10 70 66)"><rect x="60" y="56" width="20" height="16" rx="2" fill="#6B3E1E"/>
      <path d="M70 56 V72 M60 64 H80" stroke="#4A2812" stroke-width="2"/></g>`,

  hummus: `<path d="M12 56 L88 56 L82 96 C82 100 78 102 74 102 L26 102 C22 102 18 100 18 96 Z" fill="#FFFFFF"/>
    <path d="M14.5 64 L85.5 64 L83.4 80 L16.6 80 Z" fill="#E8C690" stroke="none"/>
    <ellipse cx="50" cy="52" rx="40" ry="11" fill="#F2DDB0"/>
    <path d="M26 52 C34 44 44 58 52 50 C60 42 68 56 76 50" fill="none" stroke="#D9B477" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="52" r="5" fill="#E8C24A" stroke="none" opacity=".9"/>
    <g fill="#C8432B" stroke="none"><circle cx="38" cy="50" r="1.6"/><circle cx="60" cy="54" r="1.6"/><circle cx="46" cy="56" r="1.4"/></g>
    <g fill="#4CA85A" stroke="none"><circle cx="64" cy="48" r="2"/><circle cx="34" cy="55" r="1.8"/></g>`,
};

const ICON_ALIASES = {
  egg: 'eggs', 'butter block': 'butter', yoghurt: 'yogurt', 'orange juice': 'juice',
  loaf: 'bread', spaghetti: 'pasta', noodles: 'pasta', cereals: 'cereal', oil: 'olive oil',
  'toilet roll': 'toilet paper', 'toilet rolls': 'toilet paper', tp: 'toilet paper',
  'hand soap': 'soap', 'dishwashing liquid': 'dish soap', 'washing up liquid': 'dish soap',
  sponge: 'sponges', 'garbage bags': 'trash bags', 'bin bags': 'trash bags', 'trash bag': 'trash bags',
  detergent: 'laundry detergent', laundry: 'laundry detergent', apple: 'apples', banana: 'bananas',
  tomato: 'tomatoes', 'mineral water': 'water', tea: 'coffee',
  'iced tea': 'fuze tea', fuzetea: 'fuze tea', cucumbers: 'cucumber', grape: 'grapes', beers: 'beer',
  'cottage cheese': 'cottage', catchup: 'ketchup', kechup: 'ketchup', 'lemon': 'lemon juice',
  'protein yoghurt': 'protein yogurt', 'protein yogurts': 'protein yogurt',
  'tuna can': 'tuna', olive: 'olives', 'chocolate waffles': 'chocolate waffle', waffles: 'chocolate waffle', waffle: 'chocolate waffle',
  cookie: 'cookies', 'red wines': 'red wine', 'white wines': 'white wine', 'paper towels': 'paper towel',
  oranges: 'orange', 'wet wipe': 'wet wipes', wipes: 'wet wipes', 'cold cup': 'cold cups', 'hot cup': 'hot cups',
  'dish soup': 'dish soap', deodorants: 'deodorant', deo: 'deodorant',
  'mouth wash': 'mouthwash', 'tooth paste': 'toothpaste',
  humus: 'hummus', houmous: 'hummus', krayot: 'kariot', kariyot: 'kariot', 'apropos': 'apropo', 'milka chocolate': 'milka',
  'fabric softener': 'softener', conditioner: 'softener', 'toilet cleaners': 'toilet cleaner', 'toilet bowl cleaner': 'toilet cleaner',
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
