// Letterlark main loop: input, timer, phases (title / play / round end).
import { HINT_COST, LETTER_VALUE, ROUND_SECONDS, SHUFFLE_COST, TARGETS, VIEW } from './config.js';
import { Sfx } from './audio.js';
import { makeRng, shuffle } from './random.js';
import { bestHint, dealRack, isValidWord, wordScore } from './wordgame.js';
import { TILE, drawBackground, drawCurrentWord, drawFoundWords, drawHud, drawRoundEnd, drawTile, drawTitle, rackX } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const sfx = new Sfx();
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1);
const rng = makeRng(seed);

export const state = {
  phase: 'title', level: 1, target: TARGETS[0], score: 0,
  timeLeft: ROUND_SECONDS, rack: [], picked: [], current: '',
  used: new Set(), streak: 0, bestStreak: 0, bestWord: null,
  golden: 'a', message: '', messageGood: true, won: false, lastTick: 0,
};

export function startRound(level) {
  state.level = level;
  state.target = TARGETS[Math.min(level - 1, TARGETS.length - 1)];
  state.score = 0;
  state.timeLeft = ROUND_SECONDS;
  state.rack = dealRack(rng);
  state.picked = [];
  state.current = '';
  state.used = new Set();
  state.streak = 0;
  state.bestStreak = 0;
  state.bestWord = null;
  state.golden = state.rack[Math.floor(rng() * state.rack.length)];
  state.message = '';
  state.won = false;
  state.phase = 'play';
}

export function pickTile(i) {
  if (state.phase !== 'play' || state.picked.includes(i)) return;
  state.picked.push(i);
  state.current += state.rack[i];
  sfx.pick();
}

export function unpick() {
  if (state.phase !== 'play' || !state.picked.length) return;
  state.picked.pop();
  state.current = state.current.slice(0, -1);
}

export function submitWord() {
  if (state.phase !== 'play') return;
  const word = state.current.toLowerCase();
  const verdict = isValidWord(word, state.rack, state.used);
  if (!verdict.ok) {
    state.message = `✗ ${word.toUpperCase() || '—'}: ${verdict.why}`;
    state.messageGood = false;
    state.streak = 0;
    sfx.bad();
    return;
  }
  let pts = wordScore(word, state.golden);
  if (state.streak >= 2) pts *= 2;
  state.score += pts;
  state.used.add(word);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  if (!state.bestWord || pts > state.bestWord.score) state.bestWord = { word, score: pts };
  state.message = `✓ ${word.toUpperCase()} +${pts}`;
  state.messageGood = true;
  sfx.good(state.streak);
  // Refill used tiles with fresh letters.
  for (const i of state.picked) {
    state.rack[i] = 'eeeeaaaaiiiioooonnnrrrttllssuuddg'[Math.floor(rng() * 32)];
  }
  state.picked = [];
  state.current = '';
  if (state.score >= state.target) endRound(true);
}

export function endRound(won) {
  state.won = won;
  state.phase = 'end';
  if (won) sfx.win();
}

function doHint() {
  if (state.phase !== 'play') return;
  const hint = bestHint(state.rack, state.used);
  if (!hint) { state.message = 'No word left on this rack — shuffle!'; state.messageGood = false; return; }
  state.score = Math.max(0, state.score - HINT_COST);
  state.message = `Hint: try “${hint.toUpperCase()}” (-${HINT_COST})`;
  state.messageGood = true;
}

function doShuffle() {
  if (state.phase !== 'play') return;
  state.score = Math.max(0, state.score - SHUFFLE_COST);
  shuffle(rng, state.rack);
  state.picked = [];
  state.current = '';
}

function draw() {
  if (state.phase === 'title') { drawTitle(ctx); return; }
  if (state.phase === 'end') { drawRoundEnd(ctx, state); return; }
  drawBackground(ctx);
  drawHud(ctx, state);
  drawCurrentWord(ctx, state);
  drawFoundWords(ctx, state);
  state.rack.forEach((letter, i) => {
    drawTile(ctx, rackX(i, state.rack.length), TILE.y, letter, LETTER_VALUE[letter] || 1, {
      picked: state.picked.includes(i),
      golden: letter === state.golden,
    });
  });
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (state.phase === 'play') {
    state.timeLeft -= dt;
    if (state.timeLeft <= 10 && Math.ceil(state.timeLeft) !== state.lastTick) {
      state.lastTick = Math.ceil(state.timeLeft);
      sfx.tick();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; endRound(state.score >= state.target); }
  }
  draw();
  requestAnimationFrame(frame);
}

canvas.addEventListener('click', (e) => {
  sfx.ensure();
  if (state.phase === 'title') { startRound(1); return; }
  if (state.phase === 'end') { startRound(state.won ? state.level + 1 : state.level); return; }
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (VIEW.width / r.width);
  const y = (e.clientY - r.top) * (VIEW.height / r.height);
  state.rack.forEach((_, i) => {
    const tx = rackX(i, state.rack.length);
    if (x >= tx && x <= tx + TILE.w && y >= TILE.y - 12 && y <= TILE.y + TILE.h) pickTile(i);
  });
});

window.addEventListener('keydown', (e) => {
  if (state.phase === 'title' && e.key === 'Enter') { startRound(1); return; }
  if (state.phase === 'end' && e.key === 'Enter') { startRound(state.won ? state.level + 1 : state.level); return; }
  if (state.phase !== 'play') return;
  if (e.key === 'Enter') submitWord();
  else if (e.key === 'Backspace') { e.preventDefault(); unpick(); }
  else if (e.key.toLowerCase() === 'h') doHint();
  else if (e.key.toLowerCase() === 's') doShuffle();
  else if (/^[a-z]$/i.test(e.key)) {
    const ch = e.key.toLowerCase();
    const i = state.rack.findIndex((l, idx) => l === ch && !state.picked.includes(idx));
    if (i >= 0) pickTile(i);
  }
});

const shot = params.get('shot');
if (shot) stageShot(state, shot, { startRound, submitWord, pickTile, rng });
requestAnimationFrame(frame);
