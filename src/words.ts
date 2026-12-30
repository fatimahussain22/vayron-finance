// The finance words, in easy words. Each one can be clicked wherever it appears on the module pages.
// To add a word, add one line. `also` lists other ways it is written. `to` is the page it opens.
export type FinanceWord = { id: string; name: string; meaning: string; to?: string; also?: string[] }
const w = (name: string, meaning: string, to?: string, ...also: string[]): FinanceWord => ({ id: name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''), name, meaning, to, also })

export const words: FinanceWord[] = [
  // the user's meanings
  w('Quotation', 'The price offered to a customer before they agree.', 'part/sales/quotations', 'quotations'),
  w('Contract', 'The signed agreement on the work and price.', 'part/sales/contracts', 'contracts'),
  w('Work done, not billed', 'Work finished but not yet billed.', 'part/sales/work-done'),
  w('Invoice', 'Our request for payment.', 'part/sales/invoices', 'invoices'),
  w('Credit note', 'A correction to a wrong invoice.', 'part/sales/credit-notes', 'credit notes'),
  w('Sales report', 'What was sold, to whom, and what is still unpaid.', 'part/sales/sales-report'),
  w('Receivable', 'Money owed to us: invoices customers have not paid yet.', 'part/inflow/money-owed-to-us', 'money owed to us'),
  w('Receipt', 'Proof that a customer paid.', 'part/inflow/receipts', 'receipts'),
  w('Purchase order', 'Our promise to buy.', 'part/outflow/purchase-orders', 'purchase orders'),
  w('Service confirmation', 'Proof the work was done.', 'part/outflow/service-confirmation'),
  w('Bill', "A vendor's request for payment.", 'part/outflow/bills', 'bills'),
  w('Payment run', 'Paying many approved bills together.', 'part/outflow/payment-runs', 'payment runs'),
  w('Vendor advance', 'Paying before the bill arrives.', 'part/outflow/vendor-advances', 'vendor advances'),
  w('Staff repayment', 'Paying back an employee who spent their own money.', 'part/outflow/staff-repayments', 'staff repayments', 'reimbursement'),
  w('Pay run', "Working out everyone's salary for a month.", 'part/payroll/pay-runs', 'pay runs'),
  w('Payslip', 'What one employee earned, what was taken off and what they received.', 'part/payroll/payslips', 'payslips'),
  w('Journal', 'The diary entry of one transaction. It lists the heads used, the debit and the credit, and both sides must be equal. Every other report is built from journals.', 'part/accounting/journals', 'journals'),
  w('Ledger', 'All the journal entries of one head, in date order, with its balance.', 'part/accounting/ledger', 'ledgers'),
  w('Trial balance', 'A list of what is left under every head, to check both sides are equal.', 'part/accounting/trial-balance'),
  w('Monthly close', 'Checking the month and locking it so nobody can change it.', 'part/accounting/monthly-close'),
  w('Cash forecast', 'The money we expect to come in and go out.', 'part/treasury/cash-forecast'),
  w('Cap', 'The most one person can approve.', 'part/admin/caps', 'caps'),
  w('Bank matching', 'Comparing our books with the bank.', 'part/control/bank-matching'),
  w('History of changes', 'Who changed what, when and why.', 'part/control/history-of-changes'),
  // from the blueprint and the approved script
  w('Head', 'A label for a type of money. Vayron has 47 of them.', 'part/accounting/heads', 'heads'),
  w('Debit', 'One side of every transaction: where the money went.', 'part/accounting/journals', 'debits', 'debited'),
  w('Credit', 'The other side of every transaction: where the money came from.', 'part/accounting/journals', 'credits', 'credited'),
  w('Asset', 'Something Vayron owns or is owed.', 'heads/Bank (PKR)', 'assets'),
  w('Liability', 'Something Vayron owes.', 'heads/Payable', 'liabilities'),
  w('Equity', "The owners' share of the company.", 'heads/Share capital'),
  w('Income', 'What Vayron earns from its services. Investor money and loans are not income.', 'heads/Project fees'),
  w('Expense', 'A cost of delivering the work or running the company.', 'heads/Rent', 'expenses'),
  w('Profit', 'Income less expenses.', 'part/accounting/reports'),
  w('Payable', 'Bills Vayron has received but not yet paid.', 'heads/Payable'),
  w('Share capital', 'Money owners put into the company. It is not income.', 'part/inflow/investor-money'),
  w('Retained profit', 'Profit kept in the company.', 'heads/Retained profit'),
  w('Dividend', 'A share of profit paid to the owners.', 'heads/Dividends paid', 'dividends'),
  w('Loan', 'Borrowed money that must be paid back. It is not income.', 'part/inflow/loans-received', 'loans'),
  w('Mark-up', 'The cost of borrowing.', 'heads/Mark-up on loans'),
  w('Customer advance', 'Money a customer paid early. Vayron owes the work until it is done.', 'part/inflow/customer-advances', 'customer advances'),
  w('Sales tax', 'Tax collected from the customer for the government.', 'heads/Sales tax payable'),
  w('Income tax', 'Tax on what is earned. A customer or an employer can hold it back and pay it to the tax office.', 'heads/Income tax'),
  w('EOBI', 'The government pension scheme.', 'part/payroll/tax-and-eobi-payments'),
  w('SESSI', "Sindh's scheme for workers' medical care and injury.", 'heads/Employer EOBI and SESSI'),
  w('Deduction', 'An amount taken off a salary.', 'part/payroll/deductions', 'deductions'),
  w('Net pay', 'What the employee receives after everything is taken off.', 'part/payroll/payslips'),
  w('Unpaid absence', 'A day not worked and not paid. It lowers the salary.', 'part/attendance/daily-marking', 'unpaid absences'),
  w('Petty cash', 'A small box of cash for small costs.', 'part/outflow/petty-cash'),
  w('Bank statement', "The bank's own list of money in and out.", 'part/control/bank-matching'),
  w('Bank charge', 'A fee taken by the bank.', 'heads/Bank charges', 'bank charges'),
  w('Bad debt', 'An invoice that a customer will never pay.', 'heads/Bad debts', 'bad debts'),
  w('Depreciation', 'Equipment losing value. It is a cost, but no cash moves.', 'heads/Depreciation'),
  w('Maker', 'The person who enters a payment and cannot approve it.', 'part/control/approvals'),
  w('Checker', 'The person who reviews a payment before it is signed.', 'part/control/approvals'),
  w('Signatory', 'The person who signs a payment, so it can be paid.', 'part/control/approvals', 'signatories'),
  w('Overdue', 'Not paid in time.', 'part/inflow/reminders'),
  w('Due from group', 'Money another company in the group owes Vayron.', 'heads/Due from group'),
  w('Due to group', 'Money Vayron owes another company in the group.', 'heads/Due to group'),
  w('Holding company', 'A company that owns other companies. Crescent Care is assumed to own Vayron.', 'part/admin/companies'),
  w('Cash in', 'Money that reaches the bank. It is a direction, not a type of income.', 'module/inflow'),
  w('Cash out', 'Money that leaves the bank. It is not always an expense.', 'module/outflow'),
]
export const wordById = Object.fromEntries(words.map(x => [x.id, x])) as Record<string, FinanceWord>
const byText = new Map(words.flatMap(x => [x.name, ...(x.also ?? [])].map(t => [t.toLowerCase(), x] as const)))
const pattern = new RegExp(`\\b(${[...byText.keys()].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi')
/** Cuts a text into plain pieces and finance words. Each word is marked once per text. */
export function findWords(text: string, skip?: string): (string | { text: string; word: FinanceWord })[] {
  const out: (string | { text: string; word: FinanceWord })[] = [], seen = new Set([skip])
  let at = 0
  for (const m of text.matchAll(pattern)) {
    const word = byText.get(m[0].toLowerCase())!
    if (seen.has(word.id)) continue
    seen.add(word.id)
    if (m.index > at) out.push(text.slice(at, m.index))
    out.push({ text: m[0], word })
    at = m.index + m[0].length
  }
  if (at < text.length) out.push(text.slice(at))
  return out
}
