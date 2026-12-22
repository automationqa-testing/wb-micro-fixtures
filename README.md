# ts-vitest1-npm--planted-clone

Branch `ts-vitest1-npm--planted-clone` of `automationqa-testing/wb-micro-fixtures`.

`ts-vitest1-npm` plus planted duplicates: one `.ts` clone pair and one `.tsx` clone pair.

## What is in it

- `src/report-a.ts` and `src/report-b.ts`: the same 18-line function body.
- `src/view-a.tsx` and `src/view-b.tsx`: the same 18-line function body (no JSX, so no React is needed).
- `package-lock.json` stays: it is what the old jscpd-ts command counted as TypeScript.

## Used by

TDL-209 (jscpd-ts reads only .ts/.tsx), TDL-347 (jscpd-ts stores real numbers, never the 0 % placeholder).

## Run the tests locally

```sh
npm ci            # installs from package-lock.json
npm test          # 7 passed, about 1 second
```

## Checks done when it was built

- Measured locally with jscpd 5.4.1, on a copy without node_modules:
  - dev options after TDL-209 (`--format typescript,tsx` + workspace-rooted ignores): formats tsx and typescript only, 204 lines, 2 clone pairs (report-a/report-b, view-a/view-b), 20.59 %.
  - old options (`--formats-exts typescript:ts,tsx --ignore node_modules,...`): formats json and typescript, 2,458 lines, 3 pairs, 2.56 %.
  - with node_modules present the old options also scanned node_modules (419,800 lines).
