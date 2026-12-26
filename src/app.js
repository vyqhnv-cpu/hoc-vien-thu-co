import {
  STAGES_META,
  Q1_AGE_OPTIONS,
  Q2_JOB_OPTIONS,
  SKILL_MONSTERS,
  Q6_WEAPONS,
  Q7_FREQUENCY,
  Q8_CHAINS,
  Q9_SOURCES,
  Q10_EXPECTATIONS,
  Q11_FREE_TIME,
  Q12_TIME_SLOTS,
  Q13_VALUES,
  Q14_RELIGION,
} from './data.js?v=29';
import { CHIBI_OPTIONS, renderChibiSVG } from './chibiAvatar.js?v=15';
import { renderMonsterSVG, renderCaptureBagSVG, renderChainedChestSVG, renderLandmarkSVG, renderBookChestSVG, renderErisedMirrorSVG, renderCrystalBallSVG, renderBarrierMonsterSVG } from './monsterSprites.js?v=23';
import { soundEngine } from './audio.js?v=22';
import { renderResultCard } from './tarotCard.js?v=27';

const PREMIUM_POWER_THRESHOLD = 2200;

// Dán URL Web App của Google Apps Script vào đây sau khi deploy (xem hướng dẫn)
const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbxzZ5ebTaUjUQUdYx7TCRnUiJMVmywlk8kJMKAtmGn3G06Kv-jTph8LKJ4yZ26dxqxFvw/exec';

// Chỉ hiển thị nút "Xem dữ liệu (Founder)" khi URL có ?founder=1
const IS_FOUNDER_MODE = new URLSearchParams(window.location.search).get('founder') === '1';

const state = {
  stage: 0,
  subStep: 0,
  customizerTab: 'hair',
  fullName: '',
  avatar: {
    hair: 'messy',
    outfit: 'gryff',
    weapon: 'wand',
    pet: 'owl',
  },
  power: 1000,
  heroHp: 100,
  bossHp: 100,
  bossPickMistakes: 0,
  bossQuizResult: null, // null | 'passed' | 'failed'
  finisherHits: 0,
  mimicQuizResult: null, // null | 'passed' | 'failed'
  mimicDecoy: '',
  mimicFlip: false,
  q8HeroX: 18,
  q9HeroPos: { x: 14, y: 74 },
  q10HeroX: 24,
  q10ChestOpened: false,
  q10RiddleError: '',
  answers: {},
  otherInputs: {},
  awarded: {},
  selectedReward: 'pdf',
  submitting: false,
  submitted: false,
  submitError: '',
  errorMsg: '',
  audioStarted: false,
};

const rootEl = document.getElementById('gameRoot');
const stageStepsEl = document.getElementById('stageSteps');
const powerValueEl = document.getElementById('powerValue');
const powerBadgeEl = document.getElementById('powerBadge');
const soundToggleEl = document.getElementById('soundToggle');
const fxLayerEl = document.getElementById('fxLayer');

const dataModalEl = document.getElementById('dataModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const jsonPreviewEl = document.getElementById('jsonPreview');
const copyJsonBtn = document.getElementById('copyJsonBtn');
const downloadCsvBtn = document.getElementById('downloadCsvBtn');

const VN_SURNAMES = new Set([
  'nguyễn', 'trần', 'lê', 'phạm', 'hoàng', 'huỳnh', 'phan', 'vũ', 'võ', 'đặng',
  'bùi', 'đỗ', 'hồ', 'ngô', 'dương', 'lý', 'trương', 'đinh', 'đoàn', 'lâm',
  'mai', 'trịnh', 'đào', 'cao', 'tạ', 'lương', 'thái', 'châu', 'lưu', 'vương',
  'hà', 'tống', 'phùng', 'chu', 'quách', 'tăng', 'lại', 'kiều', 'nghiêm', 'thạch',
  'kim', 'sơn', 'danh', 'la', 'lục', 'nông', 'triệu', 'bạch', 'mạc', 'diệp',
  'hứa', 'khổng', 'khương', 'liên', 'lữ', 'mạch', 'ngụy', 'ông', 'phương', 'sử',
  'thân', 'tiêu', 'từ', 'ung', 'vi', 'văn', 'yên', 'tô', 'doãn', 'biện', 'cầm',
  'giang', 'giáp', 'hàn', 'hình', 'khuất', 'lã', 'lều', 'lò', 'lù', 'mã', 'ninh',
  'quản', 'sầm', 'tăng', 'thiều', 'trình', 'trương', 'viên', 'đồng', 'đậu', 'âu',
  'nguyen', 'tran', 'le', 'pham', 'hoang', 'huynh', 'phan', 'vu', 'vo', 'dang',
  'bui', 'do', 'ho', 'ngo', 'duong', 'ly', 'truong', 'dinh', 'doan', 'lam',
]);

const NICKNAME_BLACKLIST = [
  'test', 'admin', 'user', 'demo', 'abc', 'xyz', 'qwer', 'asdf', 'haha', 'hihi',
  'gấu', 'gau', 'mèo', 'meo', 'cún', 'cun', 'chó', 'cho', 'heo', 'lợn', 'lon',
  'vịt', 'vit', 'gà', 'cáo', 'cao con', 'thỏ', 'sói', 'hổ', 'rồng', 'bò', 'cừu',
  'bé', 'baby', 'boss', 'king', 'queen', 'pro', 'vip', 'cute', 'xinh', 'đẹp',
  'nè', 'nha', 'nhé', 'tui', 'tôi', 'mình', 'tao', 'mày', 'người', 'ẩn danh',
];

function validateRealVietnameseName(raw) {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (!name) return 'Vui lòng ghi đầy đủ Họ và Tên thật để Mũ Phân Loại ghi danh nhé!';
  if (/[0-9!@#$%^&*()_+=[\]{};:'"\\|,.<>/?~`]/.test(name)) {
    return '🦉 Họ và Tên thật không được chứa số hoặc ký tự đặc biệt (VD: Nguyễn Minh Anh).';
  }
  const words = name.split(' ');
  if (words.length < 2 || words.length > 5) {
    return '🦉 Vui lòng nhập đầy đủ Họ và Tên thật (từ 2 đến 5 từ, VD: Nguyễn Minh Anh).';
  }
  const lower = name.toLowerCase();
  for (const bad of NICKNAME_BLACKLIST) {
    if (words.some((w) => w.toLowerCase() === bad) || lower.includes('test')) {
      return '🦉 Mũ Phân Loại phát hiện tên này giống nickname hoặc từ thử nghiệm! Hãy nhập đúng Họ và Tên thật nhé.';
    }
  }
  const firstWord = words[0].toLowerCase();
  if (!VN_SURNAMES.has(firstWord)) {
    return '🦉 Hãy nhập đúng Họ và Tên thật của bạn (bắt đầu bằng Họ tiếng Việt, VD: Nguyễn, Trần, Lê, Phạm...).';
  }
  return '';
}

function validateQ5Situation(raw) {
  const text = (raw || '').trim().replace(/\s+/g, ' ');
  if (!text) {
    return '🦉 Câu 5 là bắt buộc để Phá Khiên Boggart! Hãy kể ngắn gọn 1 tình huống gần đây (ít nhất 5 từ & 20 ký tự) nhé.';
  }
  const lower = text.toLowerCase();

  // Chỉ chặn spam gõ bừa / từ thử nghiệm, cho phép viết tắt tự nhiên (hok, đc, ko, dc, k, vs...)
  if (/(.)\1{4,}/.test(lower) || /\b(test|asdf|qwer|zxcv|hjkl|1234|abcd)\b/.test(lower)) {
    return '🦉 Thần chú Phá Khiên chưa linh nghiệm! Hãy chia sẻ 1 tình huống thật sự thay vì nhập từ thử nghiệm nhé.';
  }

  // Tính cả từ viết tắt ngắn có ít nhất 1 chữ cái (VD: k, ko, dc, đc, hok...)
  const words = text.split(' ').filter((w) => /[a-zA-ZÀ-ỹ]/.test(w));
  if (text.length < 20 || words.length < 5) {
    return `🦉 Hãy kể cụ thể hơn một chút (ít nhất 5 từ & 20 ký tự — hiện có ${words.length}/5 từ, ${text.length}/20 ký tự) để đủ lực Phá Khiên Boggart!`;
  }

  const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
  if (uniqueWords.size < 4) {
    return '🦉 Đừng lặp lại cùng một từ nhé! Hãy kể ngắn gọn 1 tình huống gần đây bạn gặp phải.';
  }
  return '';
}

function validateZaloPhone(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) {
    return {
      error: '🦉 Vui lòng nhập số Zalo của bạn để Cú Tuyết gửi File PDF Review Sách nhé!',
      normalized: '',
    };
  }
  if (/[^\d\s.\-+]/.test(trimmed)) {
    return {
      error: '🦉 Số Zalo không hợp lệ (chỉ nhập chữ số, VD: 0987654321), đừng nhập chữ cái hay ký tự lạ nhé!',
      normalized: '',
    };
  }
  let digits = trimmed.replace(/[\s.\-]/g, '');
  if (digits.startsWith('+84')) digits = '0' + digits.slice(3);
  else if (digits.startsWith('84') && digits.length === 11) digits = '0' + digits.slice(2);

  if (!/^0(3|5|7|8|9)\d{8}$/.test(digits)) {
    return {
      error: '🦉 Số Zalo chưa đúng định dạng số điện thoại Việt Nam (10 số, bắt đầu bằng 03, 05, 07, 08 hoặc 09). Bạn kiểm tra lại nhé!',
      normalized: '',
    };
  }

  const dummyNumbers = new Set(['0912345678', '0987654321', '0345678901', '0901234567']);
  if (/(\d)\1{6,}/.test(digits) || dummyNumbers.has(digits)) {
    return {
      error: '🦉 Số Zalo này giống số mẫu/số ảo quá! Hãy nhập đúng số Zalo thật để nhận File PDF Review Sách nhé.',
      normalized: '',
    };
  }

  return { error: '', normalized: digits };
}

function init() {
  soundToggleEl.addEventListener('click', () => {
    ensureAudio();
    const muted = soundEngine.toggleMute();
    soundToggleEl.textContent = muted ? '🔇' : '🔊';
  });

  closeModalBtn.addEventListener('click', () => dataModalEl.classList.add('hidden'));
  dataModalEl.addEventListener('click', (e) => {
    if (e.target === dataModalEl) dataModalEl.classList.add('hidden');
  });

  copyJsonBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(buildExportPayload(), null, 2));
      copyJsonBtn.textContent = '✓ Đã copy!';
      setTimeout(() => (copyJsonBtn.textContent = '📋 Copy JSON'), 1500);
    } catch {
      alert('Không thể copy tự động, bạn có thể bôi đen khung JSON để sao chép.');
    }
  });

  downloadCsvBtn.addEventListener('click', () => downloadCsv(buildExportPayload()));
  render();
}

const STAGE_BGM_MODES = ['hogwarts', 'library', 'training', 'reflect', 'boss', 'celebration'];

function ensureAudio() {
  if (!state.audioStarted) {
    state.audioStarted = true;
    soundEngine.ensureContext();
    soundEngine.startBgm(STAGE_BGM_MODES[state.stage] || 'hogwarts');
  }
}

function syncStageBgm() {
  if (!state.audioStarted) return;
  const targetMode = STAGE_BGM_MODES[state.stage] || 'hogwarts';
  soundEngine.startBgm(targetMode);
}

function addPower(key, amount, label) {
  if (key && state.awarded[key]) return;
  if (key) state.awarded[key] = true;
  state.power += amount;
  powerValueEl.textContent = state.power;
  powerBadgeEl.classList.remove('bump');
  void powerBadgeEl.offsetWidth;
  powerBadgeEl.classList.add('bump');
  spawnFx(label || `+${amount} Điểm Nhà ⚡`, true);
}

function deductPower(amount, label) {
  state.power = Math.max(200, state.power - amount);
  powerValueEl.textContent = state.power;
  powerBadgeEl.classList.remove('bump');
  void powerBadgeEl.offsetWidth;
  powerBadgeEl.classList.add('bump');
  spawnFx(label || `-${amount} Điểm Nhà!`, false);
}

