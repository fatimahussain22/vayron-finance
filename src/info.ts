// The words shown and said when a picture is clicked: the approved words of SCRIPT.md, part C. The voice generator reads this file too, so keep it free of imports.
export type Info = { name: string; text: string; opens?: string[] }

/** Every chapter. `no` is its number in script.ts or explore.ts. */
export const topics: { id: string; title: string; no: number }[] = [
  { id: '1', title: 'Welcome: one company in a group', no: 1 },
  { id: '2', title: 'Inside Vayron', no: 2 },
  { id: '3', title: 'Heads: a label for every amount', no: 3 },
  { id: '4', title: 'Money in: investor and loan', no: 4 },
  { id: '5', title: 'Money in: a customer pays', no: 5 },
  { id: '6', title: 'Money out: paying a bill', no: 6 },
  { id: '7', title: 'Attendance and payroll', no: 7 },
  { id: '8', title: 'Bigger amounts, higher signatory', no: 8 },
  { id: '9', title: 'Bank matching', no: 9 },
  { id: '10', title: 'The month in one view', no: 10 },
  { id: '11', title: 'The full map', no: 11 },
  { id: 'E1', title: 'The 47 heads', no: 101 },
  { id: 'E2', title: 'Admin', no: 102 },
  { id: 'E3', title: 'When a customer payment is not simple', no: 103 },
  { id: 'E4', title: 'Buying step by step', no: 104 },
  { id: 'E5', title: 'Petty cash and staff repayments', no: 105 },
  { id: 'E6', title: 'Payment safety rules', no: 106 },
  { id: 'E7', title: 'Treasury', no: 107 },
  { id: 'E8', title: 'Bank matching: other results', no: 108 },
  { id: 'E9', title: 'Group balances', no: 109 },
  { id: 'E10', title: 'Closing the month', no: 110 },
  { id: 'E11', title: 'Assumed or not decided', no: 111 },
]

export const info: Record<string, Info> = {
  vayron: { name: 'Vayron', text: 'A technology company that sells services only. Open it to see how its money flows.' },
  customers: { name: 'Customers', text: "They buy Vayron's services and pay its invoices." },
  investor: { name: 'Outside investor', text: 'Puts money into Vayron for a share of the company. This is not income.' },
  cc2: { name: 'Crescent Care', text: 'The assumed holding company, which owns Vayron. It lends money to Vayron and gives shared support for a fee.' },
  bank: { name: 'The bank', text: "Holds Vayron's money. The balance changes only when cash moves." },
  vendors: { name: 'Vendors and freelancers', text: 'They supply services to Vayron and are paid after their bills are approved.' },
  employees: { name: 'Employees', text: 'They do the work and receive their net pay after payroll is approved.' },
  tax: { name: 'Tax offices', text: 'They receive sales tax and payroll tax. The EOBI and SESSI offices are shown here too.' },
  petty: { name: 'Petty cash box', text: 'A small box of cash for small costs. The bank refills it as it is spent.' },
  totals: { name: 'Month totals', text: 'Cash in, cash out and what is left in the bank for the sample month.' },
  admin: { name: 'Admin', text: 'Keeps the companies, employees, users and caps. Every module uses these records.', opens: ['E2'] },
  attendance: { name: 'Attendance', text: 'Records the days worked. A supervisor checks them before payroll can start.', opens: ['7'] },
  payroll: { name: 'Payroll', text: 'Works out each salary, takes off the deductions and gives the net pay.', opens: ['7'] },
  outflow: { name: 'Outflow', text: 'Handles vendors, orders, bills, advances, staff repayments and petty cash.', opens: ['6', '8', 'E4', 'E5'] },
  inflow: { name: 'Inflow', text: 'Handles customers, contracts, invoices, receipts and investor money.', opens: ['4', '5', 'E3'] },
  control: { name: 'Control', text: 'Makes sure each payment has a maker, a checker and a signatory. It also matches the bank.', opens: ['8', '9', 'E6', 'E8'] },
  treasury: { name: 'Treasury', text: 'Looks after the bank accounts, transfers and the cash forecast.', opens: ['E7'] },
  accounting: { name: 'Accounting', text: 'Records every transaction under its head and makes the reports.', opens: ['3', '10', 'E1', 'E9', 'E10'] },

  // layer 3 (part C2)
  maker: { name: 'Accounts officer', text: 'The maker. This person enters the payment and cannot approve it.' },
  checker: { name: 'Finance manager', text: 'The checker. This person reviews the payment before it is signed.' },
  cfo: { name: 'CFO', text: 'The chief financial officer. Signs payments up to 50,000, which is an assumed limit.' },
  ceo: { name: 'CEO', text: 'The chief executive officer. Signs payments from 50,001 to 500,000, which is an assumed limit. Above that, and for payroll, the CFO and CEO sign together.' },
  hr: { name: 'HR', text: 'The team that looks after employees. HR is the maker for payroll.' },
  supervisor: { name: 'Supervisor', text: 'Checks the attendance and approves the month.' },
  contract: { name: 'Contract', text: 'The agreement with the customer. It comes before the work.' },
  invoice: { name: 'Invoice', text: 'A request for payment sent to a customer.' },
  taxheld: { name: 'Tax held back', text: 'Income tax the customer keeps back from the payment. Vayron records it as an asset.' },
  receipt: { name: 'Receipt', text: 'Shows that the customer has paid. It is matched to the invoice.' },
  order: { name: 'Purchase order', text: 'A promise to buy. Nothing enters the books yet.' },
  bill: { name: 'Bill', text: 'A request for payment from a vendor.' },
  calendar: { name: 'Attendance calendar', text: 'Shows the days worked. One unmarked day stops payroll.' },
  paysheet: { name: 'Pay sheet', text: 'Shows the salary, the deductions and the net pay.' },
  panel: { name: 'Debit and credit panel', text: 'Shows the two sides of a transaction. They are always equal.' },
  statement: { name: 'Bank statement', text: "The bank's own list of money in and out." },
  charge: { name: 'Bank charge', text: 'A fee taken by the bank. It is found during bank matching.' },
  trial: { name: 'Trial balance', text: 'A list of what is left under each head. Total debits equal total credits.' },
}

