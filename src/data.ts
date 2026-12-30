// The facts behind the detail pages: heads, sample transactions, modules and connections.
// Everything comes from docs/vayron-finance-blueprint.md and the user's lists.
// A text ending in [Assumed] is the user's own assumption (2026-12-30), not in the blueprint. Never fill a gap by guessing: ask the user.
// Checked by tools/check-data.mjs. Keep this file free of imports.

export type ModuleId = 'admin' | 'attendance' | 'payroll' | 'sales' | 'inflow' | 'outflow' | 'control' | 'treasury' | 'accounting'
export const moduleOrder: ModuleId[] = ['admin', 'attendance', 'payroll', 'sales', 'inflow', 'outflow', 'control', 'treasury', 'accounting']
export const moduleName: Record<ModuleId, string> = { admin: 'Admin', attendance: 'Attendance', payroll: 'Payroll', sales: 'Sales', inflow: 'Inflow', outflow: 'Outflow', control: 'Control', treasury: 'Treasury', accounting: 'Accounting' }

// ---- heads

export const groups = ['Assets', 'Liabilities', 'Equity', 'Income', 'Expenses'] as const
export type Group = (typeof groups)[number]
export const groupMeaning: Record<Group, string> = { Assets: 'What Vayron owns or is owed', Liabilities: 'What Vayron owes', Equity: "The owners' share", Income: 'What Vayron earns', Expenses: "Vayron's costs" }
export const expenseParts = ['Delivering the work', 'Running the company', 'Other'] as const
/** Does cash move? `later` means the head is recorded first and cash moves when it is paid. */
export type Cash = 'yes' | 'later' | 'no' | 'rate'
export const cashWord: Record<Cash, string> = { yes: 'Yes, cash moves', later: 'Not at first. Cash moves later', no: 'No cash moves', rate: 'No, not by itself. It changes what foreign money is worth in rupees.' }
/** Shown with every head meaning, because the blueprint does not define them. */
export const toCheck = 'To be checked by an accountant'
export type Head = { name: string; group: Group; part?: (typeof expenseParts)[number]; module: ModuleId; cash: Cash; meaning: string; note?: string }
const h = (name: string, group: Group, module: ModuleId, cash: Cash, meaning: string, note?: string): Head => ({ name, group, module, cash, meaning, note })
const e = (part: Head['part'], name: string, module: ModuleId, cash: Cash, meaning: string, note?: string): Head => ({ name, group: 'Expenses', part, module, cash, meaning, note })

