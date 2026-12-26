import { SKILL_MONSTERS } from './data.js?v=16';
import { CHIBI_OPTIONS } from './chibiAvatar.js?v=15';

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
  return currY;
}

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'W';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function drawCornerOrnament(ctx, x, y, sx, sy) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = '#c9933b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(0, 0);
  ctx.lineTo(34, 0);
  ctx.stroke();

  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(10, 10, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(4, 24);
  ctx.quadraticCurveTo(14, 14, 24, 4);
  ctx.stroke();
  ctx.restore();
}

function drawLaurelWreath(ctx, cx, cy, radius) {
  ctx.save();
  ctx.translate(cx, cy);
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const angle = (Math.PI * 0.62) - i * 0.21;
      const lx = dir * Math.cos(angle) * radius;
      const ly = Math.sin(angle) * radius;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(dir * (angle - 0.55));
      ctx.fillStyle = i % 2 === 0 ? '#f5d076' : '#d9a441';
      ctx.strokeStyle = '#5c3c10';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawRoyalShieldCrest(ctx, cx, cy, initials, houseColor) {
  ctx.save();
  ctx.translate(cx, cy);

  // 16-ray golden sunburst behind crest
  ctx.save();
  for (let i = 0; i < 16; i++) {
    ctx.rotate((Math.PI * 2) / 16);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 208, 118, 0.34)' : 'rgba(217, 164, 65, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-10, -124);
    ctx.lineTo(10, -124);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Outer medal halo
  ctx.fillStyle = '#1b1d36';
  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f5d076';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Golden Laurel Wreath wrapping shield
  drawLaurelWreath(ctx, 0, 4, 102);

  // Royal Crown on top of shield
  ctx.save();
  ctx.translate(0, -68);
  ctx.fillStyle = '#f7d778';
  ctx.strokeStyle = '#3b1c12';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.lineTo(-32, -16);
  ctx.lineTo(-13, -4);
  ctx.lineTo(0, -24);
  ctx.lineTo(13, -4);
  ctx.lineTo(32, -16);
  ctx.lineTo(26, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Crown jewels
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(0, -6, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(-16, -2, 3.2, 0, Math.PI * 2);
  ctx.arc(16, -2, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4-Quartered Royal Hogwarts Shield
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-54, -52);
  ctx.lineTo(54, -52);
  ctx.lineTo(54, 6);
  ctx.quadraticCurveTo(54, 52, 0, 72);
  ctx.quadraticCurveTo(-54, 52, -54, 6);
  ctx.closePath();
  ctx.clip();

  // 4 House Quarters
  ctx.fillStyle = '#8f1d27'; // Crimson
  ctx.fillRect(-56, -54, 56, 62);
  ctx.fillStyle = '#1b5e43'; // Emerald
  ctx.fillRect(0, -54, 56, 62);
  ctx.fillStyle = '#1e3a8a'; // Sapphire
  ctx.fillRect(-56, 8, 56, 68);
  ctx.fillStyle = '#c28a1d'; // Gold
  ctx.fillRect(0, 8, 56, 68);

  // Golden Cross Divider
  ctx.fillStyle = '#f5d076';
  ctx.fillRect(-4, -54, 8, 130);
  ctx.fillRect(-56, 4, 112, 8);
  ctx.restore();

  // Shield Outer Gold Rim
  ctx.strokeStyle = '#f5d076';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-54, -52);
  ctx.lineTo(54, -52);
  ctx.lineTo(54, 6);
  ctx.quadraticCurveTo(54, 52, 0, 72);
  ctx.quadraticCurveTo(-54, 52, -54, 6);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = '#2c181d';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center Monogram Medallion with User Initials
  ctx.fillStyle = houseColor || '#5e1720';
  ctx.beginPath();
  ctx.arc(0, 8, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f7d778';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = '#fff8eb';
  ctx.textAlign = 'center';
  ctx.font = '800 24px "Cinzel", "Playfair Display", serif';
  ctx.fillText(initials, 0, 17);

  ctx.restore();
}

function drawWaxSeal(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // Scalloped red wax seal
  ctx.fillStyle = '#991b1b';
  ctx.strokeStyle = '#5c0f14';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    const r = i % 2 === 0 ? 30 : 26;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#fca5a5';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.textAlign = 'center';
  ctx.font = '800 20px "Cinzel", Georgia, serif';
  ctx.fillText('H', 0, 7);
  ctx.restore();
}

export function renderResultCard(canvas, state) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const fullName = (state.fullName || 'Phù Thủy Học Viện').trim();
  const initials = getInitials(fullName);
  const houseObj = CHIBI_OPTIONS.outfit.find((o) => o.id === state.avatar?.outfit) || CHIBI_OPTIONS.outfit[0];
  const mainSkill = state.answers.q4 || '';
  const monsterInfo = SKILL_MONSTERS.find((m) => m.value === mainSkill) || {
    cardTitle: 'PHÙ THỦY TRI THỨC',
    bookTopic: mainSkill || 'Phát triển bản thân toàn diện',
  };
  const isOutstanding = state.power >= 2200;

  const values =
    Array.isArray(state.answers.q13) && state.answers.q13.length > 0
      ? state.answers.q13.map((v) => v.replace(/^[^\p{L}\p{N}]+/u, '').trim()).join('  •  ')
      : 'Trí tuệ  •  Tự do';

  // Luxurious aged Hogwarts parchment gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#fcf5e3');
  bg.addColorStop(0.5, '#f2e1bc');
  bg.addColorStop(1, '#dfc591');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Double Royal Frame
  ctx.strokeStyle = '#5e1720';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  ctx.strokeStyle = '#c9933b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  // Ornate filigree corners
  drawCornerOrnament(ctx, 38, 38, 1, 1);
  drawCornerOrnament(ctx, w - 38, 38, -1, 1);
  drawCornerOrnament(ctx, 38, h - 38, 1, -1);
  drawCornerOrnament(ctx, w - 38, h - 38, -1, -1);

  // Header Royal Title
  ctx.fillStyle = '#5e1720';
  ctx.textAlign = 'center';
  ctx.font = '800 15px "Cinzel", "Playfair Display", serif';
  ctx.fillText('HỌC VIỆN THƯ CỔ  •  CHỨNG NHẬN DANH DỰ', w / 2, 72);

  // Royal Hogwarts Shield + Laurel Wreath + Crown Crest
  drawRoyalShieldCrest(ctx, w / 2, 224, initials, houseObj.scarfA);

  // Ribbon Banner below Crest
  ctx.fillStyle = '#5e1720';
  ctx.beginPath();
  ctx.roundRect(82, 336, w - 164, 38, 19);
  ctx.fill();
  ctx.strokeStyle = '#f5d076';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = '#f7d778';
  ctx.font = '800 14.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText(
    isOutstanding ? 'HUY CHƯƠNG XUẤT SẮC (O) • HẠNG VÀNG' : 'HUY CHƯƠNG VƯỢT KỲ VỌNG (E)',
    w / 2,
    360
  );

  // Full Name & House
  ctx.fillStyle = '#5c4b42';
  ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`TRAO TẶNG PHÙ THỦY  •  ${houseObj.label.toUpperCase()}`, w / 2, 412);

  ctx.fillStyle = '#241916';
  ctx.font = '800 29px "Playfair Display", Georgia, serif';
  ctx.fillText(fullName.toUpperCase().slice(0, 26), w / 2, 452);

  // Archetype Title
  ctx.fillStyle = '#1d5c4b';
  ctx.font = '800 19px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`— ${monsterInfo.cardTitle} —`, w / 2, 490);

  // Gold Divider Line
  ctx.strokeStyle = '#c9933b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(86, 514);
  ctx.lineTo(w - 86, 514);
  ctx.stroke();

  // Book Topic Box
  ctx.fillStyle = '#2c181d';
  ctx.font = '600 16.5px "Be Vietnam Pro", sans-serif';
  wrapText(ctx, `Chủ đề sách phép thuật dành riêng cho bạn: ${monsterInfo.bookTopic}.`, w / 2, 550, w - 110, 26);

  // Core Values Box
  ctx.fillStyle = 'rgba(94, 23, 32, 0.08)';
  ctx.beginPath();
  ctx.roundRect(58, 622, w - 116, 66, 12);
  ctx.fill();
  ctx.strokeStyle = '#8f1d27';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = '#5e1720';
  ctx.font = '800 12.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('ĐÁ TRIẾT GIA DẪN LỐI', w / 2, 643);
  ctx.fillStyle = '#241916';
  ctx.font = '700 14px "Be Vietnam Pro", sans-serif';
  wrapText(ctx, values, w / 2, 665, w - 136, 19);

  // Bottom Points & Red Wax Seal
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5e1720';
  ctx.font = '800 16px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`ĐIỂM PHÁP LỰC: ${state.power}`, 62, 742);

  ctx.fillStyle = '#5c4b42';
  ctx.font = 'italic 13px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Xác nhận bởi Học Viện Thư Cổ', 62, 766);

  drawWaxSeal(ctx, w - 92, 746);
}
