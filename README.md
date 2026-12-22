# Stale data bug in a React filter: before and after

A small demo with invented data. It shows a common React bug and a focused fix.

**The bug:** pick "Overdue" while the slower "All" request is still running. The late answer replaces the filtered list, so "Overdue" is selected but every order is shown.

**The cause:** the effect saves every answer, whichever request it belongs to.

**The fix:** when the filter changes, answers to older requests are ignored. See `src/useOrders.before.ts` and `src/useOrders.ts`.

## Run it

```bash
npm install
npm run dev
```

Open `/?version=before` to see the bug and `/` for the fixed version. Click "Overdue" within a second of loading the page.

## Check it

```bash
npm test
npm run build
```

The tests repeat the bug on the old version, check the fix, and check that going back to "All" still works.

The server is simulated in `src/api.ts`, with fixed delays so the bug appears every time.
