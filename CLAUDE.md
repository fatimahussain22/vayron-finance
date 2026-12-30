# Vayron financial flow presentation: rules

Read this file and PROGRESS.md at the start of every session. Update PROGRESS.md after each step.

## What it is
- A clickable presentation (with a voice tour behind a small link) of the FINANCIAL FLOW of one company, Vayron: how money comes in, moves through, goes out, and how it connects.
- **The main screen is the connected map of nine modules**. The tour and Explore are unchanged behind "Watch the tour". Work on the modules unless asked for the tour.
- New here? Read HANDOVER.md: it says which file to change for what.
- `docs/vayron-finance-blueprint.md` is the only source of facts and numbers, plus the user's answers (kept in PROGRESS.md).

## Limits
- A proposed design, not a working system. Say so at the start and the end.
- Finance only: no insurance claims, hospitals, policies or TPA work. Vayron sells services: no products or stock. Do not invent a tech stack.
- Keep finance system screenshots out of this project: they hold claims and names.
- GitHub: the PUBLIC repository `fatimahussain22/vayron-finance` (the user approved public on 2026-12-30). Everyone can read it. The video and any public web link to the presentation are ON HOLD.
- Never commit `node_modules`, passwords, personal emails, real customer data, WhatsApp images or finance system screenshots.

## The modules (the main screen)
- Nine: Admin, Attendance, Payroll, Sales, Inflow, Outflow, Control, Treasury, Accounting. CEO and CFO are on the map as readers of the reports.
- Heads stay 47: Outflow 21, Inflow 6, Sales 5, Payroll 5, Treasury 5, Accounting 4, Control 1.
- `src/links.ts`: 30 connections and 7 journeys. The map draws its own lines (`src/router.ts`); they never cross.
- Every payment out goes through Control before Treasury. Every part, connection, head and finance word is clickable, and no link leads nowhere.
- Meanings of finance words are the user's own words: do not reword them. Text ending in `[Assumed]` shows an "Assumed" label.
- No sample amount: show the empty form and say "No sample amount". Do not invent amounts, and do not record new voice.
- It must be readable at 1920x1080, 1280x720 and on a phone 390px wide.
- After a change: `npm run build` must pass. To renew the CEO's file: `npm run offline`.

## Look
- The logo is `public/vayron-logo.png`. Without it the name is written in letters.
- White background, blue theme: main #1f4e8c, second #2f6fc0, panels #f3f7fc and #e8f0fa, borders #cddcef, text #1c2733. No dark theme.
- One extra colour each for cash in, cash out and group money, always with a label too.
- Original light isometric illustrations, not plain boxes. No brand logos except the user's.

## Three layers (the tour)
1. Crescent Care (holding company) with Vayron and Companies B, C, D under it. ONLY Vayron is clickable.
2. Inside Vayron: cash in, bank, cash out, and the modules with their connections.
3. One flow step by step, with its sample transaction, approvals, debit and credit.
- Show a path such as "Crescent Care > Vayron > Payroll" for going back. Zoom in and out.

## Must be clear
- Debit and credit fill in together and are equal; the bank balance updates beside them.
- The trial balance at the end has equal totals.
- Missing attendance stops payroll.
- A payment passes maker, checker and signatory; bigger amounts need a higher signatory.
- Investor money and loans raise the bank balance but are not income.
- Bank matching finds a bank charge and adds it.

## Behaviour
- Parts appear one by one, arrows draw with a moving dot, pictures appear as their word is spoken, the camera moves to the part being explained. No crossing arrows.
- The tour's start screen: "Play full tour" or "Explore". The tour ends on the full map.
- Clicking a picture opens a short explanation with voice.
- Controls: play/pause, previous/next, chapters, speed, mute, captions, full screen.
- The tour is readable at 1920x1080 and 1280x720. No text under 16px, nothing overlapping.

## Voice
- Kokoro, voice af_heart, one audio file per sentence in public/narration/, matching the captions. Spell abbreviations letter by letter.
- Ask the user how to say "Vayron" and get one test clip approved before making the rest.
- Plain words for senior, non-technical viewers. Explain each finance word once.

