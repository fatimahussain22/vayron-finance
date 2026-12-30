# The plan now: modules first (2026-12-30)

This part is the newest. The steps below it describe the tour, which has not changed.

- **First screen:** the nine modules as one connected map. Main lines first, the rest when a module is selected. Totals above it: cash in, cash out, bank.
- **Sales** is new: customers, quotations, contracts, work done, invoices, credit notes, sales report. Inflow collects the money.
- **Heads:** Sales 5, Inflow 6, Outflow 21, Payroll 5, Treasury 5, Control 1, Accounting 4, Admin 0, Attendance 0 = 47.
- **Connections:** 30. Clicking one shows what passes, an example, and buttons to open the modules.
- **Follow the money:** 7 journeys on the same map, with the record, its status, debit and credit, and the bank balance.
- **Parts:** 48, each with its own page. **Finance words:** clickable everywhere, and a page with search.
- **The CEO's file:** `deliverables/Vayron-Modules.html`, one file without the tour. Also as a zip.
- **GitHub:** public repository `fatimahussain22/vayron-finance`, with HANDOVER.md and `docs/Teammate-Guide.pdf`.
- **On hold:** the video and any public web link.
- **Known difference:** the tour was made before Sales existed, so its map and voice show eight modules, and there Inflow handles contracts and invoices.

# Step 2: chapters, pictures and arrows

Status: APPROVED on 2026-12-30, with the user's 8 changes included below.

- **Tour** = in the full tour, and can also be opened from Explore. **Explore only** = not in the tour.
- Every amount carries a "Sample figures" label. Assumed items carry an "Assumed" label.
- Event numbers are the rows of the sample month in the blueprint.

## Arrow types

| Arrow | Colour | Label |
|---|---|---|
| Cash in | Green, with a moving coin | "Cash in" |
| Cash out | Orange, with a moving coin | "Cash out" |
| Group money | Purple, with a moving coin | "Cash in" or "Cash out" |
| Records and approvals | Blue, with a moving dot | What is passed on, such as "Days worked" |

## Layer 1: the group

**Pictures (5):** Crescent Care tower (label: "Holding company, assumed"), Vayron office with the logo (the only one that opens), Company B, Company C, Company D (pale, label: "Placeholder").

**Arrows (4):** ownership lines from Crescent Care down to Vayron, Company B, Company C and Company D.

## Layer 2: inside Vayron

**Pictures: money (9)**
- Left, cash in: customers, outside investor
- Middle: the bank, with the balance beside it; Crescent Care above it
- Right, cash out: vendors and freelancers, employees, tax offices, petty cash box
- Bottom strip: cash in 1,398,000, cash out 169,535, left in the bank 1,228,465 (one picture)

**Pictures: modules (8)**
- Under the bank, left to right: Inflow, Treasury, Control, Admin
- Below that: Outflow, Payroll, Attendance
- Along the bottom: Accounting

**Cash arrows (8)**
1. Customers to bank (green)
2. Investor to bank (green)
3. Crescent Care to bank: loan (purple, "Cash in")
4. Bank to Crescent Care: service fee and loan repayment (purple, "Cash out")
5. Bank to vendors and freelancers (orange)
6. Bank to employees (orange)
7. Bank to tax offices (orange)
8. Bank to petty cash box (orange)

**Record arrows (12, blue)**
1. Admin to Attendance: employee record
2. Admin to Control: users and caps
3. Attendance to Payroll: days worked
4. Payroll to Control: amounts to pay
5. Outflow to Control: payments to approve
6. Control to Treasury: approved payments
7. Inflow to Treasury: money received
8. Bank to Treasury: balances and transactions, read-only (proposed)
9. Treasury to Accounting: bank movements
10. Inflow to Accounting: invoices, before cash moves
11. Outflow to Accounting: bills, before cash moves
12. Payroll to Accounting: payroll, before cash moves

