// Це просто демонстрація TypeScript (не потрібна для запуску гри)
export const course: string = 'JS/TS fundamentals';
export let tries: number = 0;
export type Player = { name: string; best?: number };
export function format(p: Player): string {
  return p.best != null ? `${p.name}: ${p.best}` : p.name;
}
