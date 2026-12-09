/**
 * Generates the high-resolution monochrome back ID card texture (1024x1440)
 * for Saish Uttekar's 3D Lanyard card.
 */

const CARD_W = 1024;
const CARD_H = 1440;

const drawRoundedRectPath = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const renderBackTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Base Obsidian Surface
  const bg = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  bg.addColorStop(0, '#09090c');
  bg.addColorStop(1, '#131318');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Minimalist inset border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, 42, 42, CARD_W - 84, CARD_H - 84, 36);
  ctx.stroke();

  // Centered Editorial Monogram Emblem
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '300 132px "GT Super", Georgia, serif';
  ctx.fillText('SU', CARD_W / 2, 540);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.fillRect(CARD_W / 2 - 120, 588, 240, 2);

  // Clean Structured Details
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 38px "Neue Montreal", sans-serif';
  ctx.fillText('SAISH UTTEKAR', CARD_W / 2, 668);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = '400 26px "JetBrains Mono", monospace';
  ctx.fillText('SOFTWARE ENGINEER', CARD_W / 2, 740);
  ctx.fillText('AI & DATA SCIENCE', CARD_W / 2, 782);
  ctx.fillText('MAHARASHTRA, INDIA', CARD_W / 2, 824);

  // Minimalist decorative barcode lines (non-invented abstract bars)
  const barY = 1090;
  const barStartX = 272;
  const widths = [6, 12, 4, 8, 16, 4, 10, 6, 14, 4, 8, 12, 6, 4, 16, 8, 6, 10, 4, 12];
  let cursorX = barStartX;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  widths.forEach((w, idx) => {
    if (idx % 2 === 0) {
      ctx.fillRect(cursorX, barY, w, 72);
    }
    cursorX += w + 16;
  });

  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.font = '400 22px "JetBrains Mono", monospace';
  ctx.fillText('DRAG TO SWING  •  CLICK TO FLIP', CARD_W / 2, 1270);

  return canvas.toDataURL('image/png');
};

export const buildBackCardTexture = async () => {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load rejection and proceed with fallback system fonts
    }
  }

  return renderBackTexture();
};