This order lets all 20 arrows run without crossing. There is no direct Admin to Payroll arrow, because the blueprint says that link is indirect. Admin's other links ("records every module uses") are spoken, not drawn.

## Layer 3: on every flow

- Status strip along the top
- Debit and credit panel: both sides fill in together, with an "Equal" tick
- Bank balance beside it
- Approval row where a payment is made: maker, checker, signatory

## Full tour: 11 chapters (lengths are in SCRIPT.md, 8 minutes at most)

| # | Chapter | Layer | Events |
|---|---|---|---|
| 1 | Welcome: one company in a group | 1 | |
| 2 | Inside Vayron | 2 | |
| 3 | Heads: a label for every amount | 3 | |
| 4 | Money in: investor and loan | 3 | 1, 2 |
| 5 | Money in: a customer pays | 3 | 3, 4 |
| 6 | Money out: paying a bill | 3 | 5, 6, 7, 8 |
| 7 | Attendance and payroll | 3 | 9, 10, 11, 12 |
| 8 | Bigger amounts, higher signatory | 3 | 13, 14, 15 |
| 9 | Bank matching | 3 | 16 |
| 10 | The month in one view | 3 | all |
| 11 | The full map | 2 | |

In chapters 4 to 9, every recorded transaction shows its debit and credit filling in together, the names of the heads, and the bank balance.
The 10,000 service fee shows no signatory name, because the blueprint does not say if it is paid on the same day as the loan repayment.

### 1. Welcome: one company in a group
- Pictures: title card with logo and "Proposed design" label; the five Layer 1 pictures.
- Arrows: the 4 ownership lines. The camera then zooms into Vayron.

### 2. Inside Vayron
- Pictures: all Layer 2 pictures, one by one: cash in, bank, cash out, then the modules. The totals strip waits until chapter 10.
- Arrows, never all at once. One group at a time: (a) 3 cash in; (b) 5 cash out; (c) Admin to Attendance and Control; (d) Attendance to Payroll; (e) Payroll and Outflow to Control; (f) Control and bank to Treasury; (g) Inflow to Treasury; (h) the 4 arrows to Accounting.
- Voice: every module uses Admin's records. Only two Admin arrows are drawn.

### 3. Heads: a label for every amount
- Pictures: a tag being tied to an amount; five labelled cabinets (assets, liabilities, equity, income, expenses); a "47 heads" badge.
- Arrows: none. The cabinets light up one by one as they are named. The full list is in E1.
- Explains: head, asset, liability, equity, income, expense.

### 4. Money in: investor and loan
- Pictures: outside investor, Crescent Care, approved terms paper, bank, a "Must be paid back" tag on the loan, a "Not income" sign, debit and credit panel.
- Arrows: terms to investor; investor to bank (green); Crescent Care to bank (purple, "Cash in").
- Explains: debit, credit, share capital, loan. Bank: 1,200,000.

### 5. Money in: a customer pays
- Pictures: customer, contract, work being done, invoice of 206,000, receivable tray, tax held back slip of 8,000, bank, receipt matched to the invoice.
- Arrows: contract to work; work to invoice; invoice to customer; customer to bank (green, 198,000); customer to tax slip (8,000); bank to matched receipt; invoice to Accounting (blue), drawn BEFORE the customer pays.
- Explains: invoice, receivable, sales tax, tax held back. Bank: 1,398,000.

### 6. Money out: paying a bill
- Pictures: purchase order, service done tick, internet bill of 5,000, three papers compared, accounts officer (maker), finance manager (checker), CFO (signatory), bank, vendor, petty cash box.
- Arrows: order to compare; service done to compare; bill to compare; compare to maker; maker to checker; checker to signatory; signatory to bank; bank to vendor (orange); bank to petty cash box (orange); bill to Accounting (blue), drawn BEFORE approval and payment.
- Explains: payable, maker, checker, signatory, petty cash.
- One closing sentence covers the petty cash fill of 10,000 and the supplies of 1,500, so the balance never jumps without a reason. Bank: 1,383,000.

