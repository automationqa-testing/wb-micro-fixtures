// PLANTED for TDL-165: a helper script outside every workspace member. stryker-ts must NOT mutate it.
export function seedRows(count: number): string[] {
  const rows: string[] = [];
  for (let i = 0; i < count; i += 1) {
    rows.push(`row-${i}`);
  }
  return rows;
}