function spawnFx(text, isGold = false) {
  const el = document.createElement('div');
  el.className = isGold ? 'fx-float gold' : 'fx-float';
  el.textContent = text;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function castSpellVoice(spellName) {
  soundEngine.speakSpell(spellName);
  const el = document.createElement('div');
  el.className = 'fx-float spell';
  el.textContent = `🪄 “${spellName}!”`;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

function renderHud() {
  stageStepsEl.innerHTML = STAGES_META.map((s) => {
    let cls = 'step-pill';
    if (state.stage > s.id) cls += ' done';
    else if (state.stage === s.id) cls += ' active';
    return `<span class="${cls}" title="${s.name}">${s.code}</span>`;
  }).join('');
  powerValueEl.textContent = state.power;
}

function render() {
  renderHud();
  syncStageBgm();
  if (state.stage === 0) renderStage0();
  else if (state.stage === 1) renderStage2(); // Chặng II: Tích lũy (Tàng Kinh Các: Q7-Q10)
  else if (state.stage === 2) renderStage3(); // Chặng III: Rèn luyện (Tháp Thời Gian: Q11-Q12 + Hộ Pháp kiểm tra)
  else if (state.stage === 3) renderStage4(); // Chặng IV: Phát triển (Bia Ngũ Hành: Q13-Q14)
  else if (state.stage === 4) renderStage1(); // Chặng V: Quyết chiến Đại Boss (Q3 -> Q4 -> Boss Phản Công + Q5 + Q6)
  else renderResultStage();
}

function renderStage0() {
  const ageObj = Q1_AGE_OPTIONS.find((a) => a.value === state.answers.q1);
  const jobObj = Q2_JOB_OPTIONS.find((j) => j.value === state.answers.q2);
  const isOtherJob = state.answers.q2 === 'Khác' || (state.answers.q2 || '').startsWith('Khác:');
  const hairObj = CHIBI_OPTIONS.hair.find((h) => h.id === state.avatar.hair);
  const outfitObj = CHIBI_OPTIONS.outfit.find((o) => o.id === state.avatar.outfit);
  const weaponObj = CHIBI_OPTIONS.weapon.find((w) => w.id === state.avatar.weapon);
  const petObj = CHIBI_OPTIONS.pet.find((p) => p.id === state.avatar.pet);
  const tabItems = CHIBI_OPTIONS[state.customizerTab];

  rootEl.innerHTML = `
    <section class="courtyard-stage">
      <div class="story-lead">
        🦉 <strong>Thư Nhập Học:</strong> Chào mừng bạn tới Đại Sảnh Đường Học Viện Thư Cổ! Hãy chọn Nhà, đũa phép, thú cưng và ghi Họ Tên thật để bắt đầu hành trình phù thủy đọc sách.
      </div>
      <div class="hero-layout">
        <div class="equip-column">
          <div class="equip-slot tier-purple" title="Bảo bối phép thuật">
            <span class="slot-rank">Bảo bối</span>
            <span class="slot-icon">${weaponObj.icon}</span>
            <span class="slot-label">${weaponObj.label}</span>
          </div>
          <div class="equip-slot tier-blue" title="Nhà Học Viện">
            <span class="slot-rank">Nhà</span>
            <span class="slot-icon">${outfitObj.icon}</span>
            <span class="slot-label">${outfitObj.label}</span>
          </div>
          <div class="equip-slot ${ageObj ? `tier-${ageObj.tier}` : 'empty'}" title="Câu 1: Độ tuổi">
            <span class="slot-rank">Niên học</span>
            <span class="slot-icon">${ageObj ? '⏳' : '➕'}</span>
            <span class="slot-label">${ageObj ? ageObj.label : 'Tuổi?'}</span>
          </div>
        </div>

        <div class="hero-center">
          <div class="hero-name-tag">${escapeHtml(state.fullName.trim() || 'Chưa ghi Sổ Nhập Học')}</div>
          ${renderChibiSVG(state.avatar)}
          <div class="hero-power-bar">⚡ ${state.power}</div>
        </div>

        <div class="equip-column">
          <div class="equip-slot tier-purple" title="Kiểu tóc">
            <span class="slot-rank">Diện mạo</span>
            <span class="slot-icon">${hairObj.icon}</span>
            <span class="slot-label">${hairObj.label}</span>
          </div>
          <div class="equip-slot tier-green" title="Thú cưng phép thuật">
            <span class="slot-rank">Thú cưng</span>
            <span class="slot-icon">${petObj.icon}</span>
            <span class="slot-label">${petObj.label}</span>
          </div>
          <div class="equip-slot ${jobObj || isOtherJob ? 'tier-gold' : 'empty'}" title="Câu 2: Nghề nghiệp">
            <span class="slot-rank">Huy hiệu</span>
            <span class="slot-icon">${jobObj ? jobObj.icon : isOtherJob ? '✨' : '➕'}</span>
            <span class="slot-label">${jobObj ? jobObj.label : isOtherJob ? 'Khác' : 'Vai trò?'}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>🪄 Hóa trang Phù Thủy & Chọn Nhà</span>
          <span class="badge-tag bonus">+50 Điểm Nhà</span>
        </div>
        <div class="customizer-tabs" style="margin-top:0;margin-bottom:9px">
          <button class="tab-chip ${state.customizerTab === 'hair' ? 'active' : ''}" data-tab="hair" type="button">👓 Kiểu Tóc</button>
          <button class="tab-chip ${state.customizerTab === 'outfit' ? 'active' : ''}" data-tab="outfit" type="button">🦁 Chọn Nhà</button>
          <button class="tab-chip ${state.customizerTab === 'weapon' ? 'active' : ''}" data-tab="weapon" type="button">🪄 Bảo Bối</button>
          <button class="tab-chip ${state.customizerTab === 'pet' ? 'active' : ''}" data-tab="pet" type="button">🦉 Thú Cưng</button>
        </div>
        <div class="choice-grid-4">
          ${tabItems
            .map(
              (item) => `
            <button class="choice-btn center ${state.avatar[state.customizerTab] === item.id ? 'selected' : ''}" data-avatar-val="${item.id}" type="button">
              <span style="font-size:18px">${item.icon}</span>
              <span style="font-size:11px;line-height:1.2">${item.label}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>🦉 Ghi Họ và Tên thật lên Thư Nhập Học (không dùng nickname)</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <p class="helper-text">Tên thật dùng để ghi danh lên Thẻ Phù Thủy The World và gửi đúng cuốn PDF review sách cho bạn.</p>
        <input id="fullNameInput" class="text-input" type="text" placeholder="Ví dụ: Nguyễn Minh Anh" value="${escapeHtml(state.fullName)}" />
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>1. Mũ Phân Loại hỏi tuổi — Phù thủy năm nay bao nhiêu tuổi?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <div class="choice-grid-4">
          ${Q1_AGE_OPTIONS.map(
            (opt) => `
            <button class="choice-btn center ${state.answers.q1 === opt.value ? 'selected' : ''}" data-q1="${opt.value}" type="button">
              <strong>${opt.label}</strong>
              <span style="font-size:10px;color:#6c5646">${opt.badge}</span>
            </button>
          `
          ).join('')}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>2. Huy Hiệu Học Viện — Ngoài thế giới Muggle bạn đang là...?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <div class="choice-grid">
          ${Q2_JOB_OPTIONS.map(
            (opt) => `
            <button class="choice-btn ${state.answers.q2 === opt.value ? 'selected' : ''}" data-q2="${opt.value}" type="button">
              <span>${opt.icon}</span>
              <span>${opt.label}</span>
            </button>
          `
          ).join('')}
          <button class="choice-btn ${isOtherJob ? 'selected' : ''}" data-q2="Khác" type="button">
            <span>🌟</span>
            <span>Khác</span>
          </button>
        </div>
        ${
          isOtherJob
            ? `<input id="q2OtherInput" class="text-input" style="margin-top:8px" placeholder="Nhập công việc hiện tại của bạn..." value="${escapeHtml(state.otherInputs.q2 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <button class="btn btn-primary btn-full" id="stage0NextBtn" type="button">
        🗺️ Nhập Học & Mở Bản Đồ Tìm Cổ Thư →
      </button>
    </section>
  `;

  rootEl.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureAudio();
      soundEngine.playCardFlip();
      state.customizerTab = btn.dataset.tab;
      render();
    });
  });

  rootEl.querySelectorAll('[data-avatar-val]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureAudio();
      soundEngine.playPoints();
      state.avatar[state.customizerTab] = btn.dataset.avatarVal;
      addPower('customize_bonus', 50, '+50 Điểm Nhà ⚡');
      render();
    });
  });

  const nameInput = rootEl.querySelector('#fullNameInput');
  nameInput.addEventListener('input', (e) => {
    state.fullName = e.target.value;
    const tag = rootEl.querySelector('.hero-name-tag');
    if (tag) tag.textContent = state.fullName.trim() || 'Chưa ghi Sổ Nhập Học';
  });

  rootEl.querySelectorAll('[data-q1]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureAudio();
      soundEngine.playCardFlip();
      state.answers.q1 = btn.dataset.q1;
      state.errorMsg = '';
      addPower('q1', 100, '+100 Điểm Nhà ⚡');
      render();
    });
  });

  rootEl.querySelectorAll('[data-q2]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureAudio();
      soundEngine.playCardFlip();
      state.answers.q2 = btn.dataset.q2;
      state.errorMsg = '';
      addPower('q2', 100, '+100 Điểm Nhà ⚡');
      render();
    });
  });

  const q2Other = rootEl.querySelector('#q2OtherInput');
  if (q2Other) {
    q2Other.addEventListener('input', (e) => {
      state.otherInputs.q2 = e.target.value;
    });
  }

  rootEl.querySelector('#stage0NextBtn').addEventListener('click', () => {
    ensureAudio();
    const nameError = validateRealVietnameseName(state.fullName);
    if (nameError) {
      state.errorMsg = nameError;
      soundEngine.playHurt();
      render();
      return;
    }
    if (!state.answers.q1 || !state.answers.q2) {
      state.errorMsg = 'Hãy chọn đủ Độ Tuổi (Câu 1) và Vai Trò (Câu 2) để Mũ Phân Loại hoàn tất thủ tục nhập học nhé!';
      render();
      return;
    }
    if (state.answers.q2 === 'Khác' || (state.answers.q2 || '').startsWith('Khác:')) {
      const otherText = (state.otherInputs.q2 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Khác" ở Câu 2 — vui lòng nhập công việc hiện tại của bạn nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q2 = `Khác: ${otherText}`;
    }
    state.errorMsg = '';
    state.stage = 1;
    state.subStep = 0;
    soundEngine.startBgm(2);
    soundEngine.playStep();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderStage1() {
  if (state.subStep === 0) renderStage1CatchMonsters();
  else if (state.subStep === 1) renderStage1PickBoss();
  else if (state.subStep === 2) renderStage1BossCounterAndQ5();
  else if (state.subStep === 3) renderStage1BossFinalQ6();
  else renderStage1BossFinisher();
}

function renderStage1CatchMonsters() {
  const caught = Array.isArray(state.answers.q3) ? state.answers.q3 : [];
  const hasOther = caught.some((v) => v === 'Khác' || v.startsWith('Khác:'));

  const allStageMonsters = [
    ...SKILL_MONSTERS,
    { value: 'Khác', monsterName: 'Quái Bí Ẩn', emoji: '👾' },
  ];

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🪄 Chặng V: Phòng Chống Hắc Ám — Bắt Boggart!</div>
        <span class="badge-tag">Trong Vali: ${caught.length}/3</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Cao Trào Quyết Chiến:</strong> Pháp lực đã đầy! Bước vào lớp Phòng Chống Nghệ Thuật Hắc Ám — hãy vung đũa phép tóm gọn tối đa 3 con Boggart Tâm Ma bỏ vào Vali Phép Thuật!
      </div>

      <div class="capture-scene" id="captureScene">
        <div class="capture-hero-col">
          <div class="capture-hero-wrap" id="captureHeroWrap">
            ${renderChibiSVG(state.avatar, 'small')}
          </div>
          <div class="bag-zone" id="captureBagZone">
            ${renderCaptureBagSVG(caught.length)}
            <div class="bag-caught-strip">
              ${caught
                .map((val) => {
                  const found = SKILL_MONSTERS.find((m) => m.value === val);
                  return `<span class="bag-mini-chip" title="${escapeHtml(val)}">${found ? found.emoji : '👾'}</span>`;
                })
                .join('')}
            </div>
          </div>
        </div>

        <div class="monster-roam-grid">
          ${allStageMonsters
            .map((m) => {
              const isCaught =
                m.value === 'Khác'
                  ? hasOther
                  : caught.includes(m.value);
              return `
                <div class="monster-token ${isCaught ? 'in-bag' : ''}" data-monster-token="${escapeHtml(m.value)}" title="${escapeHtml(m.monsterName)}">
                  ${renderMonsterSVG(m.value)}
                  <div class="monster-token-name">${m.monsterName}</div>
                  ${isCaught ? '<span class="in-bag-tag">TRONG TÚI!</span>' : ''}
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>3. Những Boggart nào đang cản đường bạn? (chọn tối đa 3)</span>
          <span class="badge-tag">Bắt buộc • ${caught.length}/3</span>
        </div>
        <p class="helper-text">Chọn kỹ năng ở bảng điều khiển bên dưới để phù thủy vung đũa bắn tia phép bắt Boggart bỏ vào Vali!</p>
        <div class="choice-grid">
          ${SKILL_MONSTERS.map((m) => {
            const isCaught = caught.includes(m.value);
            const cleanLabel = m.value.replace(/^[^\p{L}\p{N}]+/u, '').trim();
            return `
              <button class="choice-btn ${isCaught ? 'selected' : ''}" data-monster="${escapeHtml(m.value)}" type="button">
                <span style="font-size:18px">${m.emoji}</span>
                <div>
                  <div style="font-size:12px;font-weight:800">${escapeHtml(m.monsterName)}</div>
                  <div style="font-size:10.5px;color:#6c5646">${escapeHtml(cleanLabel)}</div>
                </div>
              </button>
            `;
          }).join('')}
          <button class="choice-btn ${hasOther ? 'selected' : ''}" data-monster="Khác" type="button">
            <span style="font-size:18px">👾</span>
            <div>
              <div style="font-size:12px;font-weight:800">Yêu Quái Bí Ẩn</div>
              <div style="font-size:10.5px;color:#6c5646">Khác</div>
            </div>
          </button>
        </div>
        ${
          hasOther
            ? `<input id="q3OtherInput" class="text-input" style="margin-top:8px" placeholder="Nhập tên kỹ năng khác bạn đang thiếu..." value="${escapeHtml(state.otherInputs.q3 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}
      <div class="action-bar">
        <button class="btn btn-outline" id="s1Back0" type="button">← Gương Ảo Ảnh</button>
        <button class="btn btn-primary" id="s1Next0" type="button">Triệu Hồi Boggart Trùm 🪄</button>
      </div>
    </section>
  `;

  const handleToggleMonster = (val) => {
    let list = Array.isArray(state.answers.q3) ? [...state.answers.q3] : [];
    const idx =
      val === 'Khác'
        ? list.findIndex((v) => v === 'Khác' || v.startsWith('Khác:'))
        : list.indexOf(val);

    if (idx >= 0) {
      list.splice(idx, 1);
      state.answers.q3 = list;
      state.errorMsg = '';
      soundEngine.playCardFlip();
      spawnFx('THẢ RA NGOÀI!');
      render();
      return;
    }

    if (list.length >= 3) {
      state.errorMsg = 'Vali Phép Thuật chỉ chứa được tối đa 3 con Boggart thôi nhé!';
      render();
      return;
    }

    // Play capture spell animation before updating state
    list.push(val);
    state.answers.q3 = list;
    state.errorMsg = '';
    soundEngine.playAttack();
    castSpellVoice('Riddikulus');

    const heroWrap = rootEl.querySelector('#captureHeroWrap');
    const bagZone = rootEl.querySelector('#captureBagZone');
    const scene = rootEl.querySelector('#captureScene');
    const token = Array.from(rootEl.querySelectorAll('[data-monster-token]')).find(
      (el) => el.dataset.monsterToken === val
    );

    if (heroWrap) heroWrap.classList.add('casting');
    if (scene) {
      const beam = document.createElement('div');
      beam.className = 'skill-beam';
      scene.appendChild(beam);
      setTimeout(() => beam.remove(), 400);
    }
    if (token) token.classList.add('sucking');
    if (bagZone) {
      setTimeout(() => bagZone.classList.add('gulp'), 180);
    }

    setTimeout(() => render(), 430);
  };

  rootEl.querySelectorAll('[data-monster]').forEach((btn) => {
    btn.addEventListener('click', () => handleToggleMonster(btn.dataset.monster));
  });

  const q3Other = rootEl.querySelector('#q3OtherInput');
  if (q3Other) {
    q3Other.addEventListener('input', (e) => {
      state.otherInputs.q3 = e.target.value;
    });
  }

  rootEl.querySelector('#s1Back0').addEventListener('click', () => {
    state.stage = 3;
    state.subStep = 1;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s1Next0').addEventListener('click', () => {
    const list = Array.isArray(state.answers.q3) ? state.answers.q3 : [];
    if (list.length === 0) {
      state.errorMsg = 'Hãy vung đũa bắt ít nhất 1 con Boggart bỏ vào Vali để tiếp tục!';
      render();
      return;
    }
    if (list.some((v) => v === 'Khác' || v.startsWith('Khác:'))) {
      const otherText = (state.otherInputs.q3 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Khác" ở Câu 3 — vui lòng nhập tên kỹ năng bạn đang thiếu nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q3 = list.map((v) =>
        v === 'Khác' || v.startsWith('Khác:') ? `Khác: ${otherText}` : v
      );
    }
    addPower('q3', 200, '+200 Điểm Nhà ⚡');
    state.heroHp = 100;
    state.bossPickMistakes = 0;
    state.subStep = 1;
    state.errorMsg = '';
    render();
  });
}

function renderStage1PickBoss() {
  const caught = Array.isArray(state.answers.q3) ? state.answers.q3 : [];
  const caughtOtherVal = caught.find((v) => v === 'Khác' || v.startsWith('Khác:'));

  // Ensure q4 is only valid if it's among the caught monsters
  if (state.answers.q4 && !caught.includes(state.answers.q4)) {
    state.answers.q4 = '';
  }

  const allChoices = [
    ...SKILL_MONSTERS.map((m) => ({
      value: m.value,
      monsterName: m.monsterName,
      emoji: m.emoji,
      taunt: m.taunt,
      cleanLabel: m.value.replace(/^[^\p{L}\p{N}]+/u, '').trim(),
    })),
    {
      value: caughtOtherVal || 'Khác',
      monsterName: 'Yêu Quái Bí Ẩn',
      emoji: '👾',
      taunt: '“Ngươi chọn ta làm Đại Boss à? Tới đây!”',
      cleanLabel: caughtOtherVal ? caughtOtherVal : 'Khác',
    },
  ];

  const selectedBoss = state.answers.q4
    ? allChoices.find((m) => m.value === state.answers.q4)
    : null;

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">👹 Chặng V: Triệu Hồi Đại Boss Quyết Chiến</div>
        <span class="badge-tag">Câu 4 • Bắt buộc</span>
      </div>

      <div class="boss-duel" style="pointer-events:none;user-select:none;background:url('assets/bg-courtyard.svg') center/cover no-repeat;border:2.5px solid var(--wood-dark);border-radius:16px;padding:12px 10px;">
        <div class="boss-unit" id="pickBossHero">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>HP Bạn</span><span>${state.heroHp}%</span></div>
            <div class="hp-track"><div class="hp-fill hero" style="width:${state.heroHp}%"></div></div>
          </div>
        </div>

        <div class="boss-unit">
          ${
            selectedBoss
              ? `
            <div class="boss-bubble">${selectedBoss.taunt}</div>
            <div class="boss-sprite boss-summon-appear">${renderMonsterSVG(selectedBoss.value)}</div>
            <div class="hero-name-tag" style="font-size:11px;margin-top:6px;background:#991b1b;border-color:#fca5a5;color:#fff">
              ${escapeHtml(selectedBoss.monsterName)}
            </div>
          `
              : `
            <div class="boss-bubble" style="color:var(--ink-muted);border-style:dashed">Chưa triệu hồi...</div>
            <div class="boss-summon-empty">?</div>
            <div style="font-size:11px;font-weight:700;color:var(--wood-dark);margin-top:6px">Chọn đúng con đã bắt!</div>
          `
          }
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>4. Bạn muốn chiến đấu với Đại Boss nào trong số ${caught.length} con vừa bắt?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <p class="helper-text">Chọn đúng <strong>1 trong ${caught.length} Boggart bạn vừa nhốt vào Vali</strong> để triệu hồi đối đầu. Chọn nhầm con chưa bắt sẽ bị bùa phản ngược mất HP!</p>

        <div class="choice-grid">
          ${allChoices
            .map((m) => {
              const isSel = state.answers.q4 === m.value;
              return `
                <button class="choice-btn ${isSel ? 'selected' : ''}" data-boss="${escapeHtml(m.value)}" type="button">
                  <span style="font-size:18px">${m.emoji}</span>
                  <div>
                    <div style="font-size:12px;font-weight:800">${escapeHtml(m.monsterName)}</div>
                    <div style="font-size:10.5px;color:#6c5646">${escapeHtml(m.cleanLabel)}</div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s1Back1" type="button">← Bắt lại</button>
        <button class="btn btn-primary" id="s1Next1" type="button">Vào Trận Đánh Boss! 🔥</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-boss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pickedVal = btn.dataset.boss;
      const isInBag = caught.includes(pickedVal);

      if (!isInBag) {
        state.bossPickMistakes += 1;
        state.heroHp = Math.max(10, state.heroHp - 20);
        soundEngine.playHurt();
        deductPower(50, '💥 SAI CON ĐÃ BẮT! -20% HP');
        state.errorMsg = '💥 Bùa phản ngược! Con Boggart này KHÔNG nằm trong Vali bạn vừa bắt — bạn bị mất 20% HP. Hãy chọn đúng 1 trong những con vừa bắt nhé!';
        const heroEl = rootEl.querySelector('#pickBossHero');
        if (heroEl) heroEl.classList.add('hero-hit');
        setTimeout(() => render(), 360);
        return;
      }

      soundEngine.playAttack();
      state.answers.q4 = pickedVal;
      state.errorMsg = '';
      spawnFx('TRIỆU HỒI ĐẠI BOSS! 👹', true);
      render();
    });
  });

  rootEl.querySelector('#s1Back1').addEventListener('click', () => {
    state.subStep = 0;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s1Next1').addEventListener('click', () => {
    if (!state.answers.q4) {
      state.errorMsg = 'Hãy chọn đúng 1 trong những con Boggart bạn vừa bắt để triệu hồi trước khi vào trận!';
      render();
      return;
    }
    addPower('q4', 200, '+200 Điểm Nhà ⚡');
    state.bossHp = 100;
    state.bossQuizResult = null;
    state.subStep = 2;
    state.errorMsg = '';
    render();
  });
}

function getActiveBossInfo() {
  return (
    SKILL_MONSTERS.find((m) => m.value === state.answers.q4) || {
      monsterName: 'Boggart Bí Ẩn',
      emoji: '👾',
      taunt: '“Bạn định đọc thần chú gì để thắng ta đây?!”',
      quiz: {
        question: '“Học một kỹ năng mới chỉ cần đọc lý thuyết 1 lần là giỏi ngay mà không cần thực hành!” — Đúng hay Sai?',
        answer: false,
        explainRight: 'Protego chuẩn! Thực hành đều đặn mới giúp kỹ năng ngấm vào người.',
        explainWrong: 'Dính bùa rồi! Không thực hành thì đọc xong cũng quên ngay.',
      },
    }
  );
}

function renderStage1BossCounterAndQ5() {
  const boss = getActiveBossInfo();

  const bossBubbleText =
    state.bossQuizResult === 'passed'
      ? '“Á! Thần chú Protego của bạn chặn được ta rồi!!”'
      : state.bossQuizResult === 'failed'
      ? '“Haha! Trúng bùa phản công rồi nhé! Đọc kỹ lại đi!”'
      : boss.taunt;

  const counterCardClass =
    state.bossQuizResult === 'passed'
      ? 'counter-alert-card resolved-ok'
      : state.bossQuizResult === 'failed'
      ? 'counter-alert-card resolved-bad'
      : 'counter-alert-card';

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🛡️ Chặng V (3/4): Đỡ Đòn & Phá Khiên Boggart</div>
        <span class="badge-tag bonus">HP Boss: ${state.bossHp}%</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Giao Chiến:</strong> Boggart Trùm vừa tung bùa phản công! Hãy niệm <em>Protego</em> đỡ đòn và gọi tên tình huống thực tế (Câu 5) để làm nứt khiên phép của nó!
      </div>

      <div class="boss-duel" style="pointer-events:none;user-select:none">
        <div class="boss-unit" id="heroDuelUnit">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>HP Bạn</span><span>${state.heroHp}%</span></div>
            <div class="hp-track"><div class="hp-fill hero" style="width:${state.heroHp}%"></div></div>
          </div>
        </div>

        <div class="boss-unit">
          <div class="boss-bubble">${bossBubbleText}</div>
          <div class="boss-sprite" id="bossSprite">${renderMonsterSVG(state.answers.q4)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>${boss.monsterName}</span><span>${state.bossHp}%</span></div>
            <div class="hp-track"><div class="hp-fill" style="width:${state.bossHp}%"></div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="${counterCardClass}">
        <div class="section-title" style="margin-bottom:4px">
          <span>⚡ BOGGART PHẢN CÔNG! Niệm Protego để đỡ đòn</span>
          <span class="badge-tag">${
            state.bossQuizResult === 'passed'
              ? '✓ Protego thành công (+150⚡)'
              : state.bossQuizResult === 'failed'
              ? '💥 Trúng bùa (-150⚡)'
              : 'Đúng +150 / Sai -150⚡'
          }</span>
        </div>
        <p class="counter-question">${boss.quiz.question}</p>
        ${
          state.bossQuizResult === null
            ? `
          <div class="choice-grid">
            <button class="btn btn-jade" data-boss-quiz="true" type="button">✅ ĐÚNG (Protego!)</button>
            <button class="btn btn-primary" data-boss-quiz="false" type="button">❌ SAI (Stupefy!)</button>
          </div>
        `
            : `
          <div class="counter-feedback" style="color:${state.bossQuizResult === 'passed' ? '#166534' : '#991b1b'}">
            ${state.bossQuizResult === 'passed' ? `🛡️ ${boss.quiz.explainRight}` : `💥 ${boss.quiz.explainWrong}`}
          </div>
        `
        }
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>5. Phá Khiên Boggart! Chuyện gì gần đây khiến bạn nhận ra mình yếu kỹ năng này?</span>
          <span class="badge-tag">Bắt buộc • +300⚡</span>
        </div>
        <p class="helper-text">Gợi ý: kể ngắn gọn 1 tình huống thực tế bạn xử lý chưa tốt (ít nhất 5 từ & 20 ký tự) để đánh vỡ khiên phép Boggart!</p>
        <textarea id="q5Input" class="text-area" placeholder="Ví dụ: Hôm trước họp nhóm mình có ý hay nhưng run quá không dám nói...">${escapeHtml(state.answers.q5 || '')}</textarea>
        <div id="q5Counter" style="font-size:11px;color:#5c4b42;margin-top:4px;font-weight:600">
          ${(() => {
            const wc = (state.answers.q5 || '').trim().split(/\s+/).filter((w) => /[a-zA-ZÀ-ỹ]{2,}/.test(w)).length;
            return wc >= 5 && (state.answers.q5 || '').trim().length >= 20
              ? `✓ Đủ lực Phá Khiên (${wc} từ • +300⚡)!`
              : `Đã viết: ${wc}/5 từ tối thiểu (bắt buộc)`;
          })()}
        </div>
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s1Back2" type="button">← Đổi Boggart</button>
        <button class="btn btn-primary" id="s1ToFinalQ6" type="button">🪄 Tung Đòn Kết Liễu (Câu 6) →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-boss-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = btn.dataset.bossQuiz === 'true';
      const isRight = picked === boss.quiz.answer;
      state.errorMsg = '';

      const bossEl = rootEl.querySelector('#bossSprite');
      const heroEl = rootEl.querySelector('#heroDuelUnit');

      if (isRight) {
        state.bossQuizResult = 'passed';
        state.bossHp = Math.max(15, state.bossHp - 35);
        soundEngine.playAttack();
        castSpellVoice(picked ? 'Protego' : 'Stupefy');
        addPower('boss_quiz_ok', 150, '🛡️ +150⚡!');
        if (heroEl) heroEl.classList.add('chibi-attack');
        if (bossEl) bossEl.classList.add('hit');
      } else {
        state.bossQuizResult = 'failed';
        state.heroHp = Math.max(30, state.heroHp - 35);
        soundEngine.playHurt();
        deductPower(150, '💥 TRÚNG BÙA -150⚡!');
        if (bossEl) bossEl.classList.add('boss-lunge');
        if (heroEl) heroEl.classList.add('hero-hit');
      }

      setTimeout(() => render(), 420);
    });
  });

  rootEl.querySelector('#q5Input').addEventListener('input', (e) => {
    state.answers.q5 = e.target.value;
    const counter = rootEl.querySelector('#q5Counter');
    if (counter) {
      const wc = e.target.value.trim().split(/\s+/).filter((w) => /[a-zA-ZÀ-ỹ]{2,}/.test(w)).length;
      counter.textContent =
        wc >= 5 && e.target.value.trim().length >= 20
          ? `✓ Đủ lực Phá Khiên (${wc} từ • +300⚡)!`
          : `Đã viết: ${wc}/5 từ tối thiểu (bắt buộc)`;
      counter.style.color = wc >= 5 && e.target.value.trim().length >= 20 ? '#166534' : '#5c4b42';
    }
  });

  rootEl.querySelector('#s1Back2').addEventListener('click', () => {
    state.subStep = 1;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s1ToFinalQ6').addEventListener('click', () => {
    if (state.bossQuizResult === null) {
      state.errorMsg = 'Boggart đang tung bùa phản công kìa! Hãy bấm ĐÚNG hoặc SAI ở khung đỏ phía trên để đỡ đòn trước đã!';
      render();
      return;
    }
    const q5Err = validateQ5Situation(state.answers.q5);
    if (q5Err) {
      state.errorMsg = q5Err;
      soundEngine.playHurt();
      render();
      return;
    }
    if ((state.answers.q5 || '').trim().length > 0) {
      addPower('q5', 300, '✨ PHÁ KHIÊN +300⚡!');
    }
    state.subStep = 3;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
  });
}

