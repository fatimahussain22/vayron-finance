# Handover: Vayron, How Our Money Flows

Welcome! This page tells you everything you need to open this project and change it. For the first set-up, step by step, read [docs/Teammate-Guide.pdf](docs/Teammate-Guide.pdf).

## What this is

- A clickable presentation for our CEO. It shows how money comes into, moves through and leaves one company, Vayron.
- It is a **proposed design**, not a working system. All amounts are **sample figures**.
- The first screen is a map of nine connected modules. Click a module, a line, a part, a head or a finance word to learn more.
- "Follow the money" shows seven journeys, such as a sale or a salary, step by step.
- There is also an older tour with voice, behind the small "Watch the tour" link. It has not been changed.

## How to get it (first time)

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) (the LTS version), [VS Code](https://code.visualstudio.com) and the Claude Code extension in VS Code. The repository is public, so you do not need an invitation to download it. To send changes back, Fatima must invite your GitHub account first.

1. Open a terminal in the folder where you keep your work.
2. Run: `git clone https://github.com/fatimahussain22/vayron-finance.git`

## How to open it

- **Windows:** double-click `Open presentation.bat`. The first time, it installs what is needed, so you need the internet. If it is already running, it only opens the browser.
- **Mac or Linux:** in the folder, run `npm install` once, then `npm run dev`.
- The address is http://localhost:5190. When you save a change, the page updates by itself.

## Where to change things

| To change | Open this file |
|---|---|
| A connection between modules, or its example | `src/links.ts`, the list `links`. The map draws the line by itself |
| A money journey | `src/links.ts`, the list `journeys` |
| A part of a module (what it is, why, example, fields) | `src/parts.ts` |
| A module: its text, users, steps, statuses, rules | `src/data.ts`, the list `modules` |
| A head, its meaning or its module | `src/data.ts`, the list `heads` |
| The sample numbers | `src/data.ts`, the list `raw` (16 transactions). Bank balances and the trial balance are worked out from it |
| A finance word and its meaning | `src/words.ts` |
| Where each module sits on the map | `src/router.ts`, `wide` (computer) and `phone` |
| Colours and sizes | `src/index.css` and `src/theme.ts` |
| The look of the map, or of the pages | `src/map-page.tsx`, `src/pages.tsx` |

Good to know:

- **If you change a sample number,** the same number may also be written in sentences. Search for it in `src/data.ts`, `src/parts.ts`, `src/links.ts` and `src/pages.tsx`. The tour says some numbers aloud, and its voice will not change.
- **If you add a module,** add it to `src/data.ts` (`ModuleId`, `moduleOrder`, `moduleName`, `modules`), `src/parts.ts`, `src/links.ts`, both places in `src/router.ts`, its picture in `src/art.tsx` and `src/bits.tsx`, and its short text in `src/map-page.tsx`. Claude Code can do this for you.
- **If you change a fact,** also change `docs/vayron-finance-blueprint.md`. It is the one source of facts.
- Every debit must equal its credit, and there must be 47 heads, unless Fatima decides otherwise.

## How to make the CEO's file again

1. In the folder, run `npm run offline`. If Windows says that running scripts is disabled, type `npm.cmd` in place of `npm`.
2. Your new files are `deliverables/Vayron-Modules.html` and `deliverables/Vayron-Modules.zip`.
3. The file opens with a double-click, without internet. It does not have the tour in it.

The `deliverables` folder is not on GitHub. Send the new file to Fatima yourself.

## How to save your work to GitHub

1. Run `npm run build`. It must finish without an error.
2. Ask Claude Code: "Commit my changes and push them to GitHub." Or run `git add -A`, `git commit -m "what you changed"` and `git push`.
3. Tell Fatima. Fatima gets your changes with `git pull`.
4. Before you start work each time, run `git pull`.

Everyone can see this project. Never add passwords, personal emails, real customer data or pictures of the real finance system.

## What is assumed

These are not confirmed. They show an "Assumed" label on screen:

- Crescent Care is the holding company.
- The caps (50,000 and 500,000) and who signs.
- Who prepares quotations, contracts and invoices, and who approves them.
- Foreign customers.
- Who looks after Admin, Treasury and Accounting, and some statuses.

The meanings of heads and finance words must be checked by an accountant. So must every tax, EOBI and SESSI rate.

## What is left

- An accountant must check the meanings and the rates.
- The tour was made before Sales was added. Its map and voice still show eight modules, and there Inflow handles contracts and invoices.
- On hold, please do not start them: the video, and any public web link.
- The test scripts are not in this repository. Fatima has them.

## Your first message to Claude Code

Open Claude Code in the `vayron-finance` folder and paste this:

> Read CLAUDE.md, HANDOVER.md, PROGRESS.md and docs/vayron-finance-blueprint.md. Then tell me in easy words what this project is, open it at localhost:5190, and list the files I would change for text, numbers, heads, modules and connections. Do not change anything yet. Ask me what I want to change first.
