// The Explore chapters, E1 to E11: the approved words of SCRIPT.md, part B. The voice generator reads this file too.
// Keep these words the same as SCRIPT.md (tools/check-script.mjs compares them).
import { chapters as told, say, type Chapter } from './script.ts'

export const explore: Chapter[] = [
  {
    no: 101, id: 'E1', title: 'The 47 heads', layer: 3, module: 'accounting',
    sentences: [
      say('A head is a label for a type of money, and Vayron has 47 of them.', 'x1-*', [['47', 'x1-count']]),
      say('Eleven are assets, such as the bank, petty cash and receivable.', 'x1-*', [['Eleven', 'x1-assets', 'x1-assets-n']]),
      say('Seven are liabilities, such as payable, loans and customer advances.', 'x1-*', [['Seven', 'x1-liabilities', 'x1-liabilities-n']]),
      say('Three are equity: share capital, retained profit and dividends paid.', 'x1-*', [['Three', 'x1-equity', 'x1-equity-n']]),
      say('Retained profit is profit kept in the company, and a dividend is profit paid to owners.', 'x1-*', []),
      say('Five are income, such as project fees and support fees.', 'x1-*', [['Five', 'x1-income', 'x1-income-n']]),
      say('Twenty-one are expenses, in three parts.', 'x1-*', [['Twenty', 'x1-expenses', 'x1-expenses-n']]),
      say('The first part is the cost of delivering the work, such as technical staff and hosting.', 'x1-*', [['first', 'x1-p1']]),
      say('The second is the cost of running the company, such as rent and marketing.', 'x1-*', [['second', 'x1-p2']]),
      say('The third holds other costs, such as bank charges and income tax.', 'x1-*', [['third', 'x1-p3']]),
      say('Insurance here only means cover Vayron buys for its own office.', 'x1-*', [['Insurance', 'x1-ins']]),
    ],
  },
  {
    no: 102, id: 'E2', title: 'Admin', layer: 3, module: 'admin',
    sentences: [
      say('Admin is where the basic records are kept.', 'x2-*', [['Admin', 'x2-admin']]),
      say('It holds the companies, the employees, the users and the caps.', 'x2-*', [['companies', 'x2-e-rec', 'x2-box', 'x2-r1'], ['employees', 'x2-r2'], ['users', 'x2-r3'], ['caps', 'x2-r4']]),
      say('A cap is the highest amount a person can approve.', 'x2-*', [['highest', 'x2-cap']]),
      say('The employee record goes to Attendance, so days can be marked for that person.', 'x2-*', [['Attendance', 'x2-e-att', 'x2-att']]),
      say('Payroll reads the attendance, and it reads the salary straight from Admin.', 'x2-*', [['Payroll', 'x2-e-pay', 'x2-pay'], ['salary', 'x2-sal']]),
      say('Users and caps go to Control, so it knows who may approve what.', 'x2-*', [['Control', 'x2-e-con', 'x2-con']]),
      say('Every other module uses these records too.', 'x2-*', [['Every', 'x2-all']]),
    ],
  },
  {
    no: 103, id: 'E3', title: 'When a customer payment is not simple', layer: 3, module: 'inflow',
    sentences: [
      say('Not every customer payment is simple.', 'x3-*', []),
      say('If an invoice is wrong, a credit note corrects it.', 'x3-*', [['wrong', 'x3-wrong'], ['credit note', 'x3-e-cn', 'x3-cn']]),
      say('If the customer pays only part, the rest stays as a balance.', 'x3-*', [['part', 'x3-part', 'x3-rest']]),
      say('If the customer pays early, that is an advance, and Vayron owes the work until it is done.', 'x3-*', [['early', 'x3-early'], ['owes', 'x3-owed']]),
      say('If payment is late, a reminder is sent.', 'x3-*', [['late', 'x3-late'], ['reminder', 'x3-e-rem', 'x3-rem']]),
      say('If a customer never pays, the amount becomes a bad debt, which is a cost.', 'x3-*', [['bad debt', 'x3-e-bad', 'x3-bad']]),
      say('No cash moves for a bad debt.', 'x3-*', [['cash', 'x3-nocash']]),
      say('We also assume Vayron may have foreign customers.', 'x3-*', [['foreign', 'x3-assumed', 'x3-for']]),
      say('They pay into a foreign currency account, and a change in the exchange rate can bring a gain or a loss.', 'x3-*', [['foreign currency', 'x3-e-fc', 'x3-fc'], ['exchange', 'x3-gain']]),
    ],
  },
  {
    no: 104, id: 'E4', title: 'Buying step by step', layer: 3, module: 'outflow',
    sentences: [
      say('Buying starts with a purchase order, which is a promise to buy.', 'x4-*', [['purchase', 'x4-order']]),
      say('Nothing enters the books yet.', 'x4-*', [['Nothing', 'x4-none']]),
      say('The service is confirmed as done, and the bill arrives.', 'x4-*', [['confirmed', 'x4-e1', 'x4-service'], ['bill', 'x4-e2', 'x4-bill']]),
      say('The order, the confirmation and the bill are compared.', 'x4-*', [['compared', 'x4-e3', 'x4-compare']]),
      say('If they do not agree, the bill goes back to be settled.', 'x4-*', [['goes back', 'x4-e-back', 'x4-back']]),
      say('If they agree, the payment goes for approval.', 'x4-*', [['approval', 'x4-e4', 'x4-appr']]),
      say('A payment run then pays all approved bills together, by bank transfer or cheque.', 'x4-*', [['payment run', 'x4-e5', 'x4-run']]),
      say('Paying a vendor early is an advance, and it is not a cost until the bill arrives.', 'x4-*', [['early', 'x4-adv'], ['cost', 'x4-advtag']]),
      say('At the end, each payment is matched to the bank statement.', 'x4-*', [['matched', 'x4-e6', 'x4-match']]),
    ],
  },
  {
    no: 105, id: 'E5', title: 'Petty cash and staff repayments', layer: 3, module: 'outflow',
    sentences: [
      say('Petty cash is a small box with a fixed amount.', 'x5-*', [['Petty', 'x5-box']]),
      say('In our sample, 10,000 moves from the bank to the box.', 'x5-*', [['10,000', 'x5-bank', 'x5-e-fill', 'x5-a1']], { dock: true }),
      say('The petty cash head is debited, and the bank is credited.', 'x5-*', [['petty', 'txn-7'], ['debited', 'txn-7-lines'], ['credited', 'txn-7-bank']], { dock: true }),
      say("This is not an expense, because the money is still Vayron's.", 'x5-*', [['not', 'x5-not']], { dock: true }),
      say('Then 1,500 is spent on office supplies.', 'x5-*', [['1,500', 'x5-e-buy', 'x5-sup', 'x5-a2']], { dock: true }),
      say('Now it is an expense: the office supplies head is debited, and petty cash is credited.', 'x5-*', [['Now', 'txn-8'], ['expense', 'x5-exp'], ['debited', 'txn-8-lines', 'txn-8-bank']], { dock: true }),
      say('That leaves 8,500 in the box, and the bank refills it as it is spent.', 'x5-*', [['8,500', 'x5-left']], { dock: true }),
      say('Sometimes an employee pays from their own pocket.', 'x5-*', [['Sometimes', 'x5-sample'], ['employee', 'x5-emp']], { hide: ['txn-7', 'txn-8'] }),
      say('With a receipt and approval, Vayron pays them back, and this is called a reimbursement.', 'x5-*', [['receipt', 'x5-e-rec', 'x5-rec'], ['approval', 'x5-e-app', 'x5-app'], ['pays', 'x5-e-pay', 'x5-paid'], ['reimbursement', 'x5-none']]),
    ],
  },
  {
    no: 106, id: 'E6', title: 'Payment safety rules', layer: 3, module: 'control',
    sentences: [
      say('Four rules keep payments safe.', 'x6-*', [['Four', 'x6-shield']]),
      say('First, no one approves a payment they entered.', 'x6-*', [['no one', 'x6-r1']]),
      say("Second, no one can change a vendor's bank details and also approve the payment.", 'x6-*', [['change', 'x6-r2']]),
      say('Third, records are cancelled with a reason, never deleted.', 'x6-*', [['cancelled', 'x6-r3']]),
      say('Fourth, the cap counts everything paid to the same payee in one day, so a large payment cannot be split.', 'x6-*', [['cap', 'x6-r4']]),
      say('Each payment also has a status, so anyone can see where it is.', 'x6-*', [['status', 'x6-st']]),
      say('It starts as a draft, then it is checked, approved, sent to the bank and matched.', 'x6-*', [['draft', 'x6-s-st1'], ['checked', 'x6-s-st2'], ['approved', 'x6-s-st3'], ['sent', 'x6-s-st4'], ['matched', 'x6-s-st5']]),
      say('A payment can also be rejected.', 'x6-*', [['rejected', 'x6-rej']]),
    ],
  },
  {
    no: 107, id: 'E7', title: 'Treasury', layer: 3, module: 'treasury',
    sentences: [
      say('Treasury looks after the bank accounts.', 'x7-*', [['Treasury', 'x7-tre']]),
      say('There is one account in rupees and one in foreign currency.', 'x7-*', [['rupees', 'x7-pkr'], ['foreign', 'x7-fc']]),
      say("Moving money between Vayron's own accounts is neither cash in nor cash out.", 'x7-*', [['Moving', 'x7-e-go', 'x7-e-back'], ['neither', 'x7-neither']]),
      say('Treasury also makes a cash forecast, which is a view of the money expected in and out.', 'x7-*', [['forecast', 'x7-fore']]),
      say('At first, we propose that the system only looks at the bank account.', 'x7-*', [['only looks', 'x7-ro', 'x7-rotag']]),
      say('It can show balances and transactions, but it cannot pay.', 'x7-*', [['show', 'x7-shows'], ['cannot', 'x7-cannot']]),
      say('The bank itself is not chosen yet.', 'x7-*', [['not chosen', 'x7-notyet']]),
    ],
  },
  {
    no: 108, id: 'E8', title: 'Bank matching: other results', layer: 3, module: 'control',
    sentences: [
      say("Bank matching compares each line of the bank statement with Vayron's records.", 'x8-*', [['statement', 'x8-list']]),
      say('There are three possible results.', 'x8-*', [['three', 'x8-three']]),
      say('A line can match.', 'x8-*', [['match', 'x8-ok']]),
      say("It can be missing from Vayron's books, such as a bank charge, so a record is added.", 'x8-*', [['missing', 'x8-books'], ['bank charge', 'x8-added']]),
      say('Or it can be missing at the bank, such as a cheque not yet cashed, so it waits.', 'x8-*', [['missing', 'x8-bank'], ['waits', 'x8-waits']]),
      say('If an item stays unmatched, the finance manager is told after 3 days, the CFO after 7 and the CEO after 15.', 'x8-*', [['finance manager', 'x8-d3'], ['CFO', 'x8-e1', 'x8-d7'], ['CEO', 'x8-e2', 'x8-d15']]),
      say("One thing can look strange: a deposit is a debit in Vayron's books, but a credit on the bank's statement.", 'x8-*', [['debit', 'x8-ours'], ['credit', 'x8-theirs']]),
      say('That is because the bank owes that money to Vayron.', 'x8-*', [['owes', 'x8-why']]),
    ],
  },
  {
    no: 109, id: 'E9', title: 'Group balances', layer: 3, module: 'accounting',
    sentences: [
      say('When Vayron and Crescent Care deal with each other, both record the same event.', 'x9-*', [['Vayron', 'x9-v'], ['Crescent Care', 'x9-cc'], ['same event', 'x9-e1', 'x9-e2', 'x9-event']]),
      say('One company shows due from group, which means money it will receive.', 'x9-*', [['due from', 'x9-from']]),
      say('The other shows due to group, which means money it must pay.', 'x9-*', [['due to', 'x9-to']]),
      say('When the whole group is added up, the two cancel out.', 'x9-*', [['cancel', 'x9-cancel']]),
      say('A loan between them is shown under loans instead, and it also cancels out.', 'x9-*', [['loans', 'x9-loans']]),
      say('The service fee is an expense for Vayron.', 'x9-*', [['service fee', 'x9-fee']]),
      say('Repaying the loan is not an expense, but the mark-up on it is.', 'x9-*', [['loan', 'x9-loan'], ['mark-up', 'x9-mark']]),
      say('A dividend is a share of profit paid to owners, and none was paid in the sample month.', 'x9-*', [['dividend', 'x9-div']]),
    ],
  },
  {
    no: 110, id: 'E10', title: 'Closing the month', layer: 3, module: 'accounting',
    sentences: [
      say('At the end of each month, the books are closed in five steps.', 'xa-*', [['closed', 'xa-title']]),
      say('First, match the bank.', 'xa-*', [['match', 'xa-1']]),
      say('Second, record any missing costs.', 'xa-*', [['missing', 'xa-e1', 'xa-2']]),
      say('Third, check the balances with the group.', 'xa-*', [['group', 'xa-e2', 'xa-3']]),
      say('Fourth, review the trial balance, the list of what is left under each head.', 'xa-*', [['trial', 'xa-e3', 'xa-4']]),
      say('Fifth, lock the month.', 'xa-*', [['lock', 'xa-e4', 'xa-5']]),
      say('Some costs move no cash at all.', 'xa-*', [['no cash', 'xa-none']]),
      say('Depreciation is equipment losing value, and a bad debt is an invoice that a customer will never pay.', 'xa-*', [['Depreciation', 'xa-dep'], ['bad debt', 'xa-bad']]),
    ],
  },
  {
    no: 111, id: 'E11', title: 'Assumed or not decided', layer: 3, module: 'accounting',
    sentences: [
      say('Some points in this design are assumed.', 'xb-*', [['assumed', 'xb-as']]),
      say('Crescent Care as the holding company is assumed.', 'xb-*', [['Crescent Care', 'xb-a1']]),
      say('So are the payment limits, the role names and the foreign customers.', 'xb-*', [['payment limits', 'xb-a2'], ['role names', 'xb-a3'], ['foreign', 'xb-a4']]),
      say('Some points are not known yet.', 'xb-*', [['not known', 'xb-no']]),
      say('The names of the other companies are not known.', 'xb-*', [['names', 'xb-n1']]),
      say('The bank and the technology are not decided.', 'xb-*', [['bank', 'xb-n2'], ['technology', 'xb-n3']]),
      say('An accountant must confirm the tax, EOBI and SESSI rates.', 'xb-*', [['accountant', 'xb-acc']]),
    ],
  },
]

/** Every chapter that can be played: the tour first, then Explore. */
export const chapters: Chapter[] = [...told, ...explore]
