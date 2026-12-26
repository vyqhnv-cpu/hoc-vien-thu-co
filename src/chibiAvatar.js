// Crisp 2D Chibi Wizard SVG character (Harry Potter / Hogwarts Academy style)
// Supports real-time customization: hair, Hogwarts house robe, magical item, familiar pet

export const CHIBI_OPTIONS = {
  hair: [
    { id: 'messy', label: 'Tóc Xù Kính Tròn', icon: '👓', color: '#201e26', glasses: true },
    { id: 'long', label: 'Tóc Dài Học Giả', icon: '✨', color: '#4a2c1d', glasses: false },
    { id: 'ponytail', label: 'Tóc Cột Phù Thủy', icon: '🎀', color: '#2b2533', glasses: false },
    { id: 'blonde', label: 'Tóc Vàng Quý Tộc', icon: '👑', color: '#d8b45c', glasses: false },
  ],
  outfit: [
    { id: 'gryff', label: 'Nhà Sư Tử Đỏ', icon: '🦁', scarfA: '#991b1b', scarfB: '#f59e0b', badge: '#f59e0b' },
    { id: 'slyth', label: 'Nhà Rắn Lục', icon: '🐍', scarfA: '#166534', scarfB: '#cbd5e1', badge: '#34d399' },
    { id: 'raven', label: 'Nhà Ưng Lam', icon: '🦅', scarfA: '#1e3a8a', scarfB: '#d97706', badge: '#60a5fa' },
    { id: 'huffl', label: 'Nhà Lửng Vàng', icon: '🦡', scarfA: '#ca8a04', scarfB: '#262626', badge: '#fde047' },
  ],
  weapon: [
    { id: 'wand', label: 'Đũa Phép Cổ', icon: '🪄' },
    { id: 'broom', label: 'Chổi Tia Chớp', icon: '🧹' },
    { id: 'book', label: 'Sách Thần Chú', icon: '📖' },
    { id: 'potion', label: 'Lọ Độc Dược', icon: '🧪' },
  ],
  pet: [
    { id: 'owl', label: 'Cú Tuyết Trắng', icon: '🦉' },
    { id: 'cat', label: 'Mèo Đen Phép', icon: '🐈‍⬛' },
    { id: 'toad', label: 'Cóc Xanh Nhỏ', icon: '🐸' },
    { id: 'none', label: 'Đi một mình', icon: '✨' },
  ],
};

