// PLANTED for TDL-209: view-a.tsx and view-b.tsx hold the same 18-line block (one .tsx clone pair). No JSX is used.

export interface Item {
  name: string;
  amount: number;
}

export function renderRowsA(entries: Item[]): string[] {
  const rows: string[] = [];
  let total = 0;
  for (const entry of entries) {
    if (entry.amount <= 0) {
      rows.push(`skipped ${entry.name}`);
      continue;
    }
    const rounded = Math.round(entry.amount * 100) / 100;
    total += rounded;
    const label = entry.name.trim().toUpperCase();
    const padded = label.padEnd(20, ".");
    rows.push(`${padded} ${rounded.toFixed(2)}`);
  }
  rows.push("-".repeat(28));
  rows.push(`TOTAL ${total.toFixed(2)}`);
  if (total > 1000) {
    rows.push("review: total above 1000");
  }
  return rows;
}