### 7. Attendance and payroll
- Pictures: employee, attendance calendar with a missing day, stop gate, supervisor, payroll sheet (90,000 to 84,000 to 82,593), HR (maker), finance manager (checker), CFO and CEO together, bank, EOBI office, tax office.
- Arrows: calendar to stop gate; stop gate back to supervisor (sent back); supervisor to payroll sheet (fixed); payroll sheet to HR; HR to checker; checker to CFO and CEO; CFO and CEO to bank; bank to employee (orange, 82,593); bank to tax and EOBI offices (orange, 3,442); payroll sheet to Accounting (blue), drawn BEFORE any cash moves.
- Explains: deductions, net pay, EOBI, SESSI (words only, no amount). Bank: 1,296,965.

### 8. Bigger amounts, higher signatory
- Pictures: tax office, Crescent Care, bank, loan repayment paper of 52,000, maker, checker, three approval steps: up to 50,000 CFO (example: internet bill 5,000); 50,001 to 500,000 CEO (example: loan repayment 52,000); above 500,000 both together (words only). The caps carry an "Assumed" label.
- Arrows: bank to tax office (orange, 6,000); bank to Crescent Care, service fee (purple, "Cash out", 10,000); repayment to maker; maker to checker; checker to CEO; bank to Crescent Care, repayment (purple, "Cash out", 52,000).
- Explains: service fee, mark-up. Bank: 1,228,965.

### 9. Bank matching
- Pictures: bank statement, Vayron's records, magnifier, matched ticks, bank charge of 500 lit up, new record.
- Arrows: statement to compare; records to compare; compare to the bank charge; bank charge to new record; new record to Vayron's records.
- Explains: bank statement, bank charge. Bank: 1,228,465.

### 10. The month in one view
- Pictures:
  - Cash in 1,398,000, split: investor 1,000,000; Crescent Care loan 200,000; customer 198,000.
  - Cash out 169,535, split: employee 82,593; Crescent Care 62,000; petty cash 10,000; tax offices 9,442; internet vendor 5,000; bank charge 500.
  - Income 200,000, less expenses 105,035, gives profit before income tax 94,965.
  - Bank 1,228,465 beside profit 94,965, with investor money and the loan lit up and marked "Not income".
  - Balance scale, and the trial balance filling to 1,350,000 on both sides.
- Arrows: accounting records to trial balance; trial balance to balance scale.
- Explains: profit, trial balance.

### 11. The full map
- Pictures: every Layer 2 picture, now with the totals strip, and a "Proposed design" label.
- Arrows: all 20. The tour stops here and every picture can be clicked.

## Explore only: 11 chapters

| # | Chapter | Pictures | Arrows |
|---|---|---|---|
| E1 | The 47 heads | Five labelled cabinets: assets, liabilities, equity, income, expenses in three drawers | None: the drawers open one by one |
| E2 | Admin | Admin desk, company record, employee record, users, caps list | Admin desk to each of the 4 records; employee record to Attendance; caps list to Control |
| E3 | When a customer payment is not simple | Credit note, part payment, advance, reminder, bad debt, foreign customer with foreign currency account | Wrong invoice to credit note; late invoice to reminder; reminder to bad debt; foreign customer to foreign currency account |
| E4 | Buying step by step | Purchase order, vendor, service done, bill, mismatch flag, vendor advance, payment run | Order to vendor; vendor to service done; service done to bill; mismatch back to vendor; matched bill to payment run |
| E5 | Petty cash and staff repayments (events 7, 8) | Bank, petty cash box, office supplies, employee, receipt | Bank to box (orange); box to supplies; employee to receipt; receipt to approval; bank to employee (orange, no amount) |
| E6 | Payment safety rules | Shield with four rules: no self-approval, bank details kept separate, cancel but never delete, daily total for each payee; payment status strip | Along the statuses: draft, checked, approved, sent to bank, matched; checked to rejected |
| E7 | Treasury | PKR account, foreign currency account, cash forecast, read-only bank connection | Between the two accounts, both ways (blue, "Neither cash in nor cash out"); bank to Treasury (read-only) |
| E8 | Bank matching: other results | Matched line, uncashed cheque waiting, senior person, days 3, 7 and 15, debit and credit mirror | Unmatched item to day 3, to day 7, to day 15, to senior person |
| E9 | Group balances | Crescent Care books, Vayron books, "Due from group", "Due to group", dividend (not paid in the sample month) | One event to both books; both balances to a "Cancel out" sign |
| E10 | Closing the month | Five steps ending in a lock; ageing equipment and bad debt as costs with no cash | Step to step (4). No cash arrows |
| E11 | Assumed or not decided | Board with two columns: assumed, not decided | None |

