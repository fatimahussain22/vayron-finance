# Vayron finance system: blueprint for the presentation

This file is the only source of facts and numbers for the presentation.

Updated on 2026-12-30: a Sales module (nine modules now), all connections, the parts of every module, and seven journeys. No sample amount has changed.

## 1. What this is

- A **proposed design** of how money comes into, moves through and leaves one company, Vayron. Nothing here is built yet.
- Vayron is a technology company that sells **services only**. It has no products and no stock.
- **Crescent Care is assumed to be the holding company.** Vayron is one of several sub-companies under it.
- Only Vayron can be opened. Company B, Company C and Company D are placeholders that show the structure.
- Leave out insurance claims, hospitals, policies and TPA work. The "Insurance" head only means cover Vayron buys for its own office.

## 2. The three layers

| Layer | What the viewer sees |
|---|---|
| 1. Group | Crescent Care at the top, Vayron and three placeholder companies below. Only Vayron opens. |
| 2. Vayron | The nine modules as one connected map. This is the first screen. Each one opens. |
| 3. Detail | One module, one of its parts, or one journey of the money, step by step, with debits and credits. |

The tour ("Watch the tour") still starts at the group. It was made before Sales was added, so its map and voice show eight modules, and there Inflow also covers contracts and invoices.

## 3. Who is involved