/** Layer 3: which words each picture opens. Pictures without approved words are not listed, so they cannot be clicked. */
const opens: Record<string, string> = {
  bank: 'c4-bank c5-bank c6-bank0 c6b-bank c7b-bank c8-bank c8b-bank ca-bank cab-bank x3-fc x5-bank x7-pkr x7-fc',
  investor: 'c4-investor', customers: 'c5-customer x3-for', vendors: 'c6b-vendor', employees: 'c7b-emp x5-emp', tax: 'c7b-off c8-tax',
  cc2: 'c4-cc c8-cc c8b-cc x9-cc', vayron: 'x9-v', petty: 'c6b-petty x5-box', totals: 'ca-in ca-out',
  admin: 'x2-admin', attendance: 'x2-att', payroll: 'c7-off c7-pay x2-pay', control: 'x2-con x6-shield', treasury: 'x7-tre', accounting: 'c5-acc c6-acc c7b-acc cac-acc',
  maker: 'c6b-maker c8b-maker', checker: 'c6b-checker c7b-fm c8b-checker x8-d3', cfo: 'c6b-sign x8-d7', ceo: 'c7b-sign c8b-ceo x8-d15', hr: 'c7b-hr', supervisor: 'c7-sup',
  contract: 'c5-contract', invoice: 'c5-invoice', taxheld: 'c5-slip', receipt: 'c5-receipt', order: 'c6-order x4-order', bill: 'c6-bill c6b-bill x4-bill',
  calendar: 'c7-cal', paysheet: 'c7b-sheet', statement: 'c9-bank x4-match', charge: 'c9-hit c9-new', trial: 'cac-tb xa-4',
}
export const pictures: Record<string, string> = Object.fromEntries(Object.entries(opens).flatMap(([topic, ids]) => ids.split(' ').map(id => [id, topic])))
/** The words a part of the scene opens, if it has any. */
export const topicOf = (id: string): string | undefined => pictures[id] ?? (id in info ? id : undefined)
/** The voice for those words: the name, then the text. */
export const infoFile = (topic: string) => `info-${topic}.mp3`
export const infoWords = (topic: string) => `${info[topic].name}. ${info[topic].text}`
