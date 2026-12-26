// Crisp 2D Chibi SVG Monster Sprites (matching thick dark lineart style)

export function renderMonsterSVG(monsterValue) {
  const key = getMonsterKey(monsterValue);

  const sprites = {
    // 🗣️ Quái Miệng Cứng: quái nhỏ có khóa kéo trên miệng
    comm: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="22" ry="5" fill="rgba(45,28,18,0.22)"/>
        <path d="M18 52 C14 26, 26 14, 40 14 C54 14, 66 26, 62 52 C60 64, 20 64, 18 52 Z" fill="#fca5a5" stroke="#231815" stroke-width="3.2"/>
        <polygon points="22,22 14,8 30,16" fill="#ef4444" stroke="#231815" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="58,22 66,8 50,16" fill="#ef4444" stroke="#231815" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="30" cy="34" r="5" fill="#231815"/><circle cx="28.5" cy="32.5" r="1.8" fill="#fff"/>
        <circle cx="50" cy="34" r="5" fill="#231815"/><circle cx="48.5" cy="32.5" r="1.8" fill="#fff"/>
        <rect x="26" y="45" width="28" height="8" rx="4" fill="#fef3c7" stroke="#231815" stroke-width="2.4"/>
        <line x1="32" y1="45" x2="32" y2="53" stroke="#231815" stroke-width="2"/>
        <line x1="40" y1="45" x2="40" y2="53" stroke="#231815" stroke-width="2"/>
        <line x1="48" y1="45" x2="48" y2="53" stroke="#231815" stroke-width="2"/>
      </svg>
    `,
    // 💰 Hồ Ly Cạn Ví: cáo tinh ranh cầm xu vàng
    money: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="22" ry="5" fill="rgba(45,28,18,0.22)"/>
        <polygon points="20,30 14,10 34,20" fill="#fb923c" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="60,30 66,10 46,20" fill="#fb923c" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="40" cy="44" rx="24" ry="20" fill="#fdba74" stroke="#231815" stroke-width="3.2"/>
        <ellipse cx="40" cy="52" rx="14" ry="10" fill="#fff7ed"/>
        <path d="M26 37 Q31 33 36 38" fill="none" stroke="#231815" stroke-width="3" stroke-linecap="round"/>
        <path d="M44 38 Q49 33 54 37" fill="none" stroke="#231815" stroke-width="3" stroke-linecap="round"/>
        <circle cx="40" cy="48" r="2.8" fill="#231815"/>
        <circle cx="62" cy="52" r="9" fill="#fde047" stroke="#231815" stroke-width="2.5"/>
        <rect x="59" y="49" width="6" height="6" fill="none" stroke="#b45309" stroke-width="1.8"/>
      </svg>
    `,
    // 🧭 Ma Sương Lạc Lối: bóng ma xanh mắt xoáy dấu hỏi
    career: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="71" rx="20" ry="4.5" fill="rgba(45,28,18,0.2)"/>
        <path d="M20 56 C18 28, 26 16, 40 16 C54 16, 62 28, 60 56 L53 64 L46 58 L40 65 L34 58 L27 64 Z" fill="#93c5fd" stroke="#231815" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="32" cy="36" r="5" fill="#fff" stroke="#231815" stroke-width="2.2"/>
        <circle cx="33" cy="36" r="2" fill="#231815"/>
        <circle cx="48" cy="36" r="5" fill="#fff" stroke="#231815" stroke-width="2.2"/>
        <circle cx="47" cy="36" r="2" fill="#231815"/>
        <ellipse cx="40" cy="48" rx="4" ry="5" fill="#231815"/>
        <text x="58" y="22" font-size="18" font-weight="900" fill="#1d4ed8" stroke="#fff" stroke-width="0.6">?</text>
      </svg>
    `,
    // 💭 Bão Tố Tâm Ma: đám mây tím nổi sét
    emotion: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="21" ry="4.5" fill="rgba(45,28,18,0.2)"/>
        <path d="M22 52 C12 52, 10 36, 22 34 C22 20, 38 14, 48 22 C60 18, 70 30, 62 42 C68 48, 62 56, 52 54 Z" fill="#c4b5fd" stroke="#231815" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M27 35 L35 39 M53 35 L45 39" stroke="#231815" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="42" r="2.6" fill="#231815"/>
        <circle cx="48" cy="42" r="2.6" fill="#231815"/>
        <path d="M35 49 Q40 45 45 49" fill="none" stroke="#231815" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="40,54 34,66 41,65 37,74 48,61 42,61" fill="#fde047" stroke="#231815" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `,
    // ❤️ Bóng Ma Cô Độc: quái hồng ôm tim
    relation: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="20" ry="4.5" fill="rgba(45,28,18,0.2)"/>
        <path d="M22 58 C18 32, 26 18, 40 18 C54 18, 62 32, 58 58 Q49 64 40 60 Q31 64 22 58 Z" fill="#fbcfe8" stroke="#231815" stroke-width="3.2"/>
        <circle cx="32" cy="36" r="4" fill="#231815"/><circle cx="31" cy="34.5" r="1.5" fill="#fff"/>
        <circle cx="48" cy="36" r="4" fill="#231815"/><circle cx="47" cy="34.5" r="1.5" fill="#fff"/>
        <path d="M40 55 C31 48, 30 41, 36 41 C38 41, 39.5 43, 40 44 C40.5 43, 42 41, 44 41 C50 41, 49 48, 40 55 Z" fill="#ec4899" stroke="#231815" stroke-width="2.2"/>
      </svg>
    `,
    // ⏰ Yêu Quái Trì Hoãn: ốc sên đội đồng hồ ngái ngủ
    time: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="24" ry="5" fill="rgba(45,28,18,0.22)"/>
        <circle cx="46" cy="40" r="19" fill="#6ee7b7" stroke="#231815" stroke-width="3.2"/>
        <circle cx="46" cy="40" r="12" fill="#ecfdf5" stroke="#231815" stroke-width="2.4"/>
        <line x1="46" y1="40" x2="46" y2="32" stroke="#231815" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="46" y1="40" x2="53" y2="43" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M16 58 Q18 42 32 46 L54 58 Q36 66 16 58 Z" fill="#fef08a" stroke="#231815" stroke-width="3"/>
        <line x1="22" y1="52" x2="28" y2="52" stroke="#231815" stroke-width="2.5"/>
        <text x="14" y="34" font-size="12" font-weight="800" fill="#047857">Zzz</text>
      </svg>
    `,
    // 🧠 Mê Cung Do Dự: quái não 2 mũi tên xoay
    thinking: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="22" ry="5" fill="rgba(45,28,18,0.22)"/>
        <rect x="18" y="20" width="44" height="40" rx="16" fill="#a5b4fc" stroke="#231815" stroke-width="3.2"/>
        <path d="M26 20 Q40 10 54 20" fill="none" stroke="#231815" stroke-width="3"/>
        <circle cx="31" cy="38" r="5" fill="#fff" stroke="#231815" stroke-width="2.4"/>
        <circle cx="31" cy="38" r="2" fill="#231815"/>
        <circle cx="49" cy="38" r="5" fill="#fff" stroke="#231815" stroke-width="2.4"/>
        <circle cx="49" cy="38" r="2" fill="#231815"/>
        <path d="M32 50 Q36 47 40 50 Q44 53 48 50" fill="none" stroke="#231815" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `,
    // 💪 Bóng Mờ Tự Ti: quái trùm mũ lấp ló
    confidence: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="22" ry="5" fill="rgba(45,28,18,0.22)"/>
        <path d="M18 60 L26 20 Q40 12 54 20 L62 60 Z" fill="#fdba74" stroke="#231815" stroke-width="3.2" stroke-linejoin="round"/>
        <ellipse cx="40" cy="40" rx="15" ry="12" fill="#2c1e16"/>
        <circle cx="34" cy="40" r="3.4" fill="#fde047"/>
        <circle cx="46" cy="40" r="3.4" fill="#fde047"/>
      </svg>
    `,
    // 👾 Yêu Quái Bí Ẩn (Khác)
    other: `
      <svg viewBox="0 0 80 80" class="monster-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="70" rx="20" ry="4.5" fill="rgba(45,28,18,0.2)"/>
        <circle cx="40" cy="42" r="22" fill="#d8b4fe" stroke="#231815" stroke-width="3.2"/>
        <circle cx="32" cy="38" r="4" fill="#231815"/><circle cx="48" cy="38" r="4" fill="#231815"/>
        <path d="M32 50 Q40 56 48 50" fill="none" stroke="#231815" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="24" cy="18" r="5" fill="#fde047" stroke="#231815" stroke-width="2.4"/>
        <circle cx="56" cy="18" r="5" fill="#fde047" stroke="#231815" stroke-width="2.4"/>
      </svg>
    `,
  };

  return sprites[key] || sprites.other;
}