- **Inside Vayron:** employees, supervisor, HR, sales people (quotations and contracts, assumed), accounts officer (maker), finance manager (checker), CFO and CEO (signatories).
- **Outside:** customers, investors, Crescent Care, vendors and freelancers, the bank, tax offices (including EOBI, the old-age pension body, and SESSI, Sindh's social security body).

## 4. Modules and how they connect

| Module | What it does | Needs first | Passes on |
|---|---|---|---|
| Admin | Companies, employees, users, caps | Nothing | Records every other module uses |
| Attendance | Days worked, checked by a supervisor | Employee record | Days worked, to Payroll |
| Payroll | Works out salaries and deductions | Employee, salary, attendance | Amounts to pay, to Control |
| Outflow | Vendors, purchase orders, bills, advances, reimbursements, petty cash | Vendor, purchase order | Payments to approve, to Control |
| Sales | Customers, quotations, contracts, work done, invoices, credit notes, sales report | Customer | Approved invoice, to Inflow |
| Inflow | Money owed to us, reminders, receipts, customer advances, investor money, loans received | Approved invoice, investor or lender | Money received, to Treasury |
| Control | Maker, checker, signatory, caps, bank matching | Users and caps | Approved payments, to Treasury |
| Treasury | Bank accounts, transfers, cash forecast | Approved payments and receipts | Bank movements, to Accounting |
| Accounting | Heads, journals, ledger, trial balance, reports, monthly close | All of the above | Reports, to the CEO and CFO |

- The days worked reach Payroll through Attendance. Payroll reads the salary straight from Admin (assumed).
- Sales people prepare quotations and contracts (assumed). The accounts officer prepares invoices and the finance manager approves them (assumed).
- Every payment out passes through Control before Treasury. A bank charge is the only exception: the bank takes it by itself, and Control finds it.
- Bills, invoices and payroll reach Accounting **before** cash moves. That is how the company knows what it owes and what it is owed.

### All connections

| From | To | What passes |
|---|---|---|
| Admin | All modules | Companies, employees, users, caps |
| Sales | Inflow | Approved invoice to collect |
| Inflow | Sales | Paid, part paid or overdue |
| Sales | Accounting | Income and sales tax |
| Inflow | Treasury | Money received |
| Inflow | Accounting | Customer debt cleared |
| Attendance | Payroll | Days worked |
| Payroll | Attendance | Missing days sent back |
| Payroll | Control | Salaries, tax and EOBI to approve |
| Payroll | Accounting | Salary cost and amounts owed |
| Outflow | Control | Payments to approve |
| Outflow | Accounting | Bills and costs |
| Control | Payroll and Outflow | Approved or rejected |
| Control | Treasury | Approved payments |
| Treasury | Control | Bank statement to match |
| Control | Accounting | Missing items found, such as a bank charge |
| Treasury | Accounting | Every bank movement |
| Sales, Inflow, Outflow, Payroll | Treasury | Expected money for the cash forecast |
| Accounting | CEO and CFO | Reports |

## 5. Heads

A head is a label for a type of money. There are 47 heads in five groups: assets, liabilities, equity, income and expenses. Expenses are split into three parts.

| Group | Heads |
|---|---|
| Assets | Bank (PKR), Bank (foreign currency), Petty cash, Receivable, Work done, not billed, Vendor advances, Staff advances, Prepaid expenses, Tax withheld by customers, Equipment for own use, Due from group |
| Liabilities | Payable, Salaries payable, Payroll tax and EOBI payable, Sales tax payable, Customer advances, Loans, Due to group |
| Equity | Share capital, Retained profit, Dividends paid |
| Income | Project fees, Support fees, Services to group, Bank profit, Exchange gain |
| Expenses: delivering the work | Technical staff salaries, Hosting, Software tools, Freelancers |
| Expenses: running the company | Office staff salaries, Employer EOBI and SESSI, Rent, Utilities and internet, Marketing, Travel, Professional fees, Office supplies, Repairs, Insurance, Service fee to group |
| Expenses: other | Bank charges, Mark-up on loans, Exchange loss, Depreciation, Bad debts, Income tax |

Main module of each head: Outflow 21, Inflow 6, Sales 5, Payroll 5, Treasury 5, Accounting 4, Control 1. Total 47.

- Sales: Project fees, Support fees, Services to group, Work done not billed, Sales tax payable.
- Inflow: Receivable, Tax withheld by customers, Customer advances, Share capital, Loans, Due from group.
- Cash in and cash out are **directions**, not types of head. A loan brings cash in but is not income, because it must be paid back.
- Investor money raises the bank balance but is not income.
- Depreciation (equipment losing value) and bad debts (customers who never pay) are costs with no cash movement. Do not animate cash for them.
- Moving money between Vayron's own accounts is neither cash in nor cash out.

## 6. The flows

### 6.1 Money in from a customer
1. Sales: a quotation, then a contract agreed with the customer.
2. Sales: work done. Until it is billed it sits in "Work done, not billed".
3. Sales: invoice prepared and approved. Receivable goes up. The approved invoice goes to Inflow.
4. Inflow: reminder sent if payment is late.
5. Inflow: customer pays. A local customer may hold back income tax, so the bank receives less than the invoice.
6. Inflow: receipt matched to the invoice. Receivable goes down, and Sales sees that the invoice is paid.

Statuses: ready to bill, waiting for approval, billed, partly paid, paid, overdue.
Problems: a wrong invoice is corrected with a credit note; part payment leaves a balance; an advance is owed as work until it is earned; a customer who never pays becomes a bad debt.
Foreign customers are assumed possible. They pay into the foreign currency account, and a change in the exchange rate creates a gain or a loss.

### 6.2 Money in from investors and the group
1. Terms agreed and approval recorded.
2. Money received in the bank.
3. Recorded as share capital (investment) or as a loan. Never as sales.

### 6.3 Paying a vendor
1. Purchase order raised and approved. It is only a promise to buy, so nothing enters the books.
2. Service confirmed as done.
3. Bill received.
4. Order, confirmation and bill compared. All three must agree.
5. Payment approved: maker, checker, signatory.
6. Payment run pays all approved bills together, by bank transfer or cheque.
7. Matched to the bank statement.

Bill statuses: received, matched, approved, paid. Problems: a mismatch goes back to be settled; a vendor advance is not a cost until the bill arrives.

### 6.4 Petty cash and staff reimbursements
- Petty cash is a small box with a fixed amount, refilled from the bank as it is spent. Filling it is not an expense. Spending from it is.
- A reimbursement repays an employee who paid from their own pocket. It needs a receipt and approval.

### 6.5 Payroll
1. Attendance marked each day.
2. Supervisor approves the month. **A missing day stops payroll and sends it back.**
3. Payroll works out salary, less unpaid absences.
4. Deductions taken off. The result is net pay.
5. The run is approved: HR is the maker, finance is the checker, CFO and CEO sign.
6. Salaries paid. Tax and EOBI paid separately.
7. Matched to the bank statement.

Payroll statuses: draft, attendance checked, calculated, approved, paid.
Sample: salary 90,000 for 30 days, 2 unpaid absences, gives 84,000. Less EOBI 407 and an assumed income tax of 1,000, net pay is 82,593.

### 6.6 Money to the group
- Service fee to Crescent Care for shared support: an expense.
- Loan repayment: reduces what is owed. The mark-up on it is an expense.
- Dividend: a share of profit. Not paid in the sample month.
- Both companies record the same event. One shows "due from group", the other "due to group", and the two cancel out when the group is added up.

### 6.7 Bank matching
1. Bank statement brought in.
2. Each line compared with Vayron's records.
3. Result: matched; missing in our books (such as a bank charge, so a record is added); or missing at the bank (such as a cheque not yet cashed, so it waits).
4. Unmatched items are raised to a senior person after 3, 7 and 15 days.

A deposit is a debit in Vayron's books but a credit on the bank's statement, because the bank owes that money to Vayron.

### 6.8 Monthly close
Match the bank, record missing costs, check group balances, review the trial balance, then lock the month.

## 7. Controls

- No one approves a payment they entered.
- No one can change a vendor's bank details and also approve the payment.
- Records are cancelled with a reason, never deleted.
- The cap applies to the day's total for each payee, so a large payment cannot be split.

| Payment (PKR, assumed caps) | Checker | Signatory |
|---|---|---|
| Up to 50,000 | Finance manager | CFO |
| 50,001 to 500,000 | Finance manager | CEO |
| Above 500,000 | Finance manager | CFO and CEO together |

Payroll runs are always signed by the CFO and CEO together, whatever the amount.
Payment statuses: draft, checked, approved, sent to bank, matched, rejected.

## 8. One sample month

All figures are invented, in PKR. Every flow in the presentation uses these events, so the numbers agree in all three layers.

| # | Event | Module | Debit | Credit | Bank after |
|---|---|---|---|---|---|
| 1 | Investor puts in money | Inflow | Bank (PKR) 1,000,000 | Share capital 1,000,000 | 1,000,000 |
| 2 | Crescent Care lends money | Inflow | Bank (PKR) 200,000 | Loans 200,000 | 1,200,000 |
| 3 | Invoice sent to a local customer | Sales | Receivable 206,000 | Project fees 200,000; Sales tax payable 6,000 | 1,200,000 |
| 4 | Customer pays, after holding back income tax | Inflow | Bank (PKR) 198,000; Tax withheld by customers 8,000 | Receivable 206,000 | 1,398,000 |
| 5 | Internet bill received | Outflow | Utilities and internet 5,000 | Payable 5,000 | 1,398,000 |
| 6 | Internet bill paid | Outflow | Payable 5,000 | Bank (PKR) 5,000 | 1,393,000 |
| 7 | Petty cash box filled | Outflow | Petty cash 10,000 | Bank (PKR) 10,000 | 1,383,000 |
| 8 | Office supplies bought from petty cash | Outflow | Office supplies 1,500 | Petty cash 1,500 | 1,383,000 |
| 9 | Payroll approved | Payroll | Technical staff salaries 84,000 | Salaries payable 82,593; Payroll tax and EOBI payable 1,407 | 1,383,000 |
| 10 | Employer's EOBI share recorded | Payroll | Employer EOBI and SESSI 2,035 | Payroll tax and EOBI payable 2,035 | 1,383,000 |
| 11 | Net salary paid | Payroll | Salaries payable 82,593 | Bank (PKR) 82,593 | 1,300,407 |
| 12 | Payroll tax and EOBI paid | Payroll | Payroll tax and EOBI payable 3,442 | Bank (PKR) 3,442 | 1,296,965 |
| 13 | Sales tax paid | Outflow | Sales tax payable 6,000 | Bank (PKR) 6,000 | 1,290,965 |
| 14 | Service fee paid to Crescent Care | Outflow | Service fee to group 10,000 | Bank (PKR) 10,000 | 1,280,965 |
| 15 | Part of the loan repaid, with mark-up | Outflow | Loans 50,000; Mark-up on loans 2,000 | Bank (PKR) 52,000 | 1,228,965 |
| 16 | Bank charge found during bank matching | Control | Bank charges 500 | Bank (PKR) 500 | 1,228,465 |

- Cash in came from: customer 198,000, investor 1,000,000, loan 200,000.
- Cash out went to: Payroll 86,035, Outflow 83,000, bank charge 500.
- Cash in: **1,398,000**. Cash out: **169,535**. Left in the bank: **1,228,465**.
- Income: **200,000**. Expenses: **105,035**. Profit: **94,965**.
- Cash in is far more than income, because it includes investor money and a loan.

### Trial balance at the end

| Head | Debit | Credit |
|---|---|---|
| Bank (PKR) | 1,228,465 |  |
| Petty cash | 8,500 |  |
| Tax withheld by customers | 8,000 |  |
| Loans |  | 150,000 |
| Share capital |  | 1,000,000 |
| Project fees |  | 200,000 |
| Technical staff salaries | 84,000 |  |
| Employer EOBI and SESSI | 2,035 |  |
| Utilities and internet | 5,000 |  |
| Office supplies | 1,500 |  |
| Service fee to group | 10,000 |  |
| Bank charges | 500 |  |
| Mark-up on loans | 2,000 |  |
| **Total** | **1,350,000** | **1,350,000** |

Each transaction has equal debits and credits, and so does the whole trial balance. The bank head alone does not: the difference between its two sides is the money left.

## 9. Assumed or not known yet

| Point | Status |
|---|---|
| Crescent Care is the holding company | Assumed |
| Caps and role names | Assumed |
| Foreign customers | Assumed |
| Names of the other sub-companies | Not known, placeholders used |
| Tax, EOBI and SESSI rates | Need an accountant. The sample uses 3% sales tax, 4% tax held back on the fee, and EOBI of 407 and 2,035. Do not show rates as confirmed |
| Bank connection | Proposed as read-only first: it shows balances and transactions and cannot pay |
| Which bank, and the technology to build with | Not decided |

## 10. Parts of each module

Every part has its own page: what it is, why it is needed, an example, the details it stores, who uses it, what comes before and after, its heads and its sample transactions. The texts are in `src/parts.ts`.

| Module | Parts |
|---|---|
| Admin | Companies, Employees, Users and roles, Caps |
| Attendance | Daily marking, Missing days, Supervisor approval |
| Payroll | Pay runs, Deductions, Payslips, Tax and EOBI payments |
| Sales | Customers, Quotations, Contracts, Work done, Invoices, Credit notes, Sales report |
| Inflow | Money owed to us, Reminders, Receipts, Customer advances, Investor money, Loans received |
| Outflow | Vendors, Purchase orders, Service confirmation, Bills, Payment runs, Vendor advances, Staff repayments, Petty cash, Tax and group payments |
| Control | Approvals, Caps in use, Bank matching, Unmatched items, History of changes |
| Treasury | Bank accounts, Transfers, Daily balances, Cash forecast |
| Accounting | Heads, Journals, Ledger, Trial balance, Reports, Monthly close |

- Journal: the diary entry of one transaction. It lists the heads used, the debit and the credit, and both sides must be equal. Every other report is built from journals.
- Ledger: all the journal entries of one head, in date order, with its balance.
- Where there is no sample amount, the page shows the empty form and says "No sample amount".

## 11. Follow the money

| Journey | Transactions | Path |
|---|---|---|
| A sale | 3, 4 and 13 | Sales, Accounting, Inflow, Treasury. Then the sales tax: Outflow, Control, Treasury, Accounting |
| A purchase | 5 and 6 | Outflow, Accounting, Control, Treasury, Accounting |
| A salary | 9 to 12 | Payroll, Attendance, Payroll, Control, Accounting, Treasury, Accounting |
| Investor and loan | 1 and 2 | Inflow, Treasury, Accounting |
| Petty cash | 7 and 8 | Outflow, Control, Treasury, Accounting |
| Money to Crescent Care | 14 and 15 | Outflow, Control, Treasury, Accounting |
| A bank charge | 16 | Treasury, Control, Accounting |