function renderStage1BossFinalQ6() {
  const boss = getActiveBossInfo();
  const usedWeapons = Array.isArray(state.answers.q6) ? state.answers.q6 : [];
  const hasOtherW = usedWeapons.some((v) => v === 'Khác' || v.startsWith('Khác:'));

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">✨ Chặng V (4/4): Expecto Patronum! Kết Liễu Boggart</div>
        <span class="badge-tag bonus">HP Boss: ${state.bossHp}%</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Đòn Quyết Định:</strong> Khiên phép của Boggart đã vỡ! Chọn những phép thuật bạn từng rèn luyện ở bảng dưới để bắn tia sáng <em>Expecto Patronum</em> đánh bay nó!
      </div>

      <div class="boss-duel" id="finalBossDuel" style="position:relative;pointer-events:none;user-select:none">
        <div class="boss-unit" id="heroDuelUnit">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>HP Bạn</span><span>${state.heroHp}%</span></div>
            <div class="hp-track"><div class="hp-fill hero" style="width:${state.heroHp}%"></div></div>
          </div>
        </div>

        <div class="boss-unit">
          <div class="boss-bubble">${state.bossHp <= 35 ? '“Á á! Ánh sáng Patronus chói quá!!”' : '“Đừng hòng dùng phép đuổi được ta!”'}</div>
          <div class="boss-sprite" id="bossSprite">${renderMonsterSVG(state.answers.q4)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>${boss.monsterName}</span><span>${state.bossHp}%</span></div>
            <div class="hp-track"><div class="hp-fill" style="width:${state.bossHp}%"></div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>6. Đòn Quyết Định! Từ trước đến nay bạn đã làm gì để cải thiện? (tối đa 3)</span>
          <span class="badge-tag bonus">Không bắt buộc • ${usedWeapons.length}/3</span>
        </div>
        <p class="helper-text">Chọn tối đa <strong>3 cách</strong> bạn thật sự từng thử — mỗi phép thuật đều gây sát thương ngang nhau (-250 HP) để đánh bay Boggart!</p>
        <div class="choice-grid">
          ${Q6_WEAPONS.map((w) => {
            const sel = usedWeapons.includes(w.value);
            return `
              <button class="choice-btn ${sel ? 'selected' : ''}" data-weapon="${escapeHtml(w.value)}" data-dmg="250" type="button">
                <span style="font-size:18px">${w.icon}</span>
                <div>
                  <div style="font-size:12px;font-weight:800">${w.label}</div>
                  <div style="font-size:10px;color:#8f1d27">${w.skillName} (-250 HP)</div>
                </div>
              </button>
            `;
          }).join('')}
          <button class="choice-btn ${hasOtherW ? 'selected' : ''}" data-weapon="Khác" data-dmg="250" type="button">
            <span>✨</span>
            <div>
              <div style="font-size:12px;font-weight:800">Phép thuật khác</div>
              <div style="font-size:10px;color:#8f1d27">Tự rèn luyện (-250 HP)</div>
            </div>
          </button>
        </div>
        ${
          hasOtherW
            ? `<input id="q6OtherInput" class="text-input" style="margin-top:8px" placeholder="Bạn đã thử cách nào khác?" value="${escapeHtml(state.otherInputs.q6 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s1Back3" type="button">← Quay lại</button>
        <button class="btn btn-primary" id="s1FinishBoss" type="button">⚡ Tung Phép Tối Thượng Kết Liễu →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-weapon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.weapon;
      const dmg = Number(btn.dataset.dmg || 200);
      let list = Array.isArray(state.answers.q6) ? [...state.answers.q6] : [];
      const idx =
        val === 'Khác'
          ? list.findIndex((v) => v === 'Khác' || v.startsWith('Khác:'))
          : list.indexOf(val);

      if (idx >= 0) {
        list.splice(idx, 1);
        state.errorMsg = '';
      } else {
        if (list.length >= 3) {
          state.errorMsg = '🪄 Đũa phép chỉ tụ tối đa 3 phép thuật bạn từng thử nhiều nhất thôi nhé (3/3)!';
          soundEngine.playHurt();
          render();
          return;
        }
        list.push(val);
        state.errorMsg = '';
        soundEngine.playAttack();
        castSpellVoice('Expecto Patronum');
        state.bossHp = Math.max(0, state.bossHp - 25);
        spawnFx(`✨ -${dmg} HP!`, true);
        const duelEl = rootEl.querySelector('#finalBossDuel');
        const bossEl = rootEl.querySelector('#bossSprite');
        const heroEl = rootEl.querySelector('#heroDuelUnit');
        if (duelEl) {
          const beam = document.createElement('div');
          beam.className = 'patronus-beam';
          duelEl.appendChild(beam);
          setTimeout(() => beam.remove(), 420);
        }
        if (bossEl) bossEl.classList.add('hit');
        if (heroEl) heroEl.classList.add('chibi-attack');
        addPower('q6', 100, '+100 Điểm Nhà ⚡');
      }
      state.answers.q6 = list;
      setTimeout(() => render(), 360);
    });
  });

  const q6Other = rootEl.querySelector('#q6OtherInput');
  if (q6Other) {
    q6Other.addEventListener('input', (e) => {
      state.otherInputs.q6 = e.target.value;
    });
  }

  rootEl.querySelector('#s1Back3').addEventListener('click', () => {
    state.subStep = 2;
    render();
  });

  rootEl.querySelector('#s1FinishBoss').addEventListener('click', () => {
    const q6List = Array.isArray(state.answers.q6) ? state.answers.q6 : [];
    if (q6List.some((v) => v === 'Khác' || v.startsWith('Khác:'))) {
      const otherText = (state.otherInputs.q6 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Phép thuật khác" ở Câu 6 — vui lòng nhập cách bạn đã từng thử nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q6 = q6List.map((v) =>
        v === 'Khác' || v.startsWith('Khác:') ? `Khác: ${otherText}` : v
      );
    }
    state.finisherHits = 0;
    state.bossHp = Math.max(15, state.bossHp); // Ensure Boss still has final HP bar to shatter in Finisher frame!
    state.subStep = 4;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderStage1BossFinisher() {
  const boss = getActiveBossInfo();
  const maxHits = 3;
  const chargePercent = Math.min(100, Math.round((state.finisherHits / maxHits) * 100));
  const bossDefeated = state.finisherHits >= maxHits;
  const displayBossHp = bossDefeated ? 0 : Math.max(5, Math.round((state.bossHp * (maxHits - state.finisherHits)) / maxHits));

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🌟 Chặng V (5/5): Đòn Tối Thượng Kết Liễu Boggart!</div>
        <span class="badge-tag bonus">HP Boss: ${displayBossHp}%</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Khoảnh Khắc Quyết Định:</strong> ${
          bossDefeated
            ? `Chúc mừng ${escapeHtml(state.fullName)}! <strong>${boss.monsterName}</strong> đã tan biến hoàn toàn thành bụi sao — Cổng Lễ Trao Huy Chương The World đang mở ra!`
            : `<strong>${boss.monsterName}</strong> chỉ còn chút sinh lực cuối cùng! Bấm nút bên dưới <strong>${maxHits - state.finisherHits} lần nữa</strong> để dồn toàn bộ Điểm Nhà kết liễu nó về 0% HP!`
        }
      </div>

      <div class="boss-duel" id="finisherDuel" style="position:relative;pointer-events:none;user-select:none">
        <div class="boss-unit" id="finisherHero">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>HP Bạn</span><span>${state.heroHp}%</span></div>
            <div class="hp-track"><div class="hp-fill hero" style="width:${state.heroHp}%"></div></div>
          </div>
        </div>

        <div class="boss-unit">
          <div class="boss-bubble">${
            bossDefeated
              ? '“Khôngggg!! Ta tan biến rồi... ✨”'
              : state.finisherHits === 0
              ? '“Hừ! Ta vẫn chưa gục đâu, đừng hòng lấy huy chương!”'
              : '“Á á!! Ánh sáng Patronus mạnh quá!!”'
          }</div>
          <div class="boss-sprite ${bossDefeated ? 'defeated-poof' : ''}" id="finisherBossSprite">
            ${renderMonsterSVG(state.answers.q4)}
          </div>
          <div class="hp-bar-wrap">
            <div class="hp-label"><span>${boss.monsterName}</span><span>${displayBossHp}%</span></div>
            <div class="hp-track"><div class="hp-fill" style="width:${displayBossHp}%"></div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card" style="text-align:center">
        <div class="section-title" style="justify-content:center">
          <span>${bossDefeated ? '🎉 BOGGART ĐÃ BỊ TIÊU DIỆT (0% HP)!' : `🪄 Tụ Phép Expecto Patronum (${state.finisherHits}/${maxHits})`}</span>
        </div>
        <div class="charge-bar-wrap">
          <div class="charge-bar-fill" style="width:${chargePercent}%"></div>
        </div>
        ${
          !bossDefeated
            ? `
          <button class="btn-ultimate" id="castFinisherBtn" type="button">
            ✨ BẤM TUNG PHÉP KẾT LIỄU! (${maxHits - state.finisherHits} phát nữa)
          </button>
        `
            : `
          <p class="helper-text" style="color:#166534;font-weight:700;margin-bottom:12px">
            ✨ Toàn bộ chướng ngại đã bị phá tan! Hãy bước vào Đại Sảnh Đường nhận Huy Chương Phù Thủy và đổi quà của bạn.
          </p>
          <button class="btn btn-primary btn-full" id="enterMedalBtn" type="button">
            🏆 Tiến Vào Đại Sảnh Nhận Huy Chương & Quà →
          </button>
        `
        }
      </div>

      ${
        !bossDefeated
          ? `
        <div class="action-bar">
          <button class="btn btn-outline" id="s1Back4" type="button">← Quay lại Câu 6</button>
        </div>
      `
          : ''
      }
    </section>
  `;

  const castBtn = rootEl.querySelector('#castFinisherBtn');
  if (castBtn) {
    castBtn.addEventListener('click', () => {
      state.finisherHits += 1;
      const duelEl = rootEl.querySelector('#finisherDuel');
      const bossEl = rootEl.querySelector('#finisherBossSprite');
      const heroEl = rootEl.querySelector('#finisherHero');

      if (duelEl) {
        const beam = document.createElement('div');
        beam.className = 'patronus-beam';
        duelEl.appendChild(beam);
        setTimeout(() => beam.remove(), 420);
      }
      if (heroEl) heroEl.classList.add('chibi-attack');
      if (bossEl) bossEl.classList.add('hit');

      if (state.finisherHits >= maxHits) {
        state.bossHp = 0;
        castSpellVoice('Expecto Patronum');
        setTimeout(() => soundEngine.playVictory(), 350);
        addPower('boss_slain', 200, '💥 TIÊU DIỆT BOSS +200⚡!');
      } else {
        soundEngine.playAttack();
        spawnFx('✨ TỤ PHÉP!', true);
      }
      setTimeout(() => render(), 360);
    });
  }

  const enterBtn = rootEl.querySelector('#enterMedalBtn');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      soundEngine.playVictory();
      state.stage = 5;
      state.errorMsg = '';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const back4 = rootEl.querySelector('#s1Back4');
  if (back4) {
    back4.addEventListener('click', () => {
      state.subStep = 3;
      render();
    });
  }
}

function renderStage2() {
  if (state.subStep === 0) renderStage2Q9(); // 1/4: Bản đồ ngoài trời tìm Cổ Thư (Q9)
  else if (state.subStep === 1) renderStage2Q10(); // 2/4: Mở Cuốn Cổ Thư dạng Wikipedia (Q10)
  else if (state.subStep === 2) renderStage2Q7(); // 3/4: Tần suất luyện Cổ Thư (Q7)
  else renderStage2Q8(); // 4/4: Diệt 2 Quái Rào Cản đang chặn đường tiếp cận Cổ Thư (Q8)
}

function renderStage2Q7() {
  const stanceMap = {
    'Mỗi tuần': {
      cls: 'stance-fire',
      fx: '🔥',
      text: 'Học Giả Xuất Sắc (O)! Đũa phép lật Cổ Thư vùn vụt, điểm Nhà tăng ầm ầm!',
    },
    'Mỗi tháng': {
      cls: 'stance-moon',
      fx: '🌙',
      text: 'Vượt Kỳ Vọng (E)! Thắp Lumos đọc Cổ Thư đều đặn, trí tuệ sáng tỏ!',
    },
    'Vài cuốn mỗi năm': {
      cls: 'stance-leaf',
      fx: '🍃',
      text: 'Chấp Nhận Được (A)! Thỉnh thoảng ghé Thư Viện mượn vài cuốn phép!',
    },
    'Hầu như không đọc': {
      cls: 'stance-sleep',
      fx: '💤',
      text: 'Mới Nhập Học! Mới mở Cổ Thư Lịch Sử Pháp Thuật đã hơi buồn ngủ rồi nha~',
    },
  };
  const currentStance = stanceMap[state.answers.q7] || {
    cls: '',
    fx: '📖',
    text: 'Chọn nhịp độ ở bảng dưới để xem phù thủy thực hành phép!',
  };

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">📖 Chặng II (3/4): Luyện Nhịp Đọc Cổ Thư</div>
        <span class="badge-tag">Tích lũy • Câu 7</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Tiếp nối:</strong> Cuốn Cổ Thư đã mở ra trước mắt! Hãy cho Thư Viện biết nhịp độ đọc sách hiện tại của bạn đang ở bậc pháp thuật nào nhé!
      </div>

      <div class="train-scene">
        <div class="train-hero-box ${currentStance.cls}">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
        </div>
        <div class="stance-aura-badge">
          <div style="font-size:28px;margin-bottom:4px">${currentStance.fx}</div>
          <div>${currentStance.text}</div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>7. Nhịp Độ Luyện Sách — Bạn đọc sách (giấy/ebook/audio) thường xuyên mức nào?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <p class="helper-text">Chọn 1 tầng công lực bên dưới — phù thủy phía trên sẽ lập tức thực hành đúng nhịp độ của bạn!</p>
        <div class="choice-grid">
          ${Q7_FREQUENCY.map(
            (opt) => `
            <button class="choice-btn ${state.answers.q7 === opt.value ? 'selected' : ''}" data-q7="${opt.value}" type="button">
              <span style="font-size:18px">${opt.icon}</span>
              <div>
                <div style="font-weight:800">${opt.label}</div>
                <div style="font-size:10.5px;color:#6c5646">${opt.dialLabel}</div>
              </div>
            </button>
          `
          ).join('')}
        </div>
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s2BackQ7" type="button">← Cổ Thư Wiki</button>
        <button class="btn btn-primary" id="s2NextQ7" type="button">Diệt Quái Chặn Cổ Thư →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q7]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playPoints();
      state.answers.q7 = btn.dataset.q7;
      state.errorMsg = '';
      addPower('q7', 150, '+150 Điểm Nhà ⚡');
      render();
    });
  });

  rootEl.querySelector('#s2BackQ7').addEventListener('click', () => {
    state.subStep = 1;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s2NextQ7').addEventListener('click', () => {
    if (!state.answers.q7) {
      state.errorMsg = 'Hãy chọn nhịp độ luyện sách (Câu 7) trước khi sang trận diệt quái nhé!';
      render();
      return;
    }
    state.subStep = 3;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
  });
}