function getMonsterKey(val = '') {
  if (val.includes('Giao tiếp')) return 'comm';
  if (val.includes('tiền bạc')) return 'money';
  if (val.includes('sự nghiệp')) return 'career';
  if (val.includes('cảm xúc')) return 'emotion';
  if (val.includes('mối quan hệ')) return 'relation';
  if (val.includes('thời gian')) return 'time';
  if (val.includes('phản biện')) return 'thinking';
  if (val.includes('Tự tin')) return 'confidence';
  return 'other';
}

export function renderCaptureBagSVG(count = 0) {
  return `
    <svg viewBox="0 0 88 88" class="capture-bag-svg" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="44" cy="78" rx="30" ry="6" fill="rgba(25,18,14,0.28)"/>
      <!-- Magical Leather Briefcase (Fantastic Beasts style) -->
      <path d="M32 28 L32 20 Q44 15 56 20 L56 28" fill="none" stroke="#3b2314" stroke-width="4" stroke-linecap="round"/>
      <rect x="14" y="28" width="60" height="44" rx="8" fill="#6b3e26" stroke="#1c1412" stroke-width="3.2"/>
      <!-- Leather Straps -->
      <rect x="24" y="28" width="7" height="44" fill="#3b2314"/>
      <rect x="57" y="28" width="7" height="44" fill="#3b2314"/>
      <!-- Gold Clasps -->
      <rect x="23" y="42" width="9" height="8" rx="2" fill="#f5d076" stroke="#1c1412" stroke-width="1.8"/>
      <rect x="56" y="42" width="9" height="8" rx="2" fill="#f5d076" stroke="#1c1412" stroke-width="1.8"/>
      <!-- Counter Seal -->
      <circle cx="44" cy="50" r="14" fill="#fef3c7" stroke="#1c1412" stroke-width="2.5"/>
      <text x="44" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#7c1d26">${count}/3</text>
    </svg>
  `;
}

