// How the nine modules are connected, and the seven money journeys. Facts: docs/vayron-finance-blueprint.md, sections 4, 10 and 11.
// To add a connection, add one line to `links`: the map draws it by itself. Checked by tools/check-modules.mjs.
import type { ModuleId } from './data.ts'

/** CEO and CFO are on the map too: they receive the reports. */
export type Place = ModuleId | 'leaders'
/** in and out are money lines; info is a record or an answer. */
export type LinkKind = 'in' | 'out' | 'info'
export type Link = { id: string; from: Place; to: Place; what: string; example: string; kind: LinkKind; /** On the map before anything is selected. */ main?: boolean }
const l = (id: string, kind: LinkKind, what: string, example: string, main = false): Link => { const [from, to] = id.split('-') as Place[]; return { id, from, to, what, example, kind, main } }

const admin = (to: ModuleId, example: string) => l(`admin-${to}`, 'info', 'Companies, employees, users and caps.', example)
export const links: Link[] = [
  admin('attendance', 'Attendance is marked for an employee, so the employee record must exist first.'),
  admin('payroll', 'Payroll reads the salary of 90,000 straight from the employee record. [Assumed]'),
  admin('sales', 'The user list says who may prepare an invoice and who may approve it.'),
  admin('inflow', 'The list of companies says that Crescent Care, which lends the money, is in the same group.'),
  admin('outflow', 'The user list says who may enter a payment. That person can never approve it.'),
  admin('control', 'The caps say that the CFO can sign up to 50,000. [Assumed]'),
  admin('treasury', 'The user list says who may look at the bank accounts.'),
  admin('accounting', 'The user list says who may lock the month.'),

  l('sales-inflow', 'in', 'The approved invoice to collect.', 'The invoice for 206,000 goes to Inflow, which collects the money from the customer.', true),
  l('inflow-sales', 'info', 'The answer: paid, part paid or overdue.', 'The customer has paid, so the invoice for 206,000 is marked "Paid".'),
  l('sales-accounting', 'info', 'Income and sales tax.', 'The invoice adds 200,000 to Project fees and 6,000 to Sales tax payable, before any cash moves.'),
  l('inflow-treasury', 'in', 'Money received.', 'The customer pays 198,000 into the bank.', true),
  l('inflow-accounting', 'info', 'The customer debt is cleared.', 'Receivable goes down by 206,000: 198,000 reached the bank, and 8,000 was held back as income tax.'),

  l('attendance-payroll', 'info', 'Days worked.', 'The month has 30 days, with 2 unpaid absences.', true),
  l('payroll-attendance', 'info', 'Missing days, sent back.', 'One day was never marked, so payroll stops until the supervisor fixes it.'),
  l('payroll-control', 'out', 'Salaries, tax and EOBI to approve.', 'Net pay of 82,593, and payroll tax and EOBI of 3,442.', true),
  l('payroll-accounting', 'info', 'The salary cost and the amounts owed.', 'The cost is 84,000. Vayron owes 82,593 to the employee and 1,407 in tax and EOBI.'),

  l('outflow-control', 'out', 'Payments to approve.', 'The internet bill of 5,000 waits for approval.', true),
  l('outflow-accounting', 'info', 'Bills and costs.', 'The internet bill of 5,000 is recorded when it arrives, before it is paid.'),
  l('control-payroll', 'info', 'The answer: approved or rejected.', 'The CFO and CEO sign the payroll together, so it is approved.'),
  l('control-outflow', 'info', 'The answer: approved or rejected.', 'The CFO signs the internet bill of 5,000, so it is approved.'),
  l('control-treasury', 'out', 'Approved payments.', 'The approved payment of 5,000 is sent to the bank.', true),
  l('treasury-control', 'info', 'The bank statement to match.', "The bank's own list shows 1,228,465, but Vayron's books show 1,228,965."),
  l('control-accounting', 'info', 'Missing items that were found, such as a bank charge.', 'A bank charge of 500 was missing from the books, so it is added.'),
  l('treasury-accounting', 'info', 'Every bank movement.', 'The payment of 5,000 leaves the bank, and Accounting records it.', true),

  l('sales-treasury', 'info', 'Expected money, for the cash forecast.', 'Contracts and work done show what will be billed soon. No sample amount.'),
  l('inflow-treasury-forecast', 'info', 'Expected money, for the cash forecast.', 'An invoice of 206,000 is not paid yet, so the money is expected.'),
  l('outflow-treasury', 'info', 'Expected money, for the cash forecast.', 'A bill of 5,000 is not paid yet, so the money will go out.'),
  l('payroll-treasury', 'info', 'Expected money, for the cash forecast.', 'Net pay of 82,593 will go out when the salaries are paid.'),
  l('accounting-leaders', 'info', 'Reports.', 'The month ends with a profit of 94,965 before income tax, and 1,228,465 in the bank.', true),
]
export const linkById = Object.fromEntries(links.map(x => [x.id, x])) as Record<string, Link>
export const linksOf = (p: Place) => links.filter(x => x.from === p || x.to === p)

