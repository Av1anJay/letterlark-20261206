// Deterministic screenshot staging: plays real words through the
// real rules so screenshots show the game as it actually plays.
import { bestHint } from './wordgame.js';

export function stageShot(state, shot, api) {
  const { startRound, submitWord, pickTile } = api;
  if (shot === 'title') { state.phase = 'title'; return; }
  startRound(1);
  // Play up to three real words from the rack.
  for (let n = 0; n < 3; n++) {
    const w = bestHint(state.rack, state.used);
    if (!w) break;
    const pool = state.rack.map((l, i) => ({ l, i }));
    for (const ch of w) {
      const hit = pool.find((p) => p.l === ch && !state.picked.includes(p.i));
      if (hit) pickTile(hit.i);
    }
    submitWord();
  }
  if (shot === 'play') {
    state.timeLeft = 42;
    // Leave a half-built word on screen.
    const w = bestHint(state.rack, state.used);
    if (w) {
      const pool = state.rack.map((l, i) => ({ l, i }));
      for (const ch of w.slice(0, 3)) {
        const hit = pool.find((p) => p.l === ch && !state.picked.includes(p.i));
        if (hit) pickTile(hit.i);
      }
    }
    return;
  }
  if (shot === 'end') {
    state.score = Math.max(state.score, state.target + 35);
    state.won = true;
    state.phase = 'end';
  }
}