function renderStage2Q8() {
  const defeatedList = Array.isArray(state.answers.q8) ? state.answers.q8 : [];
  const m1Val = defeatedList[0] || '';
  const m2Val = defeatedList[1] || '';

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🪄 Chặng II (4/4): Diệt Quái Chặn Đường Tới Cổ Thư</div>
        <span class="badge-tag">Tích lũy • Câu 8</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Hoàn tất Tích Lũy:</strong> Hai con Quái Rào Cản đang chắn đường bạn tới gần Cổ Thư! Chọn tối đa 2 trở ngại bên dưới để phù thủy <strong>chạy tới niệm Stupefy</strong> tiêu diệt chúng!
      </div>

      <div class="moving-stage" id="q8MovingStage">
        <div class="hero-walker" id="q8HeroWalker" style="left:${state.q8HeroX}%;top:64%">
          ${renderChibiSVG(state.avatar, 'mini')}
          <div class="hero-name-tag" style="font-size:10px;padding:2px 8px">${escapeHtml(state.fullName)}</div>
        </div>

        <div class="chest-anchor" id="chestAnchor1" style="left:48%">
          ${renderBarrierMonsterSVG(m1Val, Boolean(m1Val))}
          <span class="chain-visual-pill ${m1Val ? 'cut' : ''}">${m1Val ? 'Đã diệt 1!' : 'Quái Chặn 1'}</span>
        </div>

        <div class="chest-anchor" id="chestAnchor2" style="left:75%">
          ${renderBarrierMonsterSVG(m2Val, Boolean(m2Val))}
          <span class="chain-visual-pill ${m2Val ? 'cut' : ''}">${m2Val ? 'Đã diệt 2!' : 'Quái Chặn 2'}</span>
        </div>

        <div style="position:absolute;right:6px;top:24%;font-size:28px;filter:drop-shadow(0 0 10px #fde047)" title="Cổ Thư">📖✨</div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>8. Diệt Quái Rào Cản — Thứ gì đang cản bạn đọc sách nhiều hơn? (tối đa 2)</span>
          <span class="badge-tag opt">Không bắt buộc • ${defeatedList.length}/2</span>
        </div>
        <div class="choice-grid">
          ${Q8_CHAINS.map((c) => {
            const broken = defeatedList.includes(c.value);
            return `
              <button class="chain-btn ${broken ? 'broken' : ''}" data-q8="${escapeHtml(c.value)}" type="button">
                <span>${c.icon} ${c.label}</span>
                <span>${broken ? '💥' : '👾'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s2BackQ8" type="button">← Quay lại</button>
        <button class="btn btn-primary" id="s2FinishStage2" type="button">Tới Tháp Xoay Thời Gian (Rèn Luyện) →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q8]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.q8;
      let list = Array.isArray(state.answers.q8) ? [...state.answers.q8] : [];
      const idx = list.indexOf(val);

      if (idx >= 0) {
        list.splice(idx, 1);
        state.answers.q8 = list;
        state.q8HeroX = list.length === 1 ? 35 : 18;
        state.errorMsg = '';
        soundEngine.playCardFlip();
        render();
        return;
      }

      if (list.length >= 2) {
        state.errorMsg = 'Bạn chỉ chọn diệt tối đa 2 con Quái Rào Cản lớn nhất thôi nhé!';
        render();
        return;
      }

      const targetSlot = list.length === 0 ? 1 : 2;
      const targetX = targetSlot === 1 ? 35 : 62;
      list.push(val);
      state.answers.q8 = list;
      state.errorMsg = '';

      const walker = rootEl.querySelector('#q8HeroWalker');
      const targetEl = rootEl.querySelector(targetSlot === 1 ? '#chestAnchor1' : '#chestAnchor2');

      soundEngine.playStep();
      if (walker) {
        walker.classList.add('running');
        walker.style.left = `${targetX}%`;
      }
      state.q8HeroX = targetX;

      // Arrive at barrier monster -> cast Stupefy!
      setTimeout(() => {
        soundEngine.playAttack();
        castSpellVoice('Stupefy');
        addPower('q8', 100, '+100 Điểm Nhà ⚡');
        if (walker) {
          walker.classList.remove('running');
          walker.classList.add('slashing');
        }
        if (targetEl) {
          targetEl.classList.add('slashed');
          const burst = document.createElement('div');
          burst.className = 'slash-arc';
          targetEl.appendChild(burst);
        }
      }, 420);

      setTimeout(() => render(), 780);
    });
  });

  rootEl.querySelector('#s2BackQ8').addEventListener('click', () => {
    state.subStep = 2;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s2FinishStage2').addEventListener('click', () => {
    const otherExps = Q10_EXPECTATIONS.filter((e) => e.value !== state.answers.q10);
    state.mimicDecoy = otherExps[Math.floor(Math.random() * otherExps.length)].value;
    state.mimicFlip = Math.random() < 0.5;
    state.mimicQuizResult = null;

    state.errorMsg = '';
    state.stage = 2;
    state.subStep = 0;
    soundEngine.playStep();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderStage2Q9() {
  const litSources = Array.isArray(state.answers.q9) ? state.answers.q9 : [];
  const hasOtherQ9 = litSources.some((v) => v === 'Khác' || v.startsWith('Khác:'));

  const landmarks = [
    { value: Q9_SOURCES[0].value, key: 'tea', name: 'Ba Cây Chổi', x: 22, y: 36 },
    { value: Q9_SOURCES[1].value, key: 'plaza', name: 'Nhật Báo Tiên Tri', x: 52, y: 28 },
    { value: Q9_SOURCES[2].value, key: 'library', name: 'Khu Hạn Chế', x: 82, y: 34 },
    { value: Q9_SOURCES[3].value, key: 'market', name: 'Hẻm Xéo', x: 30, y: 76 },
    { value: Q9_SOURCES[4].value, key: 'shop', name: 'Phú Quý & Cơ Hàn', x: 60, y: 76 },
    { value: 'Khác', key: 'mystery', name: 'Phòng Cần Thiết', x: 86, y: 74 },
  ];

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🗺️ Chặng II (1/4): Bản Đồ Đạo Tặc Tìm Cổ Thư</div>
        <span class="badge-tag">Tích lũy • Câu 9</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Mở Màn Hành Trình:</strong> “Tôi xin thề mình đang làm chuyện không hay!” — Rời Đại Sảnh, hãy chọn nơi bạn thường tìm sách ở bảng dưới để phù thủy chạy đi săn tìm <strong>Cuốn Cổ Thư</strong>!
      </div>

      <div class="moving-stage outdoor-map" id="q9MapStage">
        ${landmarks
          .map((lm) => {
            const visited =
              lm.value === 'Khác' ? hasOtherQ9 : litSources.includes(lm.value);
            return `
              <div class="map-landmark ${visited ? 'visited' : ''}" style="left:${lm.x}%;top:${lm.y}%">
                ${renderLandmarkSVG(lm.key)}
                <div class="map-landmark-name">${visited ? '🚩 ' : ''}${lm.name}</div>
              </div>
            `;
          })
          .join('')}

        <div class="hero-walker" id="q9HeroWalker" style="left:${state.q9HeroPos.x}%;top:${state.q9HeroPos.y}%">
          ${renderChibiSVG(state.avatar, 'mini')}
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>9. Bản Đồ Tìm Cổ Thư — Bạn thường tìm sách ở đâu?</span>
          <span class="badge-tag opt">Không bắt buộc • +100⚡</span>
        </div>
        <div class="choice-grid">
          ${Q9_SOURCES.map((s) => {
            const lit = litSources.includes(s.value);
            return `
              <button class="choice-btn ${lit ? 'selected' : ''}" data-q9="${escapeHtml(s.value)}" type="button">
                <span>${s.icon}</span>
                <div>
                  <div style="font-size:12px;font-weight:700">${s.label}</div>
                  <div style="font-size:10px;color:#6c5646">${s.spot}</div>
                </div>
              </button>
            `;
          }).join('')}
          <button class="choice-btn ${hasOtherQ9 ? 'selected' : ''}" data-q9="Khác" type="button">
            <span>🗺️</span>
            <span>Nơi khác</span>
          </button>
        </div>
        ${
          hasOtherQ9
            ? `<input id="q9OtherInput" class="text-input" style="margin-top:8px" placeholder="Bạn thường tìm sách ở đâu nữa?" value="${escapeHtml(state.otherInputs.q9 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s2BackQ9" type="button">← Đại Sảnh</button>
        <button class="btn btn-primary" id="s2NextQ9" type="button">📖 Mở Cuốn Cổ Thư →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q9]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.q9;
      let list = Array.isArray(state.answers.q9) ? [...state.answers.q9] : [];
      const idx =
        val === 'Khác'
          ? list.findIndex((v) => v === 'Khác' || v.startsWith('Khác:'))
          : list.indexOf(val);

      if (idx >= 0) {
        list.splice(idx, 1);
        state.answers.q9 = list;
        soundEngine.playCardFlip();
        render();
        return;
      }

      list.push(val);
      state.answers.q9 = list;
      const targetLm = landmarks.find((l) => l.value === val) || landmarks[0];
      const dest = { x: Math.max(12, targetLm.x - 10), y: Math.min(82, targetLm.y + 8) };
      state.q9HeroPos = dest;

      const walker = rootEl.querySelector('#q9HeroWalker');
      soundEngine.playStep();
      if (walker) {
        walker.classList.add('running');
        walker.style.left = `${dest.x}%`;
        walker.style.top = `${dest.y}%`;
      }

      setTimeout(() => {
        soundEngine.playPoints();
        addPower('q9', 100, `📍 Đã ghé ${targetLm.name}!`);
        render();
      }, 480);
    });
  });

  const q9Other = rootEl.querySelector('#q9OtherInput');
  if (q9Other) {
    q9Other.addEventListener('input', (e) => (state.otherInputs.q9 = e.target.value));
  }

  rootEl.querySelector('#s2BackQ9').addEventListener('click', () => {
    state.stage = 0;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s2NextQ9').addEventListener('click', () => {
    const q9List = Array.isArray(state.answers.q9) ? state.answers.q9 : [];
    if (q9List.some((v) => v === 'Khác' || v.startsWith('Khác:'))) {
      const otherText = (state.otherInputs.q9 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Nơi khác" ở Câu 9 — vui lòng nhập nơi bạn thường tìm sách nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q9 = q9List.map((v) =>
        v === 'Khác' || v.startsWith('Khác:') ? `Khác: ${otherText}` : v
      );
    }
    state.subStep = 1;
    state.errorMsg = '';
    soundEngine.playCardFlip();
    render();
  });
}

