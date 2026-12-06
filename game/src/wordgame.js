// Letterlark core rules: rack dealing, word scoring, streaks, hints.
import { LETTER_POOL, LETTER_VALUE, MIN_WORD, RACK_SIZE, SEED_WORDS } from './config.js';
import { DICTIONARY } from './dictionary.js';
import { shuffle } from './random.js';

export function dealRack(rng) {
  // Seed from a real long word so a good find always exists, top up random.
  const seed = SEED_WORDS[Math.floor(rng() * SEED_WORDS.length)];
  const letters = seed.split('');
  while (letters.length < RACK_SIZE) {
    letters.push(LETTER_POOL[Math.floor(rng() * LETTER_POOL.length)]);
  }
  return shuffle(rng, letters.slice(0, RACK_SIZE));
}

export function wordScore(word, goldenLetter) {
  let sum = 0;
  for (const ch of word) {
    const v = LETTER_VALUE[ch] || 1;
    sum += ch === goldenLetter ? v * 3 : v;
  }
  // Length bonus: long words are the point of the game.
  const bonus = word.length >= 7 ? 25 : word.length >= 5 ? 10 : 0;
  return sum + bonus;
}

export function isValidWord(word, rack, used) {
  if (word.length < MIN_WORD) return { ok: false, why: 'too short (3+ letters)' };
  if (!DICTIONARY.has(word)) return { ok: false, why: 'not in the word list' };
  if (used.has(word)) return { ok: false, why: 'already played' };
  const pool = rack.slice();
  for (const ch of word) {
    const i = pool.indexOf(ch);
    if (i < 0) return { ok: false, why: 'letter not on the rack' };
    pool.splice(i, 1);
  }
  return { ok: true };
}

// Longest dictionary word buildable from the rack (for hints).
export function bestHint(rack, used) {
  const counts = {};
  for (const ch of rack) counts[ch] = (counts[ch] || 0) + 1;
  let best = null;
  for (const w of DICTIONARY) {
    if (w.length > rack.length || used.has(w)) continue;
    const c = { ...counts };
    let ok = true;
    for (const ch of w) { if (!c[ch]) { ok = false; break; } c[ch]--; }
    if (ok && (!best || w.length > best.length)) best = w;
  }
  return best;
}
