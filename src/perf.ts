// PLANTED for TDL-210: loop shapes the performance rules must find. Do not fix them; the retest needs them.

/** Anything that can read a file by path (node:fs fits; an interface keeps the fixture free of @types/node). */
export interface FileStore {
  readFileSync(path: string): string;
}

// PLANTED PERF-1: a file read inside a for...of loop (expected rule: ts-file-io-in-loop).
export function loadAll(store: FileStore, paths: string[]): string[] {
  const result: string[] = [];
  for (const path of paths) {
    result.push(store.readFileSync(path));
  }
  return result;
}

// PLANTED PERF-6: three nested for loops with the counter declared in the loop, push inside
// (expected rules: ts-triple-for and ts-push-nested-loop).
export function triples(n: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < n; k++) {
        result.push(i * j * k);
      }
    }
  }
  return result;
}

// PLANTED mixed nesting: for...of inside for...of, push inside (expected rule: ts-push-nested-loop).
export function pairs(left: string[], right: string[]): string[] {
  const result: string[] = [];
  for (const l of left) {
    for (const r of right) {
      result.push(l + r);
    }
  }
  return result;
}