## Accuracy
- Use only the blueprint and the user's answers. Never guess. Label amounts "Sample figures" and show assumed items as assumed. Never present tax rates as confirmed.

## Steps
- Steps 1 to 7 are done, and so is the modules version. See PROGRESS.md.
- ON HOLD: the video, and any public web link. Do not start them until the user says so.

## Talking to the user
- Easy words, step by step, with bullet points.

## The user's answers (step 1, 2026-12-30)
- Title: "Vayron: How Our Money Flows".
- Audience: senior, non-technical people. Presented live; may be sent to them afterwards.
- Full tour: 7 to 8 minutes, main story only. Extra detail goes in Explore.
- "Vayron" is said "WAY-ron" (first part like "way"). Keep the spelling "Vayron" on screen and in captions; change only the audio.
- EOBI and SESSI: the voice spells both letter by letter. The first time each comes up, explain it: EOBI is the government pension scheme; SESSI is Sindh's scheme for workers' medical care and injury.
- The 1,000,000 comes from an outside investor, not Crescent Care.
- Payroll tax and EOBI (3,442) are part of the payroll run: CFO and CEO sign together.
- Colours: green = cash in, orange = cash out, purple = group money, always with a label. The Crescent Care loan is purple with a "Cash in" label.
- Say "Profit before income tax" (94,965).
- Do not invent amounts. Foreign customers, credit notes, bad debts, uncashed cheques and SESSI are explained in words only.
- Higher signatory example: internet bill 5,000 signed by the CFO; loan repayment 52,000 signed by the CEO. Above 500,000: the rule in words only.
- Video tools: ask before downloading anything.

## Step 5A rules (detail pages, given by the user on 2026-12-30)
- Keep the overview simple. The detail opens only when clicked.
- Use only the blueprint, the user's lists and the sample numbers. If a detail is missing, ask; show "To be confirmed". Where there is no sample amount, say "No sample amount".
- The detail pages are text only.
- No text under 16px and nothing overlapping, at 1280x720 and 1920x1080.
- The 47 heads must each appear once. The both sides panel must look the same everywhere, including the chapters.

## The user's answers (after step 5A, 2026-12-30): all assumptions, shown as "Assumed"
- Admin: HR keeps employee records, a system administrator keeps users and roles; caps change only with the CEO's approval. Treasury: finance manager and CFO. Accounting: accounts officer prepares, finance manager reviews, CFO signs the monthly close.
- Accounts officer prepares invoices, finance manager approves. The person who asked for a service confirms it was done, never the accounts officer.
- Statuses. Admin records: active, inactive. Attendance month: open, days missing, sent for approval, approved, locked. Treasury transfers: draft, approved, completed. Journals: posted or reversed. Months: open, under review, closed.
- History keeps who, when, old value, new value and reason.
- Unmatched bank items: finance manager after 3 days, CFO after 7, CEO after 15.
- Reports, monthly, quarterly and yearly: cash in and out by head, profit and loss, what we own and owe, trial balance, sales, expenses, unpaid customer invoices, unpaid vendor bills, payroll summary, bank matching.
- Salary is on the employee record in Admin. Only HR, the finance manager, the CFO and the CEO can see it.
- What can go wrong in Admin: duplicate employee or vendor, a leaver still active, a wrong salary, a user with too much access, a cap changed without approval.
- Crescent Care uses the same heads. In its books only: "Mark-up income" (2,000) and "Service fee income" (10,000). They are not among Vayron's 47.

## The user's answers (step 6, 2026-12-30)
- Every head meaning is labelled "To be checked by an accountant".
- Payroll reads the salary straight from Admin. Do NOT add an arrow for it. Say it on the Admin and Payroll pages, with "supervisors never see salaries".
- Parts B and C were approved on 2026-12-30 with 6 changes, and everything is recorded.
- A loan between Vayron and Crescent Care is shown under the loans head in both books, never under "Due from group" or "Due to group".
- Sales people prepare quotations and contracts. The accounts officer prepares invoices and the finance manager approves them. Both assumed.
