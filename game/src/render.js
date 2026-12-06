// Letterlark rendering: warm paper-and-ink word-game look on canvas.
import { VIEW } from './config.js';

export const TILE = { w: 72, h: 84, gap: 12, x0: 0, y: 380 };
export function rackX(i, n) {
  const total = n * TILE.w + (n - 1) * TILE.gap;
  return (VIEW.width - total) / 2 + i * (TILE.w + TILE.gap);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawBackground(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, '#1b2440');
  g.addColorStop(1, '#101623');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 40; i++) {
    const x = (i * 137) % VIEW.width, y = (i * 89) % VIEW.height;
    ctx.fillRect(x, y, 3, 3);
  }
}

export function drawTile(ctx, x, y, letter, value, opts = {}) {
  const { picked = false, golden = false, used = false } = opts;
  ctx.save();
  if (picked) ctx.translate(0, -10);
  ctx.fillStyle = used ? 'rgba(90,100,130,0.35)' : golden ? '#f2c14e' : '#f6ecd7';
  ctx.strokeStyle = picked ? '#ffd166' : '#b8a888';
  ctx.lineWidth = picked ? 4 : 2;
  roundRect(ctx, x, y, TILE.w, TILE.h, 10);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = used ? 'rgba(255,255,255,0.4)' : '#26304d';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(letter.toUpperCase(), x + TILE.w / 2, y + TILE.h / 2 - 4);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = used ? 'rgba(255,255,255,0.4)' : '#7a6a4a';
  ctx.textAlign = 'right';
  ctx.fillText(String(value), x + TILE.w - 8, y + TILE.h - 14);
  if (golden && !used) {
    ctx.fillStyle = '#8a5a00';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('×3', x + 8, y + 16);
  }
  ctx.restore();
}

export function drawHud(ctx, s) {
  ctx.fillStyle = '#e8eefc';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('Letterlark', 28, 46);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#9fb3d8';
  ctx.fillText(`Level ${s.level} · target ${s.target}`, 28, 72);
  ctx.textAlign = 'right';
  ctx.fillStyle = s.timeLeft <= 10 ? '#ff8a8a' : '#e8eefc';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(`${Math.ceil(s.timeLeft)}s`, VIEW.width - 28, 50);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffd166';
  ctx.fillText(`Score ${s.score}`, VIEW.width - 28, 82);
  // Target progress bar
  const bw = 420, bx = (VIEW.width - bw) / 2, by = 92;
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  roundRect(ctx, bx, by, bw, 14, 7); ctx.fill();
  ctx.fillStyle = s.score >= s.target ? '#7be495' : '#ffd166';
  roundRect(ctx, bx, by, Math.min(bw, bw * s.score / s.target), 14, 7); ctx.fill();
  if (s.streak > 1) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffb35c';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(`STREAK ×${s.streak} — next word scores double!`, VIEW.width / 2, 140);
  }
}

export function drawCurrentWord(ctx, s) {
  ctx.textAlign = 'center';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillStyle = s.current ? '#ffffff' : 'rgba(255,255,255,0.35)';
  ctx.fillText(s.current ? s.current.toUpperCase() : 'type or click tiles…', VIEW.width / 2, 210);
  if (s.message) {
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillStyle = s.messageGood ? '#7be495' : '#ff8a8a';
    ctx.fillText(s.message, VIEW.width / 2, 248);
  }
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#9fb3d8';
  ctx.fillText('ENTER play word · BACKSPACE undo · H hint (-15) · S shuffle (-5) · golden letter scores ×3', VIEW.width / 2, 500);
}

export function drawFoundWords(ctx, s) {
  ctx.textAlign = 'left';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#9fb3d8';
  ctx.fillText('Found words:', 28, 150);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#e8eefc';
  const words = [...s.used].slice(-14);
  words.forEach((w, i) => ctx.fillText(w, 28, 176 + i * 22));
  if (s.bestWord) {
    ctx.fillStyle = '#ffd166';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(`Best: ${s.bestWord.word} (+${s.bestWord.score})`, 28, 520);
  }
}

export function drawTitle(ctx) {
  drawBackground(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 72px Georgia, serif';
  ctx.fillText('Letterlark', VIEW.width / 2, 150);
  ctx.fillStyle = '#e8eefc';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Build words from the tiles. Beat the clock. Chase the golden letter.', VIEW.width / 2, 195);
  const lines = [
    'HOW TO PLAY',
    '· Click tiles or type letters to spell a word, ENTER to play it',
    '· Words need 3+ letters and must be in the word list',
    '· The GOLDEN letter scores triple — it moves every round',
    '· Long words earn bonuses; streaks double your next word',
    '· Reach the target score before the 60 seconds run out',
    '· H = hint (-15 pts) · S = shuffle (-5 pts)',
    '',
    'Click or press ENTER to start',
  ];
  ctx.font = '20px Georgia, serif';
  lines.forEach((l, i) => {
    ctx.fillStyle = i === 0 ? '#ffd166' : '#c9d6f2';
    ctx.fillText(l, VIEW.width / 2, 260 + i * 34);
  });
}

export function drawRoundEnd(ctx, s) {
  drawBackground(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = s.won ? '#7be495' : '#ff8a8a';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText(s.won ? 'Target reached!' : "Time's up!", VIEW.width / 2, 140);
  ctx.fillStyle = '#e8eefc';
  ctx.font = '26px Georgia, serif';
  ctx.fillText(`Score ${s.score} / target ${s.target}`, VIEW.width / 2, 195);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = '#c9d6f2';
  ctx.fillText(`Words found: ${s.used.size}`, VIEW.width / 2, 240);
  if (s.bestWord) ctx.fillText(`Best word: ${s.bestWord.word.toUpperCase()} (+${s.bestWord.score})`, VIEW.width / 2, 275);
  ctx.fillText(`Longest streak: ×${s.bestStreak}`, VIEW.width / 2, 310);
  const words = [...s.used];
  ctx.font = '18px Georgia, serif';
  ctx.fillText(words.slice(0, 10).join('  ·  '), VIEW.width / 2, 360);
  if (words.length > 10) ctx.fillText(words.slice(10, 20).join('  ·  '), VIEW.width / 2, 390);
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(s.won ? 'ENTER for the next level' : 'ENTER to try again', VIEW.width / 2, 470);
}