function renderStage2Q10() {
  const chosenExp = Q10_EXPECTATIONS.find((e) => e.value === state.answers.q10);

  const wikiMetaMap = {
    'Biết có nên đọc hay không': {
      title: 'Cổ Thư: Soi Thật Giả',
      toc: '1. Điểm mạnh & điểm yếu • 2. Ai nên đọc • 3. Cảnh báo tránh mua hố',
      excerpt: 'Trang từ điển phân tích thẳng thắn giá trị thật của từng đầu sách giúp phù thủy chọn đúng cuốn đáng đầu tư thời gian.',
      tag: 'Phân loại: Thẩm định',
      riddle: 'Cổ Thư hỏi: “Một cuốn sách bán chạy nhất thế giới chắc chắn sẽ hợp với 100% mọi người đọc.” — Đúng hay Sai?',
      answer: false,
    },
    'Hiểu nhanh nội dung chính': {
      title: 'Cổ Thư: Tóm Lược Nhanh',
      toc: '1. Bản đồ ý chính • 2. Ba luận điểm vàng • 3. Ghi nhớ trong 5 phút',
      excerpt: 'Trang từ điển chưng cất tinh hoa từng chương thành sơ đồ siêu gọn giúp bạn nắm cốt lõi chỉ trong vài phút.',
      tag: 'Phân loại: Tinh gọn',
      riddle: 'Cổ Thư hỏi: “Đọc tóm tắt giúp nắm ý chính nhanh, nhưng chỉ có thực hành mới biến kiến thức thành của mình.” — Đúng hay Sai?',
      answer: true,
    },
    'Biết cách áp dụng vào đời sống': {
      title: 'Cổ Thư: Thực Hành Phép',
      toc: '1. Bài tập thực chiến • 2. Tình huống đời thường • 3. Checklist 7 ngày',
      excerpt: 'Trang từ điển chuyển hóa lý thuyết sách thành các bước làm cụ thể để bạn áp dụng ngay vào công việc và cuộc sống.',
      tag: 'Phân loại: Thực chiến',
      riddle: 'Cổ Thư hỏi: “Đọc lướt 10 cuốn sách mà chẳng áp dụng ý nào vẫn hiệu quả hơn đọc kỹ 1 cuốn và làm theo ngay.” — Đúng hay Sai?',
      answer: false,
    },
    'Gợi ý sách theo vấn đề đang gặp': {
      title: 'Cổ Thư: Giải Bùa Mê',
      toc: '1. Bắt đúng vấn đề • 2. Lộ trình 3 cuốn • 3. Lời khuyên từ Thủ thư',
      excerpt: 'Trang từ điển kê đúng "đơn sách" theo chính kỹ năng bạn đang thiếu, không chạy theo sách đại trà.',
      tag: 'Phân loại: Cá nhân hóa',
      riddle: 'Cổ Thư hỏi: “Chọn sách đúng vấn đề bản thân đang vướng giúp bạn dễ đọc hết và nhớ lâu hơn nhiều.” — Đúng hay Sai?',
      answer: true,
    },
  };

  const wiki = chosenExp
    ? wikiMetaMap[chosenExp.value]
    : {
        title: 'Bách Khoa Cổ Thư (Wiki Phép)',
        toc: '1. Mục lục cổ thư • 2. Chọn chế độ tra cứu bên dưới...',
        excerpt: 'Bạn vừa tìm thấy Cuốn Cổ Thư lưu trữ tri thức của Học Viện! Hãy chọn 1 mục bên dưới để Cổ Thư tự động lật đúng trang bạn cần.',
        tag: 'Trạng thái: Đang chờ chọn',
      };

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">📜 Chặng II (2/4): Cuốn Cổ Thư Bách Khoa</div>
        <span class="badge-tag">Tích lũy • Câu 10</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Khám Phá Cổ Thư:</strong> Từ bản đồ vừa đi, bạn đã tìm thấy <strong>Cuốn Cổ Thư dạng Bách Khoa (Wikipedia Phép Thuật)</strong>! Chọn mục bạn cần bên dưới để Cổ Thư tự viết ra trang tri thức dành riêng cho bạn.
      </div>

      <div class="wiki-tome-stage">
        <div class="wiki-book">
          <div class="wiki-page-left">
            <div class="wiki-header-bar">📖 ${wiki.title}</div>
            <div class="wiki-toc"><strong>Mục lục:</strong> ${wiki.toc}</div>
            <p class="wiki-article-text">${wiki.excerpt}</p>
          </div>
          <div class="wiki-page-right">
            <div class="wiki-infobox">
              <div class="wiki-infobox-title">HỒ SƠ CỔ THƯ</div>
              <div style="display:flex;justify-content:center;margin:2px 0">
                ${renderChibiSVG(state.avatar, 'mini')}
              </div>
              <div class="wiki-infobox-row"><strong>Độc giả:</strong> ${escapeHtml(state.fullName)}</div>
              <div class="wiki-infobox-row">${wiki.tag}</div>
              <div class="wiki-infobox-row" style="color:${state.q10ChestOpened ? '#166534' : '#8f1d27'};font-weight:800">
                ${state.q10ChestOpened ? '✓ Đã giải ấn Cổ Thư' : '🔒 Chờ giải câu đố'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>10. Lật Trang Cổ Thư — Bạn muốn một bài review sách giúp mình điều gì nhất?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <div class="choice-grid">
          ${Q10_EXPECTATIONS.map(
            (e) => `
            <button class="choice-btn ${state.answers.q10 === e.value ? 'selected' : ''}" data-q10="${escapeHtml(e.value)}" type="button">
              <span style="font-size:18px">${e.icon}</span>
              <div>
                <div style="font-size:12px;font-weight:800">${e.label}</div>
                <div style="font-size:10px;color:#1d5c4b">${e.scrollName}</div>
              </div>
            </button>
          `
          ).join('')}
        </div>
      </div>

      ${
        chosenExp
          ? `
        <div class="${state.q10ChestOpened ? 'counter-alert-card resolved-ok' : 'counter-alert-card'}">
          <div class="section-title" style="margin-bottom:4px">
            <span>🔐 Giải Ấn Cổ Thư: ${chosenExp.scrollName}</span>
            <span class="badge-tag">${state.q10ChestOpened ? '✓ Đã mở khóa (+150⚡)' : 'Giải đúng để đọc tiếp'}</span>
          </div>
          <p class="counter-question">${wiki.riddle}</p>
          ${
            !state.q10ChestOpened
              ? `
            <div class="choice-grid">
              <button class="btn btn-jade" data-q10-riddle="true" type="button">✅ ĐÚNG (Giải ấn)</button>
              <button class="btn btn-primary" data-q10-riddle="false" type="button">❌ SAI (Phá bùa)</button>
            </div>
            ${state.q10RiddleError ? `<div class="validation-msg" style="margin-top:8px;margin-bottom:0">${state.q10RiddleError}</div>` : ''}
          `
              : `
            <div class="counter-feedback" style="color:#166534">
              ✨ Cổ Thư đã mở khóa hoàn toàn! Bạn đã thu nạp tri thức của <strong>${chosenExp.scrollName}</strong>.
            </div>
          `
          }
        </div>
      `
          : ''
      }

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s2BackQ10" type="button">← Bản Đồ</button>
        <button class="btn btn-primary" id="s2NextQ10" type="button">Luyện Nhịp Đọc Cổ Thư →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q10]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = btn.dataset.q10;
      const changed = state.answers.q10 !== picked;
      state.answers.q10 = picked;
      state.errorMsg = '';
      state.q10RiddleError = '';
      if (changed) state.q10ChestOpened = false;
      soundEngine.playCardFlip();
      render();
    });
  });

  rootEl.querySelectorAll('[data-q10-riddle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!chosenExp) return;
      const pickedAns = btn.dataset.q10Riddle === 'true';
      if (pickedAns === wiki.answer) {
        state.q10ChestOpened = true;
        state.q10RiddleError = '';
        state.errorMsg = '';
        castSpellVoice('Alohomora');
        addPower('q10', 150, '📖 MỞ CỔ THƯ +150⚡!');
        render();
      } else {
        state.q10RiddleError = '💥 Chưa đúng rồi! Cổ Thư giật nhẹ (-50 Điểm Nhà) — hãy đọc kỹ và chọn lại để giải ấn nhé!';
        soundEngine.playHurt();
        deductPower(50, '💥 SAI BÙA -50⚡');
        render();
      }
    });
  });

  rootEl.querySelector('#s2BackQ10').addEventListener('click', () => {
    state.subStep = 0;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s2NextQ10').addEventListener('click', () => {
    if (!state.answers.q10) {
      state.errorMsg = 'Hãy chọn 1 chế độ tra cứu Cổ Thư (Câu 10) ở bảng dưới nhé!';
      render();
      return;
    }
    if (!state.q10ChestOpened) {
      state.errorMsg = 'Hãy giải đúng câu đố ở khung đỏ để giải ấn Cuốn Cổ Thư trước đã!';
      render();
      return;
    }
    state.subStep = 2;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
  });
}