// ---- follow the money

/** `at` is a connection the record travels along, or a module it stays in. `txn` shows debit and credit. `bank` is the balance after that transaction number. */
export type Step = { at: string; title: string; text: string; record: string; status: string; txn?: number; bank: number }
export type Journey = { id: string; title: string; short: string; kind: LinkKind | 'group'; txns: number[]; steps: Step[] }
const s = (at: string, record: string, status: string, bank: number, title: string, text: string, txn?: number): Step => ({ at, record, status, bank, title, text, txn })

export const journeys: Journey[] = [
  {
    id: 'sale', title: 'A sale', short: 'From the contract to the money in the bank, and the sales tax', kind: 'in', txns: [3, 4, 13],
    steps: [
      s('sales', 'Contract', 'Agreed', 2, 'The customer agrees', 'The customer accepts the price, and the contract is signed.'),
      s('sales', 'Work done', 'Ready to bill', 2, 'The work is done', 'The work is finished but not billed yet, so no one owes money.'),
      s('sales-accounting', 'Invoice', 'Billed', 3, 'The invoice is recorded', 'The invoice is approved. Accounting records the income and the sales tax before any cash moves.', 3),
      s('sales-inflow', 'Invoice', 'Billed', 3, 'Inflow collects it', 'Sales passes the approved invoice of 206,000 to Inflow. The customer now owes this money.'),
      s('inflow-treasury', 'Receipt', 'Paid', 4, 'The customer pays', 'The customer holds back 8,000 as income tax and pays 198,000 into the bank.', 4),
      s('inflow-accounting', 'Receipt', 'Paid', 4, 'The debt is cleared', 'Accounting clears the customer debt. The customer owes nothing more.', 4),
      s('inflow-sales', 'Invoice', 'Paid', 4, 'Sales gets the answer', 'Sales now sees that the invoice is paid.'),
      s('outflow-control', 'Sales tax payment', 'Draft', 12, 'The sales tax must be paid', 'Outflow asks to pay the 6,000 of sales tax. Other payments went out first, so the bank now holds 1,296,965.'),
      s('control-treasury', 'Sales tax payment', 'Sent to bank', 13, 'Approved and paid', 'The finance manager checks it and the CFO signs. Only then does Treasury pay.', 13),
      s('treasury-accounting', 'Sales tax payment', 'Matched', 13, 'The payment is recorded', 'Accounting records the bank movement. Vayron owes no more sales tax.', 13),
    ],
  },
  {
    id: 'purchase', title: 'A purchase', short: 'The internet bill of 5,000', kind: 'out', txns: [5, 6],
    steps: [
      s('outflow', 'Purchase order', 'Approved', 4, 'Vayron orders', 'A purchase order is only a promise to buy, so nothing enters the books.'),
      s('outflow-accounting', 'Bill', 'Received', 5, 'The bill arrives', 'The service is confirmed as done and the bill arrives. The cost is recorded now, before it is paid.', 5),
      s('outflow', 'Bill', 'Matched', 5, 'All three must agree', 'The order, the service confirmation and the bill are compared, and they agree.'),
      s('outflow-control', 'Payment', 'Checked', 5, 'The payment is checked', 'The accounts officer enters the payment, and the finance manager checks it.'),
      s('control-outflow', 'Payment', 'Approved', 5, 'The CFO signs', 'The amount is under 50,000, so the CFO can sign alone. Outflow gets the answer: approved.'),
      s('control-treasury', 'Payment', 'Sent to bank', 6, 'The bank pays', 'Treasury sends the approved payment to the bank, and 5,000 goes out.', 6),
      s('treasury-accounting', 'Payment', 'Matched', 6, 'The payment is recorded', 'Accounting records the bank movement. Vayron no longer owes the vendor.', 6),
    ],
  },
  {
    id: 'salary', title: 'A salary', short: 'From the days worked to the net pay', kind: 'out', txns: [9, 10, 11, 12],
    steps: [
      s('payroll-attendance', 'Attendance month', 'Days missing', 8, 'A missing day stops payroll', 'One day was never marked, so payroll stops and the month is sent back.'),
      s('attendance-payroll', 'Attendance month', 'Attendance checked', 8, 'The month is approved', 'The supervisor fixes the day and approves the month. The days worked go to Payroll.'),
      s('payroll', 'Pay run', 'Calculated', 8, 'The salary is worked out', 'The salary is 90,000. Two unpaid absences bring it to 84,000. After income tax and EOBI, the net pay is 82,593.'),
      s('payroll-control', 'Pay run', 'Calculated', 8, 'Payroll asks for approval', 'HR enters the run and the finance manager checks it. Payroll is always signed by the CFO and CEO together.'),
      s('control-payroll', 'Pay run', 'Approved', 8, 'Both sign', 'The CFO and CEO sign, and Payroll gets the answer: approved.'),
      s('payroll-accounting', 'Pay run', 'Approved', 9, 'The cost is recorded', 'Accounting records the salary cost and what Vayron now owes. No cash has moved yet.', 9),
      s('payroll-accounting', "Employer's EOBI share", 'Approved', 10, "Vayron's own share", 'Vayron adds its own share of EOBI, the government pension scheme.', 10),
      s('control-treasury', 'Net pay', 'Paid', 11, 'The employee is paid', 'Treasury pays the approved net pay of 82,593.', 11),
      s('control-treasury', 'Payroll tax and EOBI', 'Paid', 12, 'Tax and EOBI are paid', 'The payroll tax and both shares of EOBI are paid separately, as part of the same run.', 12),
      s('treasury-accounting', 'Bank movements', 'Matched', 12, 'The payments are recorded', 'Accounting records both bank movements. Nothing is owed any more.', 12),
    ],
  },
  {
    id: 'funding', title: 'Investor and loan', short: 'Money that is not income', kind: 'in', txns: [1, 2],
    steps: [
      s('inflow', 'Investment terms', 'Approved', 0, 'The terms are agreed', 'An outside investor agrees to put in money for a share of the company. The approval is recorded.'),
      s('inflow-treasury', 'Investor money', 'Received', 1, 'The investor pays', 'The bank goes up by 1,000,000. This is not income.', 1),
      s('treasury-accounting', 'Investor money', 'Recorded', 1, 'Recorded as share capital', 'Accounting records it as share capital, never as sales.', 1),
      s('inflow', 'Loan terms', 'Approved', 1, 'Crescent Care offers a loan', 'The loan terms are agreed and the approval is recorded.'),
      s('inflow-treasury', 'Loan', 'Received', 2, 'The loan arrives', 'The bank goes up by 200,000. It must be paid back, so it is not income.', 2),
      s('treasury-accounting', 'Loan', 'Recorded', 2, 'Recorded as a loan', 'Accounting records what Vayron now owes to Crescent Care.', 2),
    ],
  },
  {
    id: 'petty', title: 'Petty cash', short: 'Filling the small cash box, then spending from it', kind: 'out', txns: [7, 8],
    steps: [
      s('outflow-control', 'Petty cash request', 'Draft', 6, 'The box needs cash', 'Outflow asks for 10,000 for the petty cash box. This payment is checked like every other.'),
      s('control-treasury', 'Petty cash request', 'Sent to bank', 7, 'The box is filled', "The CFO signs and Treasury pays. It is still Vayron's money, so this is not an expense.", 7),
      s('treasury-accounting', 'Petty cash request', 'Matched', 7, 'The move is recorded', 'The bank goes down and petty cash goes up by the same amount.', 7),
      s('outflow', 'Office supplies', 'Bought', 7, 'Office supplies are bought', 'Office supplies for 1,500 are paid for with cash from the box.'),
      s('outflow-accounting', 'Office supplies', 'Recorded', 8, 'Now it is an expense', 'Accounting records the cost. The box holds 8,500, and the bank does not change.', 8),
    ],
  },
  {
    id: 'group', title: 'Money to Crescent Care', short: 'The service fee, and part of the loan', kind: 'group', txns: [14, 15],
    steps: [
      s('outflow-control', 'Service fee', 'Draft', 13, 'The service fee', 'Outflow asks to pay Crescent Care 10,000 for shared support.'),
      s('control-treasury', 'Service fee', 'Sent to bank', 14, 'The CFO signs', 'The amount is under 50,000, so the CFO signs and Treasury pays. The fee is an expense.', 14),
      s('treasury-accounting', 'Service fee', 'Matched', 14, 'The fee is recorded', 'Both companies record the same event: an expense for Vayron, and income for Crescent Care.', 14),
      s('outflow-control', 'Loan repayment', 'Draft', 14, 'Part of the loan', 'Vayron pays back 50,000 of the loan, plus 2,000 of mark-up, the cost of borrowing.'),
      s('control-treasury', 'Loan repayment', 'Sent to bank', 15, 'The CEO signs', 'The payment is 52,000, more than the CFO can sign alone, so the CEO signs.', 15),
      s('treasury-accounting', 'Loan repayment', 'Matched', 15, 'The repayment is recorded', 'Only the mark-up is an expense. The loan itself goes down to 150,000.', 15),
    ],
  },
  {
    id: 'charge', title: 'A bank charge', short: 'Found when the bank is matched', kind: 'out', txns: [16],
    steps: [
      s('treasury-control', 'Bank statement', 'Brought in', 15, 'The bank statement arrives', "Treasury passes the bank's own list of money in and out to Control. The bank has already taken 500."),
      s('control', 'Bank charge', 'Missing in our books', 15, 'One line is missing', "Control compares each line. A bank charge of 500 is not in Vayron's books, so the books still show 1,228,965."),
      s('control-accounting', 'Bank charge', 'Matched', 16, 'The charge is added', 'Accounting records the charge, and now both sides agree on 1,228,465.', 16),
    ],
  },
]
export const journeyById = Object.fromEntries(journeys.map(j => [j.id, j])) as Record<string, Journey>
/** The modules a journey passes through. */
export const placesOf = (j: Journey) => [...new Set(j.steps.flatMap(x => (linkById[x.at] ? [linkById[x.at].from, linkById[x.at].to] : [x.at as Place])))]
export const journeysOf = (m: ModuleId) => journeys.filter(j => placesOf(j).includes(m))

// ---- where the month's money came from and went

export type Share = { name: string; amount: number; txns: number[]; to: string; note: string }
export const cashIn: Share[] = [
  { name: 'Customer', amount: 198000, txns: [4], to: 'module/inflow', note: 'Paid an invoice, after holding back income tax' },
  { name: 'Investor', amount: 1000000, txns: [1], to: 'part/inflow/investor-money', note: 'For a share of the company. Not income' },
  { name: 'Loan', amount: 200000, txns: [2], to: 'part/inflow/loans-received', note: 'From Crescent Care. Must be paid back' },
]
export const cashOut: Share[] = [
  { name: 'Payroll', amount: 86035, txns: [11, 12], to: 'module/payroll', note: 'Net pay, payroll tax and EOBI' },
  { name: 'Outflow', amount: 83000, txns: [6, 7, 13, 14, 15], to: 'module/outflow', note: 'Internet bill, petty cash, sales tax, service fee and loan repayment' },
  { name: 'Bank charge', amount: 500, txns: [16], to: 'part/control/bank-matching', note: 'Found during bank matching' },
]
