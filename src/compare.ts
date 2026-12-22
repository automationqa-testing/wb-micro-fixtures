// PLANTED for TDL-208. Do not "fix" this file: the scan must report two lines here.

export function sameId(id: number, raw: string): boolean {
  return id == Number(raw); // planted: loose equality -> eqeqeq
}

export function parseLoose(raw: string): unknown {
  const value: any = JSON.parse(raw); // planted: explicit any -> @typescript-eslint/no-explicit-any
  return value;
}

export function isMissing(value: unknown): boolean {
  return value == null; // allowed: "== null" is not reported (eqeqeq "smart")
}
