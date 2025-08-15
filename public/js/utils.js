export const PRIVATE = Symbol('private');

export function clamp(x, min, max) { return Math.max(min, Math.min(max, x)); }

export function isValidName(name) {
  const rx = /^[\p{L}\d_]{2,16}$/u;
  return rx.test(String(name || ''));
}

export const delay = (ms) => new Promise(res => setTimeout(res, ms));

export class BestStore {
  constructor() { this.map = new Map(); this[PRIVATE] = { created: Date.now() }; }
  update(name, strokes) {
    const prev = this.map.get(name) ?? Infinity;
    if (strokes < prev) this.map.set(name, strokes);
    return this.map.get(name);
  }
  get(name) { return this.map.get(name) ?? null; }
  entries() { return [...this.map.entries()]; }
}