## What each module opens

| Module | Opens |
|---|---|
| Admin | E2 |
| Attendance | Chapter 7 (from the attendance step) |
| Payroll | Chapter 7 (from the salary step) |
| Inflow | Chapters 4 and 5, E3 |
| Outflow | Chapters 6 and 8, E4, E5 |
| Control | Chapters 8 and 9, E6, E8 |
| Treasury | E7 |
| Accounting | Chapters 3 and 10, E1, E9, E10 |

A module with more than one chapter shows a short list to pick from. E11 opens from the Explore screen.

# Step 5A: the detail behind the overview (replaced by "modules first" at the top)

Status: APPROVED on 2026-12-30. Text only, no voice.

- **All modules** (start screen and layer 2): 8 cards. Each opens a full page: what it does, parts, who uses it, steps, statuses, needs, passes on, rules, what can go wrong, heads, sample transactions. Previous and next module buttons.
- **All heads** (beside it): 47 heads in five groups, with search and a filter by main module. A head shows its meaning, group, main module, other modules that use it in the sample, whether cash moves, and its sample transactions.
- **Connections**: each of the 20 arrows in layer 2 opens what passes, between which two parts, and why.
- **Both sides panel**: one panel for every sample transaction, opened from module pages, All heads and the chapter list. Events 2, 14 and 15 switch to Crescent Care's books. Event 16 compares Vayron's books with the bank statement.
- Chapters 4 to 9 must use the same panel (`BothSides` in `src/sides.tsx`).
- Main modules: Inflow 11, Outflow 21, Payroll 5, Treasury 5, Control 1, Accounting 4, Admin 0, Attendance 0 = 47.
- The user's nine answers of 2026-12-30 replace every "To be confirmed" and carry an "Assumed" label.

# Step 5B: chapters 3 to 6

Status: APPROVED on 2026-12-30.

- Pictures on the left, the both sides panel on the right. The panel fills in with the voice. In the chapters the bank balance sits under debit and credit, because the panel is narrower.
- Status strip along the top of chapters 5 and 6. Chapter 6 has two scenes: the bill, then maker, checker, signatory and payment.
- Every cash amount says "Cash in" or "Cash out". The CFO limit is labelled "Assumed limit".

# Step 6: chapters 7 to 10 and Explore

Status: APPROVED on 2026-12-30.

- Chapter 7: a calendar of 30 days. One day was never marked, so a STOP gate closes, Payroll fades and the month goes back to the supervisor. The gate opens when the month is approved.
- Chapter 8: the three limits side by side, with the CEO's limit lit up for 52,000. The panel shows debit and credit for the sales tax and the service fee too.
- Chapter 9: the bank statement beside Vayron's books, all 11 bank movements, with the 500 missing and then added.
- Chapter 10: cash in and out, bank beside profit, trial balance and scale.
- E1 to E11 play like chapters, with "Text only" at the top.

# Step 7: voice for Explore and pictures, and the full test

Status: done on 2026-12-30.

- E1 to E11 have voice. Every picture with approved words (Part C) opens them, with a "Play voice" button, also inside the chapters.
- The debit and credit panel has a "?" button that explains it.

# On hold

The video and any public web link. Wait for the user to say so.