function renderStage3() {
  if (state.subStep === 0) renderStage3Q11();
  else renderStage3Q12();
}

function renderStage3Q11() {
  const sandObj = Q11_FREE_TIME.find((t) => t.value === state.answers.q11);

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">⏳ Chặng III (1/2): Bảo Bối Xoay Thời Gian</div>
        <span class="badge-tag">Rèn luyện • Câu 11</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Rèn Luyện:</strong> Đã mang Sách Phép khỏi Thư Viện Hạn Chế, giờ bạn bước lên Tháp Thiên Văn kích hoạt <strong>Xoay Thời Gian (Time-Turner)</strong> để đo quỹ thời gian rảnh mỗi ngày!
      </div>

      <div class="train-scene">
        <div class="train-hero-box ${sandObj ? 'stance-moon' : ''}">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:6px">
          <div class="timeturner-ring ${sandObj ? 'spinning' : ''}">
            <div class="sand-meter" style="width:42px;height:62px">
              <div class="sand-fill" style="height:${sandObj ? sandObj.sandPercent : 10}%"></div>
            </div>
          </div>
          <div class="stance-aura-badge">
            ${sandObj ? `⏳ Quỹ thời gian: ${sandObj.label}` : 'Chọn bên dưới để nạp cát phép!'}
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>11. Xoay Thời Gian — Mỗi ngày bạn giữ lại được bao lâu cho riêng mình?</span>
          <span class="badge-tag">Bắt buộc</span>
        </div>
        <p class="helper-text">Không tính giờ học / giờ làm việc.</p>
        <div class="choice-grid">
          ${Q11_FREE_TIME.map(
            (t) => `
            <button class="choice-btn center ${state.answers.q11 === t.value ? 'selected' : ''}" data-q11="${t.value}" type="button">
              <strong>⏳ ${t.label}</strong>
            </button>
          `
          ).join('')}
        </div>
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s3Back0" type="button">← Thư Viện</button>
        <button class="btn btn-primary" id="s3Next0" type="button">Thắp Nến Bay Khung Giờ →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q11]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playPoints();
      state.answers.q11 = btn.dataset.q11;
      state.errorMsg = '';
      addPower('q11', 150, '+150 Điểm Nhà ⚡');
      render();
    });
  });

  rootEl.querySelector('#s3Back0').addEventListener('click', () => {
    state.stage = 1;
    state.subStep = 3;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s3Next0').addEventListener('click', () => {
    if (!state.answers.q11) {
      state.errorMsg = 'Hãy chọn quỹ thời gian rảnh mỗi ngày (Câu 11) để nạp cát cho Time-Turner nhé!';
      render();
      return;
    }
    state.subStep = 1;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
  });
}