const D = 'Delivering the work', R = 'Running the company', O = 'Other'
const whenPaid = 'The cost is recorded when the bill arrives. Cash moves when the bill is paid.'
export const heads: Head[] = [
  h('Bank (PKR)', 'Assets', 'treasury', 'yes', "Money in Vayron's rupee bank account."),
  h('Bank (foreign currency)', 'Assets', 'treasury', 'yes', 'Money in the account that foreign customers pay into.', 'Foreign customers are assumed.'),
  h('Petty cash', 'Assets', 'outflow', 'yes', 'A small box of cash for small costs.', 'Filling the box is not an expense. Spending from it is usually an expense.'),
  h('Receivable', 'Assets', 'inflow', 'later', 'Money customers owe Vayron for invoices already sent.', 'It goes up when an invoice is approved, and down when the customer pays.'),
  h('Work done, not billed', 'Assets', 'sales', 'later', 'Work that is finished but not yet on an invoice.'),
  h('Vendor advances', 'Assets', 'outflow', 'yes', 'Money paid to a vendor before the bill arrives.', 'It is not a cost until the bill arrives.'),
  h('Staff advances', 'Assets', 'outflow', 'yes', 'Money given to an employee early.', 'It is paid back or taken from their salary later.'),
  h('Prepaid expenses', 'Assets', 'outflow', 'yes', 'A cost paid now for a later time.'),
  h('Tax withheld by customers', 'Assets', 'inflow', 'no', 'Income tax that a customer held back from a payment.', 'This part never reaches the bank, so the bank receives less than the invoice. Vayron can use it to reduce its own income tax, so it is an asset.'),
  h('Equipment for own use', 'Assets', 'outflow', 'yes', 'Equipment Vayron buys to use itself, not to sell.'),
  h('Due from group', 'Assets', 'inflow', 'later', 'Money another company in the group owes Vayron.', 'The other company shows the same amount as "Due to group".'),

  h('Payable', 'Liabilities', 'outflow', 'later', 'Bills Vayron has received but not yet paid.'),
  h('Salaries payable', 'Liabilities', 'payroll', 'later', 'Net pay that is approved but not yet paid to employees.'),
  h('Payroll tax and EOBI payable', 'Liabilities', 'payroll', 'later', 'Payroll tax and EOBI that Vayron still has to pay.', 'EOBI is the government pension scheme. SESSI would also sit here.'),
  h('Sales tax payable', 'Liabilities', 'sales', 'later', 'Sales tax collected for the government and not yet paid to it.'),
  h('Customer advances', 'Liabilities', 'inflow', 'yes', 'Money a customer paid early. Vayron owes the work until it is done.'),
  h('Loans', 'Liabilities', 'inflow', 'yes', 'Borrowed money that must be paid back.', 'A loan raises the bank balance, but it is not income.'),
  h('Due to group', 'Liabilities', 'outflow', 'later', 'Money Vayron owes another company in the group.', 'The other company shows the same amount as "Due from group".'),

  h('Share capital', 'Equity', 'inflow', 'yes', 'Money owners put into the company.', 'It raises the bank balance, but it is not income.'),
  h('Retained profit', 'Equity', 'accounting', 'no', 'Profit kept in the company.'),
  h('Dividends paid', 'Equity', 'outflow', 'yes', 'A share of profit paid to the owners.', 'It is not an expense. Not paid in the sample month.'),

  h('Project fees', 'Income', 'sales', 'later', 'Fees earned for project work.', 'Recorded when the invoice is approved. Cash moves when the customer pays.'),
  h('Support fees', 'Income', 'sales', 'later', 'Fees earned for support work.', 'Recorded when the invoice is approved. Cash moves when the customer pays.'),
  h('Services to group', 'Income', 'sales', 'later', 'Fees earned for work done for companies in the group.'),
  h('Bank profit', 'Income', 'treasury', 'yes', 'Profit the bank pays on money kept in the account.'),
  h('Exchange gain', 'Income', 'treasury', 'rate', 'A gain when the exchange rate changes in Vayron\'s favour.', 'Foreign customers are assumed.'),

  e(D, 'Technical staff salaries', 'payroll', 'later', 'Pay for the people who do the technical work.', 'Recorded when payroll is approved. Cash moves when salaries are paid.'),
  e(D, 'Hosting', 'outflow', 'later', 'The cost of keeping websites and systems running online.', whenPaid),
  e(D, 'Software tools', 'outflow', 'later', 'The cost of software used for the work.', whenPaid),
  e(D, 'Freelancers', 'outflow', 'later', 'Pay for outside people hired for some of the work.', whenPaid),
  e(R, 'Office staff salaries', 'payroll', 'later', 'Pay for the people who run the office.', 'Recorded when payroll is approved. Cash moves when salaries are paid.'),
  e(R, 'Employer EOBI and SESSI', 'payroll', 'later', "The company's own share of EOBI and SESSI.", "EOBI is the government pension scheme. SESSI is Sindh's scheme for workers' medical care and injury. The sample has no amount for SESSI."),
  e(R, 'Rent', 'outflow', 'later', 'The cost of using the office space.', whenPaid),
  e(R, 'Utilities and internet', 'outflow', 'later', 'The cost of internet and services such as electricity.', whenPaid),
  e(R, 'Marketing', 'outflow', 'later', 'The cost of telling customers about Vayron.', whenPaid),
  e(R, 'Travel', 'outflow', 'later', 'The cost of trips for work.', whenPaid),
  e(R, 'Professional fees', 'outflow', 'later', 'The cost of outside experts, such as an accountant.', whenPaid),
  e(R, 'Office supplies', 'outflow', 'yes', 'Small things the office uses.', 'In the sample they are paid from the petty cash box, so the bank does not change.'),
  e(R, 'Repairs', 'outflow', 'later', 'The cost of fixing things.', whenPaid),
  e(R, 'Insurance', 'outflow', 'later', 'Cover that Vayron buys for its own office.', whenPaid),
  e(R, 'Service fee to group', 'outflow', 'yes', 'A fee paid to Crescent Care for shared support.'),
  e(O, 'Bank charges', 'control', 'yes', 'A fee taken by the bank.', 'It is found during bank matching.'),
  e(O, 'Mark-up on loans', 'outflow', 'yes', 'The cost of borrowing.', 'Repaying the loan itself is not an expense. The mark-up is.'),
  e(O, 'Exchange loss', 'treasury', 'rate', 'A loss when the exchange rate changes against Vayron.', 'Foreign customers are assumed.'),
  e(O, 'Depreciation', 'accounting', 'no', 'Equipment losing value.', 'It is a cost, but no cash moves.'),
  e(O, 'Bad debts', 'accounting', 'no', 'Invoices that customers will never pay.', 'It is a cost, but no cash moves.'),
  e(O, 'Income tax', 'accounting', 'later', "Tax on Vayron's profit.", 'The sample profit is shown before income tax.'),
]
export const headByName = Object.fromEntries(heads.map(x => [x.name, x])) as Record<string, Head>

