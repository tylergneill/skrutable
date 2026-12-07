// The compiled scheme maps (map_compiler.js) must give exactly the same
// output as the original cascade: each [from, to] pair replaced in turn with
// split/join over the whole text.
import { compileMap, cascadeReplace, splitIntoStages } from '../../src/map_compiler.js';
import { by_name } from '../../src/scheme_maps.js';

// Deterministic pseudo-random strings built from map keys and characters,
// so that keys collide with each other in all sorts of ways.
function makeFuzz(pairs, count, seed) {
  let s = seed;
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const pieces = [' ', '\n', '|', ...pairs.flatMap(([from, to]) => [from, to, ...from, ...to])];
  return Array.from({ length: count }, () =>
    Array.from({ length: 1 + Math.floor(rnd() * 12) }, () => pieces[Math.floor(rnd() * pieces.length)]).join(''));
}

describe('compileMap', () => {
  for (const [name, pairs] of Object.entries(by_name)) {
    test(`${name} matches the split/join cascade`, () => {
      const compiled = compileMap(pairs);
      for (const text of makeFuzz(pairs, 2000, name.length)) {
        expect(compiled.replace(text)).toBe(cascadeReplace(text, pairs));
      }
    });
  }

  test('order-dependent pairs land in separate stages', () => {
    // 'A' -> 'a' feeds 'ai' -> 'E', so they cannot share a stage
    expect(splitIntoStages([['A', 'a'], ['ai', 'E']]).length).toBe(2);
    // 'ṭh' before 'ṭ' is what longest-match does anyway: one stage
    expect(splitIntoStages([['ṭh', 'W'], ['ṭ', 'w']]).length).toBe(1);
    // 'ṭ' before 'ṭh' kills 'ṭh' in the cascade: two stages
    expect(splitIntoStages([['ṭ', 'w'], ['ṭh', 'W']]).length).toBe(2);
  });
});
