// Letterlark tuning: board size, letter economy, scoring and round rules.
export const VIEW = { width: 960, height: 600 };
export const RACK_SIZE = 9;
export const MIN_WORD = 3;
export const ROUND_SECONDS = 60;
export const TARGETS = [120, 220, 340, 480, 650];
export const HINT_COST = 15;
export const SHUFFLE_COST = 5;

// Scrabble-style letter values, kept small so short words stay fun.
export const LETTER_VALUE = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1,
  m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8,
  y: 4, z: 10,
};
// Draw weights: vowels are common, rare letters stay spicy.
export const LETTER_POOL = 'eeeeeeeeaaaaaaaaiiiiiioooooonnnnnrrrrrrttttttllllssssuuuuddddgggbbccmmppffhhvvwwyykjxqz';
// A friendly starter word bank the rack is seeded from, so every round
// guarantees at least one long findable word.
export const SEED_WORDS = [
  'garden', 'planet', 'rocket', 'silver', 'meadow', 'candle', 'harbor', 'pencil',
  'bridge', 'castle', 'dragon', 'forest', 'guitar', 'island', 'jungle', 'kitten',
  'lemon', 'mirror', 'nectar', 'orange', 'purple', 'quartz', 'ribbon', 'saddle',
  'temple', 'umbrella', 'valley', 'window', 'yellow', 'zephyr', 'breeze', 'cloudy',
  'dancer', 'ember', 'falcon', 'glacier', 'horizon', 'inkwell', 'jubilee', 'kayak',
];