// ---- the sample month

/** `own` marks a head that only Crescent Care's books have. It is not one of Vayron's 47. */
export type Line = { head: string; amount: number; own?: boolean }
export type Txn = {
  no: number; title: string; module: ModuleId; debit: Line[]; credit: Line[]; before: number; after: number; text: string
  /** Money between Vayron and Crescent Care: the other company's side of the same event. */
  group?: { debit: Line[]; credit: Line[]; text: string }
}
const BANK = 'Bank (PKR)'
type Raw = Omit<Txn, 'before' | 'after' | 'debit' | 'credit'> & { d: [string, number][]; c: [string, number][] }
const raw: Raw[] = [
  { no: 1, title: 'Investor puts in money', module: 'inflow', d: [[BANK, 1000000]], c: [['Share capital', 1000000]], text: 'An outside investor puts money into Vayron for a share of the company. The bank goes up, but this is not income.' },
  {
    no: 2, title: 'Crescent Care lends money', module: 'inflow', d: [[BANK, 200000]], c: [['Loans', 200000]], text: 'Crescent Care lends money to Vayron. The bank goes up, and Vayron now owes the same amount.',
    group: { debit: [{ head: 'Loans', amount: 200000 }], credit: [{ head: BANK, amount: 200000 }], text: 'The same loan from the other side. It is money Vayron owes, and money Crescent Care is owed.' },
  },
  { no: 3, title: 'Invoice sent to a local customer', module: 'sales', d: [['Receivable', 206000]], c: [['Project fees', 200000], ['Sales tax payable', 6000]], text: 'Vayron sends an invoice. The customer now owes the money, but no cash has moved yet.' },
  { no: 4, title: 'Customer pays, after holding back income tax', module: 'inflow', d: [[BANK, 198000], ['Tax withheld by customers', 8000]], c: [['Receivable', 206000]], text: 'The customer pays the invoice but holds back 8,000 as income tax. The customer owes nothing more.' },
  { no: 5, title: 'Internet bill received', module: 'outflow', d: [['Utilities and internet', 5000]], c: [['Payable', 5000]], text: 'The internet bill arrives. The cost is recorded now, and Vayron owes the money.' },
  { no: 6, title: 'Internet bill paid', module: 'outflow', d: [['Payable', 5000]], c: [[BANK, 5000]], text: 'Vayron pays the internet bill. It no longer owes the money, and the bank goes down.' },
  { no: 7, title: 'Petty cash box filled', module: 'outflow', d: [['Petty cash', 10000]], c: [[BANK, 10000]], text: "Money moves from the bank to the petty cash box. It is still Vayron's money, so this is not an expense." },
  { no: 8, title: 'Office supplies bought from petty cash', module: 'outflow', d: [['Office supplies', 1500]], c: [['Petty cash', 1500]], text: 'Office supplies are paid for from the petty cash box. This is an expense, but the bank does not change.' },
  { no: 9, title: 'Payroll approved', module: 'payroll', d: [['Technical staff salaries', 84000]], c: [['Salaries payable', 82593], ['Payroll tax and EOBI payable', 1407]], text: 'Payroll is approved. Vayron now owes the net pay, and the tax and EOBI taken off the salary.' },
  { no: 10, title: "Employer's EOBI share recorded", module: 'payroll', d: [['Employer EOBI and SESSI', 2035]], c: [['Payroll tax and EOBI payable', 2035]], text: 'Vayron records its own share of EOBI. It is owed now and paid later.' },
  { no: 11, title: 'Net salary paid', module: 'payroll', d: [['Salaries payable', 82593]], c: [[BANK, 82593]], text: 'The employee receives the net pay. Vayron no longer owes it, and the bank goes down.' },
  { no: 12, title: 'Payroll tax and EOBI paid', module: 'payroll', d: [['Payroll tax and EOBI payable', 3442]], c: [[BANK, 3442]], text: "Vayron pays the payroll tax and both shares of EOBI: the employee's and its own." },
  { no: 13, title: 'Sales tax paid', module: 'outflow', d: [['Sales tax payable', 6000]], c: [[BANK, 6000]], text: 'Vayron pays the government the sales tax it collected from the customer.' },
  {
    no: 14, title: 'Service fee paid to Crescent Care', module: 'outflow', d: [['Service fee to group', 10000]], c: [[BANK, 10000]], text: 'Vayron pays Crescent Care for shared support. This is an expense for Vayron.',
    group: { debit: [{ head: BANK, amount: 10000 }], credit: [{ head: 'Service fee income', amount: 10000, own: true }], text: 'The same fee from the other side. It is an expense for Vayron, and income for Crescent Care.' },
  },
  {
    no: 15, title: 'Part of the loan repaid, with mark-up', module: 'outflow', d: [['Loans', 50000], ['Mark-up on loans', 2000]], c: [[BANK, 52000]], text: 'Vayron pays back part of the loan, plus mark-up, the cost of borrowing. Only the mark-up is an expense.',
    group: { debit: [{ head: BANK, amount: 52000 }], credit: [{ head: 'Loans', amount: 50000 }, { head: 'Mark-up income', amount: 2000, own: true }], text: 'The same payment from the other side. Crescent Care is owed 50,000 less, and it receives the mark-up.' },
  },
  { no: 16, title: 'Bank charge found during bank matching', module: 'control', d: [['Bank charges', 500]], c: [[BANK, 500]], text: "The bank took a charge that was missing from Vayron's books, so a record is added." },
]
let running = 0
export const txns: Txn[] = raw.map(({ d, c, ...t }) => {
  const lines = (x: [string, number][]): Line[] => x.map(([head, amount]) => ({ head, amount }))
  const before = running
  running += d.filter(x => x[0] === BANK).reduce((s, x) => s + x[1], 0) - c.filter(x => x[0] === BANK).reduce((s, x) => s + x[1], 0)
  return { ...t, debit: lines(d), credit: lines(c), before, after: running }
})
export const total = (lines: Line[]) => lines.reduce((s, l) => s + l.amount, 0)
export const money = (n: number) => n.toLocaleString('en-US')
export const txnsWith = (head: string) => txns.filter(t => [...t.debit, ...t.credit].some(l => l.head === head)).map(t => t.no)
/** Modules, other than the main one, whose sample transactions use this head. */
export const alsoUsedBy = (head: Head) => moduleOrder.filter(m => m !== head.module && txns.some(t => t.module === m && txnsWith(head.name).includes(t.no)))
export const trialBalance = heads.map(x => {
  const side = (k: 'debit' | 'credit') => txns.reduce((s, t) => s + total(t[k].filter(l => l.head === x.name)), 0)
  const v = side('debit') - side('credit')
  return { head: x.name, debit: Math.max(v, 0), credit: Math.max(-v, 0) }
}).filter(r => r.debit || r.credit)