function renderStage3Q12() {
  const litSlots = Array.isArray(state.answers.q12) ? state.answers.q12 : [];

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🕯️ Chặng III (2/2): Thắp Nến Bay Khung Giờ Vàng</div>
        <span class="badge-tag">Rèn luyện • Câu 12</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Tiếp nối:</strong> Quỹ thời gian đã rõ! Hãy vung đũa niệm <em>Lumos</em> để thắp sáng những <strong>Cây Nến Bay</strong> trên trần Đại Sảnh ứng với khung giờ bạn hay rảnh nhất!
      </div>

      <div class="train-scene">
        <div class="train-hero-box ${litSlots.length > 0 ? 'stance-fire' : ''}">
          ${renderChibiSVG(state.avatar, 'mini')}
          <div class="hero-name-tag" style="font-size:10px;padding:2px 8px">${escapeHtml(state.fullName)}</div>
        </div>

        <div class="candles-stage-row">
          ${Q12_TIME_SLOTS.map((s) => {
            const lit = litSlots.includes(s.value);
            return `
              <div class="stage-candle ${lit ? 'lit' : ''}">
                <div class="candle-flame">${lit ? '🔥' : '·'}</div>
                <div class="candle-body"></div>
                <div class="candle-label">${s.label.replace('Giờ nghỉ ', '').replace('Không cố định', 'Tự do')}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>12. Niệm Lumos Thắp Nến — Bạn thường rảnh vào lúc nào?</span>
          <span class="badge-tag opt">Không bắt buộc • +100⚡</span>
        </div>
        <div class="lantern-grid">
          ${Q12_TIME_SLOTS.map((s) => {
            const lit = litSlots.includes(s.value);
            return `
              <button class="lantern-btn ${lit ? 'lit' : ''}" data-q12="${s.value}" type="button">
                <span style="font-size:22px">${s.icon}</span>
                <span>${s.label}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="${
        state.mimicQuizResult === 'passed'
          ? 'counter-alert-card resolved-ok'
          : state.mimicQuizResult === 'failed'
          ? 'counter-alert-card resolved-bad'
          : 'counter-alert-card'
      }">
        <div class="section-title" style="margin-bottom:4px">
          <span>🧙 GIÁO SƯ KIỂM TRA ĐỘT XUẤT! Bạn có chú ý nghe giảng?</span>
          <span class="badge-tag">${
            state.mimicQuizResult === 'passed'
              ? '✓ Cộng 150 Điểm Nhà!'
              : state.mimicQuizResult === 'failed'
              ? '💥 Trừ 150 Điểm Nhà!'
              : 'Đúng +150 / Sai -150⚡'
          }</span>
        </div>
        <p class="counter-question">
          Giáo sư hỏi bất ngờ: Vừa nãy ở Thư Viện Khu Hạn Chế, bạn đã mở rương lấy cuốn sách phép để giúp mình điều gì nhất?
        </p>
        ${
          state.mimicQuizResult === null
            ? `
          <div class="choice-grid">
            ${
              state.mimicFlip
                ? `
              <button class="choice-btn" data-mimic="wrong" type="button">
                <span>🌀</span><span>${escapeHtml(state.mimicDecoy || 'Biết có nên đọc hay không')}</span>
              </button>
              <button class="choice-btn" data-mimic="correct" type="button">
                <span>📖</span><span>${escapeHtml(state.answers.q10 || 'Sách phép bạn chọn')}</span>
              </button>
            `
                : `
              <button class="choice-btn" data-mimic="correct" type="button">
                <span>📖</span><span>${escapeHtml(state.answers.q10 || 'Sách phép bạn chọn')}</span>
              </button>
              <button class="choice-btn" data-mimic="wrong" type="button">
                <span>🌀</span><span>${escapeHtml(state.mimicDecoy || 'Biết có nên đọc hay không')}</span>
              </button>
            `
            }
          </div>
        `
            : `
          <div class="counter-feedback" style="color:${state.mimicQuizResult === 'passed' ? '#166534' : '#991b1b'}">
            ${
              state.mimicQuizResult === 'passed'
                ? '🦉 Tuyệt vời! Cộng 150 điểm cho Nhà của bạn trước giờ vào Phòng Chống Hắc Ám!'
                : '💥 Trừ 150 điểm Nhà! Hãy tập trung hơn kẻo bị Boggart hù ở chặng cuối nhé!'
            }
          </div>
        `
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s3Back1" type="button">← Quay lại</button>
        <button class="btn btn-primary" id="s3Next1" type="button">Tới Gương Ảo Ảnh (Phát Triển) →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q12]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.q12;
      let list = Array.isArray(state.answers.q12) ? [...state.answers.q12] : [];
      const idx = list.indexOf(val);
      if (idx >= 0) list.splice(idx, 1);
      else {
        list.push(val);
        castSpellVoice('Lumos');
        addPower('q12', 100, '🕯️ +100 Điểm Nhà ⚡');
      }
      state.answers.q12 = list;
      render();
    });
  });

  rootEl.querySelectorAll('[data-mimic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.errorMsg = '';
      if (btn.dataset.mimic === 'correct') {
        state.mimicQuizResult = 'passed';
        soundEngine.playPoints();
        addPower('mimic_ok', 150, '🦉 +150 ĐIỂM NHÀ!');
      } else {
        state.mimicQuizResult = 'failed';
        soundEngine.playHurt();
        deductPower(150, '💥 TRỪ 150 ĐIỂM NHÀ!');
      }
      render();
    });
  });

  rootEl.querySelector('#s3Back1').addEventListener('click', () => {
    state.subStep = 0;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s3Next1').addEventListener('click', () => {
    if (state.mimicQuizResult === null) {
      state.errorMsg = 'Giáo sư đang kiểm tra bài kìa! Hãy trả lời câu hỏi ở khung đỏ phía trên trước nhé!';
      render();
      return;
    }
    state.stage = 3;
    state.subStep = 0;
    state.errorMsg = '';
    soundEngine.startBgm(4);
    soundEngine.playStep();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderStage4() {
  if (state.subStep === 0) renderStage4Q13();
  else renderStage4Q14();
}

function renderStage4Q13() {
  const gems = Array.isArray(state.answers.q13) ? state.answers.q13 : [];
  const hasOtherQ13 = gems.some((v) => v === 'Khác' || v.startsWith('Khác:'));

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🪞 Chặng IV (1/2): Gương Ảo Ảnh & Đá Triết Gia</div>
        <span class="badge-tag">Phát triển • Câu 13</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Phát Triển Pháp Lực:</strong> Đứng trước <strong>Gương Ảo Ảnh (Mirror of Erised)</strong>, hãy đặt tối đa 2 Viên Đá Triết Gia đại diện cho điều quý giá nhất trong tim bạn!
      </div>

      <div class="train-scene">
        <div class="train-hero-box ${gems.length > 0 ? 'stance-moon' : ''}">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
          ${renderErisedMirrorSVG(gems.length)}
          <div class="map-landmark-name" style="margin-top:-6px;background:${gems.length > 0 ? '#5e1720' : 'rgba(44,24,29,0.85)'}">
            ${
              gems.length > 0
                ? gems.map((g) => g.replace(/^[^\p{L}\p{N}]+/u, '').trim().split(',')[0]).join(' • ')
                : 'Gương Ảo Ảnh (0/2)'
            }
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>13. Đặt Đá Triết Gia — Điều gì quý giá nhất trong đời bạn lúc này? (tối đa 2)</span>
          <span class="badge-tag">Bắt buộc • ${gems.length}/2</span>
        </div>
        <div class="choice-grid">
          ${Q13_VALUES.map((v) => {
            const sel = gems.includes(v.value);
            return `
              <button class="choice-btn ${sel ? 'selected' : ''}" data-q13="${escapeHtml(v.value)}" type="button">
                <span style="font-size:17px">${v.icon}</span>
                <span>${v.label}</span>
              </button>
            `;
          }).join('')}
          <button class="choice-btn ${hasOtherQ13 ? 'selected' : ''}" data-q13="Khác" type="button">
            <span>💎</span>
            <span>Giá trị khác</span>
          </button>
        </div>
        ${
          hasOtherQ13
            ? `<input id="q13OtherInput" class="text-input" style="margin-top:8px" placeholder="Nhập điều quan trọng nhất với bạn..." value="${escapeHtml(state.otherInputs.q13 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s4Back0" type="button">← Xoay Thời Gian</button>
        <button class="btn btn-primary" id="s4Next0" type="button">Tới Vòng Sao Niềm Tin →</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q13]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.q13;
      let list = Array.isArray(state.answers.q13) ? [...state.answers.q13] : [];
      const idx =
        val === 'Khác'
          ? list.findIndex((v) => v === 'Khác' || v.startsWith('Khác:'))
          : list.indexOf(val);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        if (list.length >= 2) {
          state.errorMsg = 'Gương Ảo Ảnh chỉ đặt tối đa 2 Viên Đá Triết Gia thôi nhé!';
          render();
          return;
        }
        list.push(val);
        castSpellVoice('Wingardium Leviosa');
        addPower('q13', 200, '✨ +200 Điểm Nhà ⚡');
      }
      state.answers.q13 = list;
      state.errorMsg = '';
      render();
    });
  });

  const q13Other = rootEl.querySelector('#q13OtherInput');
  if (q13Other) {
    q13Other.addEventListener('input', (e) => (state.otherInputs.q13 = e.target.value));
  }

  rootEl.querySelector('#s4Back0').addEventListener('click', () => {
    state.stage = 2;
    state.subStep = 1;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s4Next0').addEventListener('click', () => {
    const list = Array.isArray(state.answers.q13) ? state.answers.q13 : [];
    if (list.length === 0) {
      state.errorMsg = 'Hãy đặt ít nhất 1 Viên Đá Triết Gia (Câu 13) trước gương nhé!';
      render();
      return;
    }
    if (list.some((v) => v === 'Khác' || v.startsWith('Khác:'))) {
      const otherText = (state.otherInputs.q13 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Giá trị khác" ở Câu 13 — vui lòng nhập điều quan trọng nhất với bạn nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q13 = list.map((v) =>
        v === 'Khác' || v.startsWith('Khác:') ? `Khác: ${otherText}` : v
      );
    }
    state.subStep = 1;
    state.errorMsg = '';
    soundEngine.playStep();
    render();
  });
}

function renderStage4Q14() {
  const isOtherQ14 = state.answers.q14 === 'Khác' || (state.answers.q14 || '').startsWith('Khác:');

  rootEl.innerHTML = `
    <section class="arena-stage">
      <div class="arena-banner">
        <div class="arena-title">🌌 Chặng IV (2/2): Thắp Sáng Quả Cầu Tiên Tri</div>
        <span class="badge-tag">Bắt buộc • Câu 14</span>
      </div>
      <div class="story-lead">
        🦉 <strong>Hoàn Tất Pháp Lực:</strong> Trước khi bước vào Phòng Chống Nghệ Thuật Hắc Ám, hãy niệm thần chú <em>Revelio</em> thắp sáng Quả Cầu Tiên Tri về niềm tin của bạn (ẩn danh — có thể chọn “Không muốn trả lời”).
      </div>

      <div class="train-scene">
        <div class="train-hero-box ${state.answers.q14 ? 'stance-moon' : ''}">
          ${renderChibiSVG(state.avatar, 'small')}
          <div class="hero-name-tag" style="font-size:11px">${escapeHtml(state.fullName)}</div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
          ${renderCrystalBallSVG(Boolean(state.answers.q14))}
          <div class="map-landmark-name" style="margin-top:-6px;background:${state.answers.q14 ? '#5e1720' : 'rgba(44,24,29,0.85)'}">
            ${state.answers.q14 ? escapeHtml(state.answers.q14) : 'Quả Cầu Tiên Tri (Ẩn danh)'}
          </div>
        </div>
      </div>
    </section>

    <section class="panel-box">
      <div class="section-card">
        <div class="section-title">
          <span>14. Thắp Quả Cầu Tiên Tri — Bạn có theo tôn giáo hoặc tín ngưỡng nào không?</span>
          <span class="badge-tag">Bắt buộc • Ẩn danh</span>
        </div>
        <p class="helper-text">Chỉ dùng để thống kê ẩn danh. Nếu muốn giữ kín, bạn có thể chọn “Không muốn trả lời”.</p>
        <div class="choice-grid">
          ${Q14_RELIGION.map(
            (r) => `
            <button class="choice-btn ${state.answers.q14 === r ? 'selected' : ''}" data-q14="${escapeHtml(r)}" type="button">
              <span>${r}</span>
            </button>
          `
          ).join('')}
          <button class="choice-btn ${isOtherQ14 ? 'selected' : ''}" data-q14="Khác" type="button">
            <span>Khác</span>
          </button>
        </div>
        ${
          isOtherQ14
            ? `<input id="q14OtherInput" class="text-input" style="margin-top:8px" placeholder="Nhập tôn giáo / tín ngưỡng khác..." value="${escapeHtml(state.otherInputs.q14 || '')}" />`
            : ''
        }
      </div>

      ${state.errorMsg ? `<div class="validation-msg">${state.errorMsg}</div>` : ''}

      <div class="action-bar">
        <button class="btn btn-outline" id="s4Back1" type="button">← Quay lại</button>
        <button class="btn btn-primary" id="s4OpenWorld" type="button">🪄 Pháp Lực Đầy — Vào Phòng Chống Hắc Ám!</button>
      </div>
    </section>
  `;

  rootEl.querySelectorAll('[data-q14]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.answers.q14 = btn.dataset.q14;
      state.errorMsg = '';
      castSpellVoice('Revelio');
      addPower('q14', 100, '🔮 +100 Điểm Nhà ⚡');
      render();
    });
  });

  const q14Other = rootEl.querySelector('#q14OtherInput');
  if (q14Other) {
    q14Other.addEventListener('input', (e) => (state.otherInputs.q14 = e.target.value));
  }

  rootEl.querySelector('#s4Back1').addEventListener('click', () => {
    state.subStep = 0;
    state.errorMsg = '';
    render();
  });

  rootEl.querySelector('#s4OpenWorld').addEventListener('click', () => {
    if (!state.answers.q14) {
      state.errorMsg = 'Hãy chọn 1 mục (hoặc chọn “Không muốn trả lời”) để thắp sáng Quả Cầu Tiên Tri trước khi vào Phòng Chống Hắc Ám nhé!';
      soundEngine.playHurt();
      render();
      return;
    }
    if (state.answers.q14 === 'Khác' || (state.answers.q14 || '').startsWith('Khác:')) {
      const otherText = (state.otherInputs.q14 || '').trim();
      if (!otherText) {
        state.errorMsg = '🦉 Bạn đã chọn "Khác" ở Câu 14 — vui lòng nhập tôn giáo / tín ngưỡng của bạn nhé!';
        soundEngine.playHurt();
        render();
        return;
      }
      state.answers.q14 = `Khác: ${otherText}`;
    }
    state.stage = 4;
    state.subStep = 0;
    state.errorMsg = '';
    soundEngine.startBgm(2);
    soundEngine.playAttack();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderResultStage() {
  const unlockedPremium = state.power >= PREMIUM_POWER_THRESHOLD;
  state.selectedReward = 'pdf';
  const mainSkill = state.answers.q4 || 'kỹ năng bạn đã chọn';

  rootEl.innerHTML = `
    <section class="courtyard-stage" style="text-align:center">
      <div class="badge-tag" style="margin-bottom:6px">✦ HỌC VIỆN THƯ CỔ • THE WORLD ✦</div>
      <h2 style="font-family:var(--font-serif);font-size:22px;color:#fff8eb;text-shadow:0 2px 8px rgba(0,0,0,0.8)">
        Chúc mừng Phù Thủy ${escapeHtml(state.fullName)}!
      </h2>
      <p style="font-size:13px;font-weight:700;color:#f7d778;text-shadow:0 2px 6px rgba(0,0,0,0.85);margin-top:3px">
        Tổng Điểm Pháp Lực Nhà: ⚡ ${state.power} ${unlockedPremium ? '— Đạt hạng Xuất Sắc (O)!' : ''}
      </p>
    </section>

    <section class="panel-box">
      <div class="result-card-wrap">
        <canvas id="resultCardCanvas" width="540" height="820"></canvas>
        <button class="btn btn-jade btn-sm" id="downloadCardBtn" type="button">
          ⬇ Lưu Thẻ Phù Thủy (.png)
        </button>
      </div>

      <div class="section-card">
        <div class="section-title"><span>🎁 Quà Tặng Độc Quyền Dành Cho Bạn</span></div>
        <div class="reward-option selected" data-reward="pdf" style="cursor:default">
          <div>
            <div style="font-size:13.5px;font-weight:800">📖 File PDF Review Sách: ${escapeHtml(mainSkill)}</div>
            <div style="font-size:12px;color:#5c4b42;margin-top:2px">Review cô đọng, chọn lọc đúng kỹ năng bạn cần nhất & hướng dẫn áp dụng vào đời sống.</div>
          </div>
          <strong style="color:#1d5c4b;white-space:nowrap">✓ Mở khóa</strong>
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>15. Để nhận File PDF Review Sách, bạn để lại số Zalo nhé</span>
        </div>
        <p class="helper-text">Mình chỉ dùng để gửi quà và thông báo khi review đầu tiên ra mắt.</p>
        <input id="q15Input" class="text-input" type="tel" inputmode="tel" placeholder="Nhập số Zalo của bạn (VD: 0912345678)..." value="${escapeHtml(state.answers.q15_contact || '')}" ${state.submitting || state.submitted ? 'disabled' : ''} />
        <button class="btn btn-primary btn-full" id="submitFinalBtn" style="margin-top:9px" type="button" ${state.submitting || state.submitted ? 'disabled' : ''}>
          ${
            state.submitting
              ? '⏳ Đang gửi thư cú tới Học Viện...'
              : state.submitted
              ? '✅ Đã Hoàn Tất & Ghi Nhận Quà'
              : '🦉 Hoàn Tất & Nhận Quà Ngay'
          }
        </button>
        ${
          state.submitError
            ? `<div class="validation-msg" style="margin-top:9px;margin-bottom:0">${escapeHtml(state.submitError)}</div>`
            : ''
        }
        ${
          state.submitted
            ? `<div class="success-banner">✨ Đã ghi nhận hành trình của <strong>${escapeHtml(state.fullName)}</strong>! Cú Tuyết Trắng sẽ gửi File PDF Review Sách tới bạn ngay khi hoàn thiện.</div>`
            : ''
        }
      </div>

      <div class="action-bar" style="${IS_FOUNDER_MODE ? '' : 'justify-content:center'}">
        ${
          IS_FOUNDER_MODE
            ? '<button class="btn btn-outline btn-sm" id="viewFounderDataBtn" type="button">📊 Xem dữ liệu (Founder)</button>'
            : ''
        }
        <button class="btn btn-outline btn-sm" id="restartGameBtn" type="button">↻ Chơi lại</button>
      </div>
    </section>
  `;

  const cardCanvas = rootEl.querySelector('#resultCardCanvas');
  renderResultCard(cardCanvas, state);

  rootEl.querySelector('#downloadCardBtn').addEventListener('click', () => {
    soundEngine.playVictory();
    const a = document.createElement('a');
    a.download = 'the-phu-thuy-hoc-vien-thu-co.png';
    a.href = cardCanvas.toDataURL('image/png');
    a.click();
  });

  rootEl.querySelectorAll('[data-reward]').forEach((card) => {
    card.addEventListener('click', () => {
      if (card.dataset.reward === 'both' && !unlockedPremium) return;
      soundEngine.playCardFlip();
      state.selectedReward = card.dataset.reward;
      render();
    });
  });

  const q15Input = rootEl.querySelector('#q15Input');
  if (q15Input) {
    q15Input.addEventListener('input', (e) => {
      state.answers.q15_contact = e.target.value;
    });
  }

  rootEl.querySelector('#submitFinalBtn').addEventListener('click', async () => {
    // Chống bấm gửi trùng nhiều lần
    if (state.submitting || state.submitted) return;

    const rawZalo = q15Input ? q15Input.value : '';
    const { error: zaloError, normalized } = validateZaloPhone(rawZalo);
    if (zaloError) {
      state.answers.q15_contact = rawZalo.trim();
      state.submitError = zaloError;
      soundEngine.playHurt();
      render();
      return;
    }

    state.answers.q15_contact = normalized;
    state.submitting = true;
    state.submitError = '';
    render();

    const payload = buildExportPayload();

    try {
      await submitSurveyToGoogleSheet(payload);
      state.submitting = false;
      state.submitted = true;
      state.submitError = '';
      soundEngine.playVictory();
      render();
    } catch (err) {
      state.submitting = false;
      state.submitted = false;
      state.submitError =
        '🦉 Cú Tuyết đang gặp chút gió ngược (lỗi kết nối mạng). Bạn kiểm tra lại Wi-Fi/4G rồi bấm gửi lại giúp mình nhé!';
      soundEngine.playHurt();
      if (IS_FOUNDER_MODE) console.error('Google Sheet submit error:', err);
      render();
    }
  });

  const viewFounderBtn = rootEl.querySelector('#viewFounderDataBtn');
  if (viewFounderBtn) {
    viewFounderBtn.addEventListener('click', () => {
      jsonPreviewEl.textContent = JSON.stringify(buildExportPayload(), null, 2);
      dataModalEl.classList.remove('hidden');
    });
  }

  rootEl.querySelector('#restartGameBtn').addEventListener('click', () => {
    state.stage = 0;
    state.subStep = 0;
    state.fullName = '';
    state.power = 1000;
    state.heroHp = 100;
    state.bossHp = 100;
    state.bossPickMistakes = 0;
    state.bossQuizResult = null;
    state.finisherHits = 0;
    state.mimicQuizResult = null;
    state.q10ChestOpened = false;
    state.q10RiddleError = '';
    state.answers = {};
    state.otherInputs = {};
    state.awarded = {};
    state.submitting = false;
    state.submitted = false;
    state.submitError = '';
    state.errorMsg = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

async function submitSurveyToGoogleSheet(payload) {
  const endpoint = GOOGLE_SHEET_WEBAPP_URL.trim();
  if (!endpoint) {
    // Chưa dán URL Web App: giả lập độ trễ nhẹ để test UI cục bộ
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { status: 'local_preview' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    // Dùng text/plain để tránh CORS preflight (OPTIONS) vốn không được Google Apps Script hỗ trợ
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (data && data.ok === false) {
        throw new Error(data.error || 'Apps Script returned error');
      }
      return data;
    } catch (parseErr) {
      // Nếu Apps Script trả về HTML/text hợp lệ sau redirect nhưng HTTP 200 thì vẫn coi là thành công
      if (parseErr instanceof SyntaxError) {
        return { ok: true };
      }
      throw parseErr;
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

function buildExportPayload() {
  const houseObj =
    CHIBI_OPTIONS.outfit.find((o) => o.id === state.avatar.outfit) || CHIBI_OPTIONS.outfit[0];
  const passedCount =
    (state.bossQuizResult === 'passed' ? 1 : 0) +
    (state.mimicQuizResult === 'passed' ? 1 : 0);
  const seriousnessRating =
    passedCount === 2
      ? 'Rất nghiêm túc (2/2)'
      : passedCount === 1
      ? 'Tạm ổn (1/2)'
      : 'Cần xem lại — có dấu hiệu bấm nhanh/hời hợt (0/2)';

  return {
    submittedAt: new Date().toISOString(),
    full_name_real: state.fullName.trim(),
    house_label: houseObj.label,
    chibi_avatar: { ...state.avatar },
    total_power: state.power,
    boss_pick_wrong_attempts: state.bossPickMistakes,
    attention_checks_passed: `${passedCount}/2`,
    seriousness_rating: seriousnessRating,
    q1_age: state.answers.q1 || '',
    q2_occupation: state.answers.q2 || '',
    q3_missing_skills_max3: state.answers.q3 || [],
    q4_top_priority_skill: state.answers.q4 || '',
    q5_real_situation: state.answers.q5 || '',
    q6_past_efforts: state.answers.q6 || [],
    q7_reading_frequency: state.answers.q7 || '',
    q8_reading_barriers_max2: state.answers.q8 || [],
    q9_book_discovery: state.answers.q9 || [],
    q10_review_expectation: state.answers.q10 || '',
    q11_daily_free_time: state.answers.q11 || '',
    q12_free_time_slots: state.answers.q12 || [],
    q13_core_values_max2: state.answers.q13 || [],
    q14_religion_anonymous: state.answers.q14 || '',
    q15_contact: state.answers.q15_contact || '',
    selected_reward: 'File PDF Review Sách theo chủ đề chọn',
  };
}

function downloadCsv(payload) {
  const flat = {
    ...payload,
    chibi_avatar: `${payload.chibi_avatar.hair}/${payload.chibi_avatar.outfit}/${payload.chibi_avatar.weapon}/${payload.chibi_avatar.pet}`,
  };
  const headers = Object.keys(flat);
  const values = headers.map((k) => {
    const raw = Array.isArray(flat[k]) ? flat[k].join(' | ') : String(flat[k]);
    return `"${raw.replace(/"/g, '""')}"`;
  });
  const csv = '\uFEFF' + headers.join(',') + '\n' + values.join(',');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'khao-sat-thu-vien-du-hiep.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

init();