export function renderChainedChestSVG(opened = false) {
  if (opened) {
    return `
      <svg viewBox="0 0 96 86" class="chest-svg opened" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="48" cy="76" rx="34" ry="7" fill="rgba(45,28,18,0.24)"/>
        <!-- Golden glow -->
        <ellipse cx="48" cy="36" rx="32" ry="18" fill="rgba(253,224,71,0.55)"/>
        <!-- Open lid -->
        <path d="M18 32 L26 12 L70 12 L78 32 Z" fill="#8b5a2b" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
        <!-- Chest body -->
        <rect x="16" y="34" width="64" height="38" rx="6" fill="#b47438" stroke="#231815" stroke-width="3.2"/>
        <rect x="16" y="42" width="64" height="7" fill="#f59e0b" stroke="#231815" stroke-width="2.2"/>
        <!-- Sparkles -->
        <text x="48" y="34" text-anchor="middle" font-size="22">✨</text>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 96 86" class="chest-svg" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="48" cy="76" rx="34" ry="7" fill="rgba(45,28,18,0.24)"/>
      <!-- Chest lid -->
      <path d="M16 36 C16 20, 80 20, 80 36 Z" fill="#8b5a2b" stroke="#231815" stroke-width="3.2"/>
      <!-- Chest body -->
      <rect x="16" y="36" width="64" height="36" rx="6" fill="#a86a32" stroke="#231815" stroke-width="3.2"/>
      <rect x="42" y="34" width="12" height="14" rx="3" fill="#f59e0b" stroke="#231815" stroke-width="2.4"/>
      <!-- Iron chains wrapped across chest -->
      <path d="M18 28 L78 68 M78 28 L18 68" stroke="#475569" stroke-width="7" stroke-linecap="round"/>
      <path d="M18 28 L78 68 M78 28 L18 68" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
      <!-- Padlock -->
      <circle cx="48" cy="48" r="9" fill="#94a3b8" stroke="#231815" stroke-width="2.6"/>
      <circle cx="48" cy="48" r="3" fill="#231815"/>
    </svg>
  `;
}

export function renderLandmarkSVG(key) {
  const svgs = {
    // Quán Trà Đạo (traditional wooden teahouse with lantern)
    tea: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="30" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="18" y="34" width="48" height="30" rx="3" fill="#f6e7cb" stroke="#231815" stroke-width="2.8"/>
        <path d="M10 36 Q42 12 74 36 Z" fill="#c84b31" stroke="#231815" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="35" y="44" width="14" height="20" rx="2" fill="#8b5a2b" stroke="#231815" stroke-width="2.2"/>
        <circle cx="25" cy="45" r="5" fill="#fde047" stroke="#231815" stroke-width="2"/>
        <circle cx="59" cy="45" r="5" fill="#fde047" stroke="#231815" stroke-width="2"/>
        <path d="M56 18 Q60 12 56 8 M62 20 Q66 14 62 10" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `,
    // Quảng Trường Tin Đồn (wooden bulletin board + fluttering banner)
    plaza: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="28" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="22" y="24" width="6" height="40" fill="#7a5132" stroke="#231815" stroke-width="2.4"/>
        <rect x="56" y="24" width="6" height="40" fill="#7a5132" stroke="#231815" stroke-width="2.4"/>
        <rect x="16" y="22" width="52" height="28" rx="4" fill="#e9c893" stroke="#231815" stroke-width="2.8"/>
        <rect x="22" y="28" width="16" height="16" fill="#fffdf8" stroke="#231815" stroke-width="1.8"/>
        <rect x="43" y="28" width="19" height="10" fill="#fde68a" stroke="#231815" stroke-width="1.8"/>
        <path d="M12 22 L42 10 L72 22 Z" fill="#4f46e5" stroke="#231815" stroke-width="2.6" stroke-linejoin="round"/>
      </svg>
    `,
    // Thư Viện Review (2-tier jade pagoda library)
    library: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="30" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="20" y="38" width="44" height="26" fill="#fff8eb" stroke="#231815" stroke-width="2.8"/>
        <path d="M11 40 Q42 24 73 40 Z" fill="#2f7d68" stroke="#231815" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="28" y="20" width="28" height="15" fill="#fff8eb" stroke="#231815" stroke-width="2.6"/>
        <path d="M19 22 Q42 6 65 22 Z" fill="#2f7d68" stroke="#231815" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="36" y="47" width="12" height="17" fill="#c9933b" stroke="#231815" stroke-width="2"/>
      </svg>
    `,
    // Chợ Phiên Sách (striped market stall with stacked books)
    market: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="30" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="18" y="42" width="48" height="22" rx="3" fill="#b47438" stroke="#231815" stroke-width="2.8"/>
        <line x1="22" y1="26" x2="22" y2="42" stroke="#231815" stroke-width="3"/>
        <line x1="62" y1="26" x2="62" y2="42" stroke="#231815" stroke-width="3"/>
        <path d="M12 28 L20 14 L64 14 L72 28 Z" fill="#f97316" stroke="#231815" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M28 14 L26 28 M42 14 L42 28 M56 14 L58 28" stroke="#fff7ed" stroke-width="4"/>
        <!-- Books on counter -->
        <rect x="26" y="34" width="12" height="8" fill="#60a5fa" stroke="#231815" stroke-width="2"/>
        <rect x="42" y="32" width="14" height="10" fill="#fde047" stroke="#231815" stroke-width="2"/>
      </svg>
    `,
    // Tiệm Sách Cổ (cozy bookstore with glowing window)
    shop: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="30" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="18" y="30" width="48" height="34" rx="3" fill="#e8d5b7" stroke="#231815" stroke-width="2.8"/>
        <polygon points="12,32 42,11 72,32" fill="#64748b" stroke="#231815" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="24" y="40" width="15" height="14" rx="2" fill="#fef08a" stroke="#231815" stroke-width="2.2"/>
        <rect x="45" y="42" width="14" height="22" rx="2" fill="#7c2d12" stroke="#231815" stroke-width="2.2"/>
      </svg>
    `,
    // Nơi Bí Ẩn (mystic stone torii / shrine gate)
    mystery: `
      <svg viewBox="0 0 84 74" class="landmark-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="66" rx="28" ry="6" fill="rgba(45,28,18,0.22)"/>
        <rect x="24" y="24" width="8" height="40" fill="#9333ea" stroke="#231815" stroke-width="2.6"/>
        <rect x="52" y="24" width="8" height="40" fill="#9333ea" stroke="#231815" stroke-width="2.6"/>
        <path d="M12 22 Q42 12 72 22 L68 29 Q42 22 16 29 Z" fill="#a855f7" stroke="#231815" stroke-width="2.6"/>
        <rect x="20" y="33" width="44" height="6" fill="#c084fc" stroke="#231815" stroke-width="2.2"/>
        <circle cx="42" cy="50" r="7" fill="#fde047" opacity="0.85"/>
      </svg>
    `,
  };
  return svgs[key] || svgs.mystery;
}

export function renderBookChestSVG(bookType = 'default', opened = false) {
  const bookStyles = {
    judge: { cover: '#2563eb', trim: '#93c5fd', emblem: '🔍' },
    fast: { cover: '#d97706', trim: '#fde047', emblem: '⚡' },
    apply: { cover: '#059669', trim: '#6ee7b7', emblem: '🛠️' },
    match: { cover: '#dc2626', trim: '#fca5a5', emblem: '🎯' },
    default: { cover: '#7c3aed', trim: '#fde047', emblem: '✦' },
  };
  const b = bookStyles[bookType] || bookStyles.default;

  if (!opened) {
    return `
      <svg viewBox="0 0 116 112" class="book-chest-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="58" cy="100" rx="40" ry="8" fill="rgba(45,28,18,0.25)"/>
        <!-- Closed treasure chest -->
        <path d="M22 56 C22 36, 94 36, 94 56 Z" fill="#8b5a2b" stroke="#231815" stroke-width="3.4"/>
        <rect x="22" y="56" width="72" height="40" rx="7" fill="#b47438" stroke="#231815" stroke-width="3.4"/>
        <!-- Gold trim bands -->
        <rect x="33" y="42" width="8" height="54" fill="#f59e0b" stroke="#231815" stroke-width="2.2"/>
        <rect x="75" y="42" width="8" height="54" fill="#f59e0b" stroke="#231815" stroke-width="2.2"/>
        <!-- Mystic golden lock -->
        <rect x="48" y="50" width="20" height="22" rx="5" fill="#fde047" stroke="#231815" stroke-width="2.8"/>
        <circle cx="58" cy="59" r="3.5" fill="#231815"/>
        <rect x="56.5" y="61" width="3" height="6" fill="#231815"/>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 116 112" class="book-chest-svg opened" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="58" cy="100" rx="40" ry="8" fill="rgba(45,28,18,0.25)"/>
      <!-- Radiant golden glow behind book -->
      <circle cx="58" cy="36" r="34" fill="rgba(253, 224, 71, 0.5)"/>
      <circle cx="58" cy="36" r="24" fill="rgba(255, 251, 235, 0.7)"/>
      <!-- Opened chest lid tilted back -->
      <path d="M24 58 L32 42 L84 42 L92 58 Z" fill="#6f4518" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
      <!-- Chest body -->
      <rect x="22" y="58" width="72" height="38" rx="7" fill="#b47438" stroke="#231815" stroke-width="3.4"/>
      <rect x="22" y="66" width="72" height="8" fill="#f59e0b" stroke="#231815" stroke-width="2.2"/>
      <!-- Rising Sacred Book from inside chest -->
      <g class="rising-book-group">
        <!-- Book spine & pages -->
        <rect x="37" y="10" width="42" height="52" rx="5" fill="${b.cover}" stroke="#231815" stroke-width="3.2"/>
        <rect x="42" y="10" width="6" height="52" fill="rgba(0,0,0,0.22)"/>
        <rect x="48" y="16" width="25" height="40" rx="2" fill="none" stroke="${b.trim}" stroke-width="2.2"/>
        <!-- White page edge -->
        <rect x="75" y="14" width="5" height="44" rx="1.5" fill="#fffbeb" stroke="#231815" stroke-width="1.8"/>
        <!-- Book cover emblem -->
        <circle cx="60" cy="36" r="11" fill="#fffbeb" stroke="#231815" stroke-width="2"/>
        <text x="60" y="41" text-anchor="middle" font-size="13">${b.emblem}</text>
      </g>
    </svg>
  `;
}

export function renderErisedMirrorSVG(gemCount = 0) {
  return `
    <svg viewBox="0 0 132 152" class="relic-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mirrorGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="45%" stop-color="#a5b4fc"/>
          <stop offset="100%" stop-color="#312e81"/>
        </linearGradient>
        <linearGradient id="goldFrame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="50%" stop-color="#d9a441"/>
          <stop offset="100%" stop-color="#92601c"/>
        </linearGradient>
      </defs>
      <!-- Floor Shadow -->
      <ellipse cx="66" cy="142" rx="44" ry="7" fill="rgba(25,16,12,0.3)"/>
      <!-- Ornate Pedestal Feet -->
      <path d="M28 138 L38 124 L94 124 L104 138 Z" fill="url(#goldFrame)" stroke="#1c1412" stroke-width="3" stroke-linejoin="round"/>
      <!-- Ornate Top Crown Arch -->
      <path d="M24 126 L24 58 Q24 16 66 10 Q108 16 108 58 L108 126 Z" fill="url(#goldFrame)" stroke="#1c1412" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Crown Crest Jewel -->
      <polygon points="66,4 74,16 66,24 58,16" fill="#dc2626" stroke="#1c1412" stroke-width="2.2"/>
      <!-- Mirror Glass Surface -->
      <path d="M34 118 L34 60 Q34 28 66 24 Q98 28 98 60 L98 118 Z" fill="url(#mirrorGlass)" stroke="#1c1412" stroke-width="2.6"/>
      <!-- Glass Diagonal Shine -->
      <path d="M40 54 L72 28 L82 32 L40 68 Z" fill="#ffffff" opacity="0.35"/>
      <path d="M42 86 L92 46 L94 55 L42 96 Z" fill="#ffffff" opacity="0.18"/>

      <!-- Faceted Philosopher's Stones glowing inside mirror -->
      ${
        gemCount >= 1
          ? `
        <g>
          <circle cx="54" cy="74" r="18" fill="rgba(244,63,94,0.35)"/>
          <polygon points="54,56 66,68 62,88 46,88 42,68" fill="#e11d48" stroke="#1c1412" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="54,56 60,68 54,84 48,68" fill="#fda4af" opacity="0.7"/>
        </g>
      `
          : `
        <polygon points="54,60 64,70 60,86 48,86 44,70" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="4 3"/>
      `
      }
      ${
        gemCount >= 2
          ? `
        <g>
          <circle cx="79" cy="84" r="18" fill="rgba(56,189,248,0.4)"/>
          <polygon points="79,66 91,78 87,98 71,98 67,78" fill="#0284c7" stroke="#1c1412" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="79,66 85,78 79,94 73,78" fill="#bae6fd" opacity="0.75"/>
        </g>
      `
          : `
        <polygon points="79,70 89,80 85,96 73,96 69,80" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="4 3"/>
      `
      }
    </svg>
  `;
}

export function renderCrystalBallSVG(lit = false) {
  return `
    <svg viewBox="0 0 132 142" class="relic-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="orbGlow" cx="42%" cy="35%" r="60%">
          <stop offset="0%" stop-color="${lit ? '#fef9c3' : '#e2e8f0'}"/>
          <stop offset="45%" stop-color="${lit ? '#a78bfa' : '#94a3b8'}"/>
          <stop offset="100%" stop-color="${lit ? '#312e81' : '#334155'}"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="66" cy="132" rx="40" ry="7" fill="rgba(25,16,12,0.3)"/>
      <!-- Outer Astrolabe Golden Ring -->
      <ellipse cx="66" cy="60" rx="54" ry="22" transform="rotate(-18 66 60)" fill="none" stroke="#f5d076" stroke-width="3" opacity="${lit ? '0.95' : '0.45'}"/>
      <!-- Crystal Orb Aura -->
      ${lit ? '<circle cx="66" cy="60" r="46" fill="rgba(167,139,250,0.28)"/>' : ''}
      <!-- Crystal Sphere -->
      <circle cx="66" cy="60" r="36" fill="url(#orbGlow)" stroke="#1c1412" stroke-width="3.2"/>
      <!-- Inner Swirling Stars & Crescent -->
      <path d="M54 52 A10 10 0 1 0 68 66 A8 8 0 1 1 54 52 Z" fill="#fef08a" opacity="${lit ? '0.95' : '0.55'}"/>
      <circle cx="78" cy="48" r="2.6" fill="#ffffff"/>
      <circle cx="84" cy="64" r="2" fill="#fde047"/>
      <circle cx="50" cy="70" r="1.8" fill="#ffffff"/>
      <!-- Glossy Highlight -->
      <ellipse cx="52" cy="43" rx="10" ry="5" transform="rotate(-32 52 43)" fill="#ffffff" opacity="0.65"/>
      <!-- Ornate Brass Pedestal -->
      <path d="M40 94 Q66 104 92 94 L98 112 Q66 122 34 112 Z" fill="#d9a441" stroke="#1c1412" stroke-width="3" stroke-linejoin="round"/>
      <rect x="28" y="114" width="76" height="14" rx="5" fill="#92601c" stroke="#1c1412" stroke-width="3"/>
      <circle cx="66" cy="105" r="4.5" fill="#fef08a" stroke="#1c1412" stroke-width="1.8"/>
    </svg>
  `;
}

export function renderBarrierMonsterSVG(barrierVal = '', defeated = false) {
  let type = 'shadow';
  if (barrierVal.includes('thời gian')) type = 'clock';
  else if (barrierVal.includes('chọn cuốn')) type = 'question';
  else if (barrierVal.includes('áp dụng')) type = 'puzzle';
  else if (barrierVal.includes('chán')) type = 'sleep';
  else if (barrierVal.includes('tiếng Anh')) type = 'rune';
  else if (barrierVal.includes('Không gặp')) type = 'spark';

  const body = {
    shadow: `
      <path d="M22 64 C18 32, 30 16, 48 16 C66 16, 78 32, 74 64 L66 72 L56 66 L48 73 L40 66 L30 72 Z" fill="rgba(51,65,85,0.55)" stroke="#1c1412" stroke-width="2.6" stroke-dasharray="5 3"/>
      <text x="48" y="49" text-anchor="middle" font-size="22" font-weight="900" fill="#e2e8f0">?</text>
    `,
    clock: `
      <circle cx="48" cy="44" r="24" fill="#fca5a5" stroke="#1c1412" stroke-width="3"/>
      <circle cx="48" cy="44" r="16" fill="#fffbeb" stroke="#1c1412" stroke-width="2.2"/>
      <line x1="48" y1="44" x2="48" y2="33" stroke="#1c1412" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="48" y1="44" x2="57" y2="48" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M32 22 L24 14 M64 22 L72 14" stroke="#1c1412" stroke-width="3.2" stroke-linecap="round"/>
    `,
    question: `
      <path d="M24 62 C20 30, 32 16, 48 16 C64 16, 76 30, 72 62 Z" fill="#c4b5fd" stroke="#1c1412" stroke-width="3"/>
      <text x="48" y="50" text-anchor="middle" font-size="30" font-weight="900" fill="#4c1d95">?</text>
      <circle cx="36" cy="30" r="3" fill="#1c1412"/>
      <circle cx="60" cy="30" r="3" fill="#1c1412"/>
    `,
    puzzle: `
      <rect x="24" y="22" width="48" height="44" rx="10" fill="#93c5fd" stroke="#1c1412" stroke-width="3"/>
      <circle cx="48" cy="22" r="8" fill="#93c5fd" stroke="#1c1412" stroke-width="2.6"/>
      <circle cx="72" cy="44" r="8" fill="#93c5fd" stroke="#1c1412" stroke-width="2.6"/>
      <circle cx="38" cy="42" r="3.5" fill="#1c1412"/>
      <circle cx="58" cy="42" r="3.5" fill="#1c1412"/>
      <path d="M40 54 Q48 48 56 54" fill="none" stroke="#1c1412" stroke-width="2.6" stroke-linecap="round"/>
    `,
    sleep: `
      <ellipse cx="48" cy="46" rx="28" ry="22" fill="#cbd5e1" stroke="#1c1412" stroke-width="3"/>
      <path d="M32 42 Q38 48 44 42 M52 42 Q58 48 64 42" fill="none" stroke="#1c1412" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="48" cy="54" r="4" fill="#1c1412"/>
      <text x="68" y="24" font-size="14" font-weight="900" fill="#475569">Zzz</text>
    `,
    rune: `
      <polygon points="48,14 74,34 66,66 30,66 22,34" fill="#fdba74" stroke="#1c1412" stroke-width="3" stroke-linejoin="round"/>
      <text x="48" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#7c2d12">ABC</text>
      <circle cx="38" cy="30" r="3" fill="#1c1412"/>
      <circle cx="58" cy="30" r="3" fill="#1c1412"/>
    `,
    spark: `
      <circle cx="48" cy="44" r="22" fill="#fde047" stroke="#1c1412" stroke-width="3"/>
      <text x="48" y="52" text-anchor="middle" font-size="24">✨</text>
    `,
  }[type];

  return `
    <svg viewBox="0 0 96 84" class="chest-svg ${defeated ? 'defeated' : ''}" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="48" cy="76" rx="26" ry="5" fill="rgba(25,16,12,0.25)"/>
      <g opacity="${defeated ? '0.45' : '1'}">${body}</g>
      ${
        defeated
          ? '<path d="M22 22 L74 66 M74 22 L22 66" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>'
          : ''
      }
    </svg>
  `;
}