/** Chapters that tell the story of some transactions. */
export const chapterTxns: Record<string, number[]> = { 4: [1, 2], 5: [3, 4], 6: [5, 6, 7, 8], 7: [9, 10, 11, 12], 8: [13, 14, 15], 9: [16], E5: [7, 8] }

// ---- modules

export type Detail = {
  does: string
  who: string[]
  steps: { title: string; list: string[] }[]
  statuses: { title: string; list: string[]; side?: string; assumed?: boolean }[]
  rules: string[]
  wrong: string[]
  /** Sample transactions, and why they are listed here. */
  txns: number[]
  txnNote?: string
}
const noDelete = 'Records are cancelled with a reason, never deleted.'
export const modules: Record<ModuleId, Detail> = {
  admin: {
    does: 'Keeps the basic records that every other module uses.',
    who: ['HR: keeps the employee records [Assumed]', 'System administrator: keeps the users and roles [Assumed]', 'CEO: approves every change to a cap [Assumed]'],
    steps: [{ title: 'How its records are used', list: ['Admin holds the employee record.', 'Attendance is marked for that employee.', 'Payroll reads the attendance.', 'Control uses the users and caps to check each payment.'] }],
    statuses: [{ title: 'Record', list: ['Active'], side: 'Inactive', assumed: true }],
    rules: [noDelete, 'The days worked reach Payroll through Attendance.', 'Payroll reads the salary straight from Admin. [Assumed]', "Caps change only with the CEO's approval. [Assumed]", 'Only HR, the finance manager, the CFO and the CEO can see a salary. Supervisors never see salaries. [Assumed]'],
    wrong: ['An employee or vendor is entered twice. [Assumed]', 'Someone who left is still marked active. [Assumed]', 'A salary is wrong. [Assumed]', 'A user has too much access. [Assumed]', 'A cap is changed without approval. [Assumed]'], txns: [],
  },
  attendance: {
    does: 'Records the days worked, checked by a supervisor.',
    who: ['Employees: attendance is marked for them', 'Supervisor: approves the month'],
    steps: [{ title: 'Every month', list: ['Attendance is marked each day.', 'If a day is missing, payroll stops and the month is sent back.', 'The supervisor approves the month.', 'The days worked go to Payroll.'] }],
    statuses: [{ title: 'Attendance month', list: ['Open', 'Sent for approval', 'Approved', 'Locked'], side: 'Days missing', assumed: true }],
    rules: ['A missing day stops payroll and sends it back.', 'A missing day is not the same as an unpaid absence. An unpaid absence is marked, and it lowers the salary.'],
    wrong: ['A day was never marked, so payroll stops until it is fixed.'], txns: [],
  },
  payroll: {
    does: 'Works out salaries and deductions.',
    who: ['HR: the maker', 'Finance manager: the checker', 'CFO and CEO: sign together', 'Employees: receive the net pay'],
    steps: [{ title: 'Every month', list: ['Attendance is marked each day.', 'The supervisor approves the month. A missing day stops payroll.', 'Payroll works out the salary, less unpaid absences.', 'Deductions are taken off. The result is net pay.', 'HR enters the run, finance checks it, and the CFO and CEO sign.', 'Salaries are paid. Tax and EOBI are paid separately.', 'The payments are matched to the bank statement.'] }],
    statuses: [{ title: 'Payroll', list: ['Draft', 'Attendance checked', 'Calculated', 'Approved', 'Paid'] }],
    rules: ['The CFO and CEO always sign payroll together, whatever the amount.', 'Payroll tax and EOBI are part of the payroll run, so the same two people sign.', 'No one approves a payment they entered.', 'Supervisors approve attendance, but they never see salaries. [Assumed]'],
    wrong: ['A missing day stops payroll and sends it back.'], txns: [9, 10, 11, 12],
  },
  sales: {
    does: 'Agrees the work and the price with customers, and sends the invoices.',
    who: ['Sales people: prepare the quotations and contracts [Assumed]', 'Customers: agree the contract and receive the invoice', 'Accounts officer: prepares the invoices [Assumed]', 'Finance manager: approves the invoices [Assumed]'],
    steps: [{ title: 'From the offer to the invoice', list: ['A quotation offers a price to the customer.', 'The customer agrees, and the contract is signed.', 'The work is done. Until it is billed, it sits in "Work done, not billed".', 'The invoice is prepared and approved.', 'The approved invoice goes to Inflow, which collects the money.', 'A wrong invoice is corrected with a credit note.'] }],
    statuses: [{ title: 'Invoice', list: ['Ready to bill', 'Waiting for approval', 'Billed', 'Partly paid', 'Paid'], side: 'Overdue' }],
    rules: ['Vayron sells services only.', 'The person who prepares an invoice does not approve it.', 'An invoice reaches Accounting before any cash moves.', 'Investor money and loans are never recorded as sales.', noDelete],
    wrong: ['The invoice is wrong: a credit note corrects it.', 'Work is done but not billed: it stays in "Work done, not billed" until the invoice is sent.'],
    txns: [3], txnNote: 'The payment of this invoice is in Inflow, and the sales tax is paid by Outflow.',
  },
  inflow: {
    does: 'Collects the money customers owe, and receives investor money and loans.',
    who: ['Customers: pay the invoices', 'Investors: put in money', 'Crescent Care: lends money'],
    steps: [
      { title: 'Collecting from a customer', list: ['The approved invoice arrives from Sales.', 'A reminder is sent if payment is late.', 'The customer pays, and may hold back income tax.', 'The receipt is matched to the invoice.', 'Sales is told that the invoice is paid, part paid or overdue.'] },
      { title: 'Money from investors and the group', list: ['Terms are agreed and the approval is recorded.', 'The money reaches the bank.', 'It is recorded as share capital or as a loan.'] },
    ],
    statuses: [{ title: 'Invoice being collected', list: ['Billed', 'Partly paid', 'Paid'], side: 'Overdue' }],
    rules: ['Investor money and loans are never recorded as sales.', 'A local customer may hold back income tax, so the bank receives less than the invoice.', 'Money a customer pays early is owed as work until the work is done.'],
    wrong: ['The customer pays only part: the rest stays as a balance.', 'The customer pays late: a reminder is sent.', 'The customer pays early: Vayron owes the work until it is done.', 'The customer never pays: it becomes a bad debt.'],
    txns: [1, 2, 4], txnNote: 'The invoice itself is in Sales.',
  },
  outflow: {
    does: 'Handles what Vayron buys and the money it pays out.',
    who: ['Accounts officer: the maker', 'Finance manager: the checker', 'CFO and CEO: the signatories', 'Vendors, freelancers and employees: are paid', 'The person who asked for a service: confirms it was done [Assumed]'],
    steps: [
      { title: 'Paying a vendor', list: ['A purchase order is raised and approved.', 'The service is confirmed as done.', 'The bill is received.', 'The order, the confirmation and the bill are compared. All three must agree.', 'The payment is approved: maker, checker, signatory.', 'A payment run pays all approved bills together.', 'The payment is matched to the bank statement.'] },
      { title: 'Petty cash', list: ['The box is filled from the bank. This is not an expense.', 'Small costs are paid from the box. These are usually expenses.', 'The bank refills the box as it is spent.'] },
      { title: 'Staff repayments', list: ['An employee pays from their own pocket.', 'The employee gives a receipt.', 'The repayment is approved and paid.'] },
    ],
    statuses: [{ title: 'Bill', list: ['Received', 'Matched', 'Approved', 'Paid'] }],
    rules: ['The order, the confirmation and the bill must all agree.', "No one can change a vendor's bank details and also approve the payment.", 'A repayment to an employee needs a receipt and approval.', 'A purchase order is only a promise, so nothing enters the books.', 'The accounts officer never confirms that a service was done. [Assumed]'],
    wrong: ['The order, confirmation and bill do not agree: they go back to be settled.', 'A vendor is paid early: it stays an advance until the bill arrives.'],
    txns: [5, 6, 7, 8, 13, 14, 15],
  },
  control: {
    does: 'Checks every payment before it leaves, and matches the bank.',
    who: ['Accounts officer: the maker. For payroll, HR is the maker', 'Finance manager: the checker', 'CFO and CEO: the signatories', 'For unmatched items: finance manager after 3 days, CFO after 7, CEO after 15 [Assumed]'],
    steps: [
      { title: 'Approving a payment', list: ['The maker enters the payment.', 'The checker reviews it.', 'The signatory approves it, by amount.', 'It is sent to the bank.', 'It is matched to the bank statement.'] },
      { title: 'Bank matching', list: ['The bank statement is brought in.', "Each line is compared with Vayron's records.", 'The result is: matched, missing in our books, or missing at the bank.', 'Unmatched items go to the finance manager after 3 days, the CFO after 7 and the CEO after 15. [Assumed]'] },
    ],
    statuses: [{ title: 'Payment', list: ['Draft', 'Checked', 'Approved', 'Sent to bank', 'Matched'], side: 'Rejected' }],
    rules: ['No one approves a payment they entered.', "No one can change a vendor's bank details and also approve the payment.", noDelete, "The cap applies to the day's total for each payee, so a large payment cannot be split."],
    wrong: ['Missing in our books, such as a bank charge: a record is added.', 'Missing at the bank, such as a cheque not yet cashed: it waits.', 'A payment is not accepted: it is rejected.'],
    txns: [16],
  },
  treasury: {
    does: 'Looks after the bank accounts, transfers and the cash forecast.',
    who: ['Finance manager [Assumed]', 'CFO [Assumed]'],
    steps: [{ title: 'How it works with the others', list: ['Inflow tells Treasury what money was received.', 'Control passes on the approved payments.', 'The bank shows its balances and transactions.', 'Treasury passes the bank movements to Accounting.'] }],
    statuses: [{ title: 'Transfer', list: ['Draft', 'Approved', 'Completed'], assumed: true }],
    rules: ["Moving money between Vayron's own accounts is neither cash in nor cash out.", 'The bank connection is proposed as read-only first. It shows balances and transactions, and it cannot pay.'],
    wrong: ['The exchange rate changes: this makes a gain or a loss.'],
    txns: [1, 2, 4, 6, 7, 11, 12, 13, 14, 15, 16], txnNote: 'These belong to other modules. They are listed here because each one moves the bank.',
  },
  accounting: {
    does: 'Records every transaction under its head and makes the reports.',
    who: ['Accounts officer: prepares [Assumed]', 'Finance manager: reviews [Assumed]', 'CFO: signs the monthly close [Assumed]'],
    steps: [{ title: 'Closing the month', list: ['Match the bank.', 'Record missing costs.', 'Check the group balances.', 'Review the trial balance.', 'Lock the month.'] }],
    statuses: [{ title: 'Journal', list: ['Posted'], side: 'Reversed', assumed: true }, { title: 'Month', list: ['Open', 'Under review', 'Closed'], assumed: true }],
    rules: ['Every transaction has equal debits and credits.', 'Invoices, bills and payroll are recorded before cash moves.', 'Depreciation and bad debts are costs with no cash movement.', noDelete],
    wrong: ['A cost is missing: it is recorded before the month is locked.', 'The group balances are checked, because both companies record the same event.'],
    txns: txns.map(t => t.no), txnNote: 'Accounting records every transaction, so all 16 are listed.',
  },
}
/** The reports Accounting makes, monthly, quarterly and yearly (assumed). */
export const reports = ['Cash in and out by head', 'Profit and loss', 'What we own and owe', 'Trial balance', 'Sales', 'Expenses', 'Unpaid customer invoices', 'Unpaid vendor bills', 'Payroll summary', 'Bank matching']
/** The assumed limits for signing payments. */
export const caps: [string, string, string][] = [['Up to 50,000', 'Finance manager', 'CFO'], ['50,001 to 500,000', 'Finance manager', 'CEO'], ['Above 500,000', 'Finance manager', 'CFO and CEO together']]

