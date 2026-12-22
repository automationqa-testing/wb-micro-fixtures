// PLANTED for TDL-139. The root tsconfig.json only points to tsconfig.lib.json,
// so the tools must follow the reference to see this file.

// planted type error (tsc): a string assigned to a number -> TS2322
export const reportVersion: number = "1.0";

// planted unused export (ts-prune): nothing imports unusedHelper
export function unusedHelper(): string {
  return "never imported";
}

// planted lint items: the same string 3 times (sonarjs/no-duplicate-string),
// a RegExp built from input (security/detect-non-literal-regexp)
export function describeTotals(kind: string): string[] {
  const lines = ["planted repeated text", "planted repeated text", "planted repeated text"];
  const matcher = new RegExp(kind);
  return lines.filter((line) => matcher.test(line));
}
