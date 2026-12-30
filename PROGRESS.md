# Progress

## Where we are (2026-12-30)
- Steps 1 to 6: APPROVED. Step 7 (voice for everything, and the full test of the tour): done.
- **Modules first: BUILT.** The app opens on a connected map of nine modules.
- ON HOLD: the video and any public web link.

## What is done
- The map with 30 connections, module pages with clickable "Needs" and "Passes on", 48 part pages, 7 journeys, 61 finance words, and the totals above the map.
- Sales has 5 heads and Inflow 6. All 47 heads and all 16 transactions are the same as before.
- One part was added to the user's list: "Tax and group payments" in Outflow, because transactions 13, 14 and 15 need a home. "Caps in use" in Control is the cap when it is used; "Caps" in Admin is where it is kept.
- The CEO's file: `npm run offline` makes `deliverables/Vayron-Modules.html` and a zip.
- GitHub: public repository `fatimahussain22/vayron-finance`, with the logo in it. The guide for the teammate is `docs/Teammate-Guide.pdf`.

## What is left
- An accountant must check the meanings of the heads and finance words, and every tax, EOBI and SESSI rate.
- The video and any public web link are on hold.

## Known differences
- The tour was made before Sales existed. Its map and voice show eight modules, and there Inflow handles contracts and invoices. No new voice was recorded, as asked.
- The sample tax rates (3% and 4%) are left out of the screens on purpose, because no rate is confirmed.

## How it works
- Each page has its own address after the `#`: `#/module/sales`, `#/part/sales/invoices`, `#/link/sales-inflow`, `#/journey/sale/2`, `#/heads/Loans`, `#/words/journal`, `#/tour` (`src/nav.ts`).
- `src/shell.tsx` is the frame. `src/map-page.tsx` is the map, its panel and the journeys. `src/pages.tsx` has the module, part, heads and words pages. `src/sides.tsx` is the debit and credit panel, used everywhere.
- The facts: `src/data.ts`, `src/links.ts`, `src/parts.ts`, `src/words.ts`. `src/router.ts` draws the lines.
- The tour: `src/App.tsx`, `src/script.ts`, `src/explore.ts`, `src/map.tsx`, `src/flows*.tsx`, `src/player.ts`, `src/stage.ts`. It loads only when it is opened, and it is not in the offline file.
- Voice (only if the user asks): `node tools/voice/generate.mjs`. It remakes only changed sentences. "Record" as a verb needs its own sound: see `pronunciation` in `src/script.ts`.
- The tour must stay under 8 minutes.

## Checked facts
- All 16 transactions have equal debits and credits. Trial balance 1,350,000 on both sides. 47 heads.
- Cash in 1,398,000 (customer 198,000, investor 1,000,000, loan 200,000). Cash out 169,535 (Payroll 86,035, Outflow 83,000, bank charge 500). Bank 1,228,465.