export function renderChibiSVG(config = {}, extraClass = '') {
  const hair = CHIBI_OPTIONS.hair.find((h) => h.id === config.hair) || CHIBI_OPTIONS.hair[0];
  const outfit = CHIBI_OPTIONS.outfit.find((o) => o.id === config.outfit) || CHIBI_OPTIONS.outfit[0];
  const weaponId = config.weapon || 'wand';
  const petId = config.pet || 'owl';

  const hairBack = {
    ponytail: `
      <path d="M126 64 C156 54, 168 88, 150 116 C142 102, 134 94, 124 90 Z" fill="${hair.color}" stroke="#1c1412" stroke-width="3.4" stroke-linejoin="round"/>
      <ellipse cx="130" cy="72" rx="6" ry="8" fill="${outfit.scarfA}" stroke="#1c1412" stroke-width="2.6"/>
    `,
    long: `
      <path d="M52 72 C42 108, 46 146, 58 160 L142 160 C154 146, 158 108, 148 72 Z" fill="${hair.color}" stroke="#1c1412" stroke-width="3.4" stroke-linejoin="round"/>
    `,
    messy: ``,
    blonde: `
      <path d="M54 74 C48 100, 50 120, 62 128 L138 128 C150 120, 152 100, 146 74 Z" fill="${hair.color}" stroke="#1c1412" stroke-width="3.2"/>
    `,
  }[hair.id] || '';

  const weaponSvg = {
    wand: `
      <g transform="translate(18, 102) rotate(-24)">
        <line x1="34" y1="54" x2="10" y2="10" stroke="#6b4423" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="34" y1="54" x2="10" y2="10" stroke="#231815" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="10" cy="10" r="8" fill="rgba(253,224,71,0.55)"/>
        <text x="10" y="15" text-anchor="middle" font-size="16" fill="#fde047">✦</text>
      </g>
    `,
    broom: `
      <g transform="translate(12, 92) rotate(-20)">
        <line x1="40" y1="74" x2="18" y2="12" stroke="#7c4a21" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M18 12 L4 2 L14 26 L26 20 Z" fill="#d97706" stroke="#1c1412" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="15" y="15" width="9" height="4" fill="#f59e0b" stroke="#1c1412" stroke-width="1.8"/>
      </g>
    `,
    book: `
      <g transform="translate(18, 118) rotate(-10)">
        <rect x="0" y="0" width="38" height="46" rx="5" fill="${outfit.scarfA}" stroke="#1c1412" stroke-width="3.2"/>
        <rect x="6" y="6" width="26" height="34" rx="2" fill="none" stroke="#f5d076" stroke-width="2"/>
        <text x="19" y="29" text-anchor="middle" font-size="16" fill="#f5d076">✦</text>
      </g>
    `,
    potion: `
      <g transform="translate(22, 122) rotate(-8)">
        <circle cx="18" cy="30" r="14" fill="#34d399" stroke="#1c1412" stroke-width="3"/>
        <rect x="14" y="9" width="8" height="10" fill="#e2e8f0" stroke="#1c1412" stroke-width="2.4"/>
        <rect x="12" y="6" width="12" height="5" rx="2" fill="#92400e" stroke="#1c1412" stroke-width="2"/>
        <circle cx="14" cy="28" r="3" fill="#ffffff" opacity="0.7"/>
      </g>
    `,
  }[weaponId] || '';

  const petSvg = {
    owl: `
      <g transform="translate(148, 146)">
        <ellipse cx="18" cy="42" rx="15" ry="5" fill="rgba(25,18,14,0.28)"/>
        <ellipse cx="18" cy="26" rx="13" ry="15" fill="#f8fafc" stroke="#1c1412" stroke-width="2.8"/>
        <polygon points="10,13 13,5 17,12" fill="#f8fafc" stroke="#1c1412" stroke-width="2.2"/>
        <polygon points="19,12 23,5 26,13" fill="#f8fafc" stroke="#1c1412" stroke-width="2.2"/>
        <circle cx="13" cy="21" r="4" fill="#fde047" stroke="#1c1412" stroke-width="1.8"/>
        <circle cx="13" cy="21" r="1.8" fill="#1c1412"/>
        <circle cx="23" cy="21" r="4" fill="#fde047" stroke="#1c1412" stroke-width="1.8"/>
        <circle cx="23" cy="21" r="1.8" fill="#1c1412"/>
        <polygon points="18,23 15,27 21,27" fill="#f59e0b" stroke="#1c1412" stroke-width="1.6"/>
      </g>
    `,
    cat: `
      <g transform="translate(148, 152)">
        <ellipse cx="16" cy="36" rx="15" ry="5" fill="rgba(25,18,14,0.28)"/>
        <ellipse cx="16" cy="23" rx="12" ry="11" fill="#27272a" stroke="#1c1412" stroke-width="2.8"/>
        <polygon points="7,14 9,4 15,12" fill="#27272a" stroke="#1c1412" stroke-width="2.4"/>
        <polygon points="17,12 23,4 25,14" fill="#27272a" stroke="#1c1412" stroke-width="2.4"/>
        <circle cx="12" cy="22" r="2.5" fill="#fde047"/>
        <circle cx="20" cy="22" r="2.5" fill="#fde047"/>
      </g>
    `,
    toad: `
      <g transform="translate(148, 156)">
        <ellipse cx="16" cy="32" rx="15" ry="5" fill="rgba(25,18,14,0.28)"/>
        <ellipse cx="16" cy="22" rx="13" ry="10" fill="#4ade80" stroke="#1c1412" stroke-width="2.8"/>
        <circle cx="11" cy="14" r="4" fill="#4ade80" stroke="#1c1412" stroke-width="2.2"/>
        <circle cx="21" cy="14" r="4" fill="#4ade80" stroke="#1c1412" stroke-width="2.2"/>
        <circle cx="11" cy="14" r="1.6" fill="#1c1412"/>
        <circle cx="21" cy="14" r="1.6" fill="#1c1412"/>
        <path d="M10 25 Q16 29 22 25" fill="none" stroke="#1c1412" stroke-width="2"/>
      </g>
    `,
    none: '',
  }[petId] || '';

  return `
    <svg class="chibi-svg ${extraClass}" viewBox="0 0 200 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phù thủy Chibi">
      <!-- Ground Shadow -->
      <ellipse cx="100" cy="198" rx="46" ry="10" fill="rgba(25, 16, 12, 0.3)"/>

      <!-- Back Hair -->
      ${hairBack}

      <!-- Boots -->
      <path d="M78 176 L76 192 Q84 197 93 192 L92 176 Z" fill="#1f1b24" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M108 176 L107 192 Q116 197 124 192 L122 176 Z" fill="#1f1b24" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- Black Wizard Robe -->
      <path d="M64 120 L136 120 L144 178 L56 178 Z" fill="#23222b" stroke="#1c1412" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Inner Shirt & House Tie -->
      <polygon points="88,120 112,120 100,152" fill="#f8fafc" stroke="#1c1412" stroke-width="2"/>
      <polygon points="97,125 103,125 105,146 100,152 95,146" fill="${outfit.scarfA}" stroke="#1c1412" stroke-width="1.6"/>
      <!-- House Crest on Chest -->
      <circle cx="116" cy="138" r="6" fill="${outfit.badge}" stroke="#1c1412" stroke-width="2"/>

      <!-- Arms -->
      <path d="M68 126 L50 144 L59 152 L74 138 Z" fill="#23222b" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M132 126 L146 144 L136 152 L126 138 Z" fill="#23222b" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="54" cy="148" r="6" fill="#ffe1c6" stroke="#1c1412" stroke-width="3"/>
      <circle cx="142" cy="148" r="6" fill="#ffe1c6" stroke="#1c1412" stroke-width="3"/>

      <!-- Striped Hogwarts House Scarf -->
      <path d="M74 114 Q100 128 126 114 L130 127 Q100 139 70 127 Z" fill="${outfit.scarfA}" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="82" y="118" width="8" height="12" fill="${outfit.scarfB}"/>
      <rect x="108" y="118" width="8" height="12" fill="${outfit.scarfB}"/>
      <!-- Hanging Scarf Tail -->
      <path d="M114 126 L124 126 L127 156 L114 154 Z" fill="${outfit.scarfA}" stroke="#1c1412" stroke-width="2.6"/>
      <rect x="115" y="138" width="10" height="6" fill="${outfit.scarfB}"/>

      <!-- Magical Weapon / Item -->
      ${weaponSvg}

      <!-- Head -->
      <ellipse cx="100" cy="82" rx="43" ry="38" fill="#ffe5cc" stroke="#1c1412" stroke-width="3.5"/>

      <!-- Blush -->
      <ellipse cx="74" cy="93" rx="7" ry="4" fill="#f79bb0" opacity="0.58"/>
      <ellipse cx="126" cy="93" rx="7" ry="4" fill="#f79bb0" opacity="0.58"/>

      <!-- Eyes -->
      <g>
        <ellipse cx="83" cy="84" rx="7.5" ry="9" fill="#1c1412"/>
        <circle cx="80.5" cy="80.5" r="2.8" fill="#ffffff"/>
        <circle cx="85" cy="88" r="1.4" fill="#ffffff"/>

        <ellipse cx="117" cy="84" rx="7.5" ry="9" fill="#1c1412"/>
        <circle cx="114.5" cy="80.5" r="2.8" fill="#ffffff"/>
        <circle cx="119" cy="88" r="1.4" fill="#ffffff"/>
      </g>

      <!-- Optional Round Wizard Glasses -->
      ${
        hair.glasses
          ? `
        <g fill="none" stroke="#1c1412" stroke-width="2.6">
          <circle cx="83" cy="84" r="12.5"/>
          <circle cx="117" cy="84" r="12.5"/>
          <line x1="95.5" y1="84" x2="104.5" y2="84"/>
        </g>
      `
          : ''
      }

      <!-- Smile -->
      <path d="M93 99 Q100 105 107 98" fill="none" stroke="#1c1412" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Front Hair -->
      <path d="M54 80 C52 46, 78 34, 102 36 C128 38, 148 50, 146 80 C138 68, 130 62, 124 74 C116 60, 108 60, 100 74 C92 58, 82 60, 74 74 C68 64, 60 70, 54 80 Z" fill="${hair.color}" stroke="#1c1412" stroke-width="3.5" stroke-linejoin="round"/>

      <!-- Pointed Wizard Hat -->
      <g transform="translate(0, -4)">
        <ellipse cx="100" cy="44" rx="52" ry="11" fill="#23222b" stroke="#1c1412" stroke-width="3.2"/>
        <path d="M68 42 L94 4 Q104 -2 118 14 L132 42 Z" fill="#23222b" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M72 37 Q100 44 128 37" fill="none" stroke="${outfit.badge}" stroke-width="5"/>
      </g>

      <!-- Familiar Pet -->
      ${petSvg}
    </svg>
  `;
}