// ---- the 20 arrows of layer 2

export type Connection = { from: string; to: string; what: string; why: string }
export const connections: Record<string, Connection> = {
  'e-cust-bank': { from: 'Customers', to: 'Bank', what: 'Payments for invoices.', why: 'Customers pay for the services they bought. Each receipt is then matched to its invoice.' },
  'e-inv-bank': { from: 'Investor', to: 'Bank', what: 'Investor money.', why: 'The investor gets a share of the company. This raises the bank balance, but it is not income.' },
  'e-cc-bank': { from: 'Crescent Care', to: 'Bank', what: 'A loan.', why: 'Crescent Care lends money to Vayron. It must be paid back, so it is not income.' },
  'e-bank-cc': { from: 'Bank', to: 'Crescent Care', what: 'The service fee and the loan repayment.', why: 'Vayron pays for shared support, and pays back part of the loan with mark-up.' },
  'e-bank-vendors': { from: 'Bank', to: 'Vendors', what: 'Payments for approved bills.', why: 'Vendors are paid after the order, the confirmation and the bill agree, and the payment is approved.' },
  'e-bank-emp': { from: 'Bank', to: 'Employees', what: 'Net salaries and staff repayments.', why: 'Employees are paid for their work, and repaid if they spent their own money for Vayron.' },
  'e-bank-tax': { from: 'Bank', to: 'Tax offices', what: 'Sales tax, payroll tax and EOBI.', why: 'Vayron collects or holds back this money, and then has to pay it.' },
  'e-bank-petty': { from: 'Bank', to: 'Petty cash box', what: 'Cash to fill the box.', why: "It is for small costs. It is still Vayron's money, so filling the box is not an expense." },
  'e-admin-att': { from: 'Admin', to: 'Attendance', what: 'The employee record.', why: 'Attendance is marked for an employee, so the employee record must exist first.' },
  'e-admin-control': { from: 'Admin', to: 'Control', what: 'Users and caps.', why: 'Control must know who may approve a payment, and up to what amount.' },
  'e-att-pay': { from: 'Attendance', to: 'Payroll', what: 'Days worked.', why: 'Payroll needs the approved days to work out the salary, less unpaid absences.' },
  'e-pay-control': { from: 'Payroll', to: 'Control', what: 'Amounts to pay.', why: 'Payroll must be checked and signed before any salary is paid.' },
  'e-out-control': { from: 'Outflow', to: 'Control', what: 'Payments to approve.', why: 'Every payment passes a maker, a checker and a signatory before it leaves.' },
  'e-control-tre': { from: 'Control', to: 'Treasury', what: 'Approved payments.', why: 'Treasury looks after the bank accounts, and needs to know what is approved to leave them.' },
  'e-in-tre': { from: 'Inflow', to: 'Treasury', what: 'Money received.', why: 'Treasury looks after the bank accounts, and needs to know what has come in.' },
  'e-bank-tre': { from: 'Bank', to: 'Treasury', what: 'Balances and transactions.', why: 'Treasury sees what is in the bank. The connection is proposed as read-only first, so it cannot pay.' },
  'e-tre-acc': { from: 'Treasury', to: 'Accounting', what: 'Bank movements.', why: 'Accounting records every movement of cash.' },
  'e-in-acc': { from: 'Inflow', to: 'Accounting', what: 'Invoices, before cash moves.', why: 'This is how the company knows what it is owed.' },
  'e-out-acc': { from: 'Outflow', to: 'Accounting', what: 'Bills, before cash moves.', why: 'This is how the company knows what it owes.' },
  'e-pay-acc': { from: 'Payroll', to: 'Accounting', what: 'Payroll, before cash moves.', why: 'This is how the company knows what it owes for salaries, tax and EOBI.' },
}
