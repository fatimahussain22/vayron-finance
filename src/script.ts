// The approved narration and what appears on screen with each sentence.
// The voice generator (tools/voice/generate.mjs) reads this file too, so keep it free of imports.
// Only approved chapters belong here: everything in this file, in explore.ts and in info.ts gets recorded.

/** At the word `at`, the ids in `show` appear one after another; the last lands as the word is spoken.
 *  `camera` moves the view first. `run` sends coins or dots along arrows that are already drawn. `hide` takes parts away. */
export type Cue = { at: string; show?: string[]; hide?: string[]; camera?: string[]; run?: string[] }
/** `dock` keeps the right of the screen free for the debit and credit panel (parts named txn-<number>). */
export type Sentence = { text: string; camera: string[]; cues: Cue[]; hide?: string[]; dock?: boolean }
/** `id` is for the Explore chapters, such as E1. A camera name such as 'c7-*' means every part whose name starts with c7-. */
export type Chapter = { no: number; id?: string; title: string; layer: 1 | 2 | 3; module?: 'admin' | 'attendance' | 'payroll' | 'inflow' | 'outflow' | 'control' | 'treasury' | 'accounting'; sentences: Sentence[] }
/** A sentence in short form: its words, where the camera looks, then [word, part, part, ...]. A part written -name is taken away. */
export const say = (text: string, camera: string, cues: [string, ...string[]][], more: Partial<Sentence> = {}): Sentence => ({
  text, camera: camera.split(', '), ...more,
  cues: cues.map(([at, ...ids]) => ({ at, show: ids.filter(i => !i.startsWith('-')), hide: ids.filter(i => i.startsWith('-')).map(i => i.slice(1)) })),
})

export const presentationTitle = 'Vayron: How Our Money Flows'

const all = ['panel-in', 'panel-out', 'panel-vayron']
const group = ['cc', 'vayron-ring', 'co-d', 'tag-d']
const cashIn = ['e-cust-bank', 'e-inv-bank', 'e-cc-bank']
const cashOut = ['e-bank-vendors', 'e-bank-emp', 'e-bank-tax', 'e-bank-petty', 'e-bank-cc']
const checks = ['e-out-control', 'e-pay-control', 'e-control-tre']
const records = ['e-in-acc', 'e-tre-acc', 'e-out-acc', 'e-pay-acc']

const heads5 = ['c3-on-assets', 'c3-on-expenses', 'c3-amount']
const board4 = ['c4-terms', 'c4-cc', 'c4-bank', 'c4-sample']
const board5 = ['c5-st1', 'c5-contract', 'c5-acc', 'c5-owed', 'c5-receipt', 'c5-slip', 'c5-same']
const board6 = ['c6-order', 'c6-st1', 'c6-bank0', 'c6-same', 'c6-sample']
const board6b = ['c6b-bill', 'c6b-sample', 'c6b-bank', 'c6b-supplies']
const people = ['c6b-bill', 'c6b-sample', 'c6b-bank', 'c6b-assumed']
// txn-<n> shows the panel, txn-<n>-lines fills in debit and credit together, and txn-<n>-bank shows the bank balance.

export const chapters: Chapter[] = [
  {
    no: 1, title: 'Welcome: one company in a group', layer: 1,
    sentences: [
      { text: 'This is Vayron: How Our Money Flows.', camera: ['intro'], cues: [{ at: 'This', show: ['intro'] }] },
      { text: 'It is a proposed design, not a working system.', camera: ['intro'], cues: [{ at: 'proposed design', show: ['intro-tag'] }] },
      {
        text: 'We assume Crescent Care is the holding company, which means it owns the companies below it.',
        hide: ['intro', 'intro-tag'], camera: group,
        cues: [{ at: 'Crescent Care', show: ['cc'] }, { at: 'holding company', show: ['cc-tag', 'cc-assumed'] }],
      },
      {
        text: 'Vayron is one of them, and it sells services only.', camera: group,
        cues: [{ at: 'Vayron', show: ['e-cc-v', 'vayron'] }, { at: 'services only', show: ['vayron-tag'] }],
      },
      {
        text: 'Companies B, C and D only hold a place, so today we open Vayron.', camera: group,
        cues: [
          { at: 'B,', show: ['e-cc-b', 'co-b'] }, { at: 'C and', show: ['e-cc-c', 'co-c'] }, { at: 'D only', show: ['e-cc-d', 'co-d'] },
          { at: 'hold a place', show: ['tag-b', 'tag-c', 'tag-d'] }, { at: 'open Vayron', show: ['vayron-ring'] },
        ],
      },
    ],
  },
  {
    no: 2, title: 'Inside Vayron', layer: 2,
    sentences: [
      { text: "Vayron's money moves through the bank.", camera: all, cues: [{ at: 'Vayron', show: ['panel-vayron'] }, { at: 'bank', show: ['bank'] }] },
      {
        text: 'It comes in from customers, an outside investor and Crescent Care.', camera: ['customers', 'investor', 'bank', 'tag-in'],
        cues: [
          { at: 'comes in', show: ['panel-in', 'tag-in'] },
          { at: 'customers', show: ['customers', 'e-cust-bank'] },
          { at: 'investor', show: ['investor', 'e-inv-bank'] },
          { at: 'Crescent Care', camera: ['panel-in', 'panel-group', 'bank'], show: ['panel-group', 'cc2', 'e-cc-bank', 'tag-group-in'] },
        ],
      },
      {
        text: 'It goes out to vendors, who are suppliers, and to employees, tax offices and a petty cash box.', camera: ['bank', 'panel-out'],
        cues: [
          { at: 'goes out', show: ['panel-out', 'tag-out'] },
          { at: 'vendors', show: ['e-bank-vendors', 'vendors'] },
          { at: 'employees', show: ['e-bank-emp', 'employees'] },
          { at: 'tax offices', show: ['e-bank-tax', 'tax'] },
          { at: 'petty cash', show: ['e-bank-petty', 'petty'] },
        ],
      },
      { text: 'Some also goes back to Crescent Care.', camera: ['panel-in', 'panel-group', 'bank'], cues: [{ at: 'back', show: ['tag-group-out', 'e-bank-cc'] }] },
      { text: 'Eight modules, or parts of the system, look after this money.', camera: all, cues: [{ at: 'modules', show: ['tag-modules'] }] },
      {
        text: 'Admin keeps the basic records, and every module uses them.', camera: ['admin', 'control', 'attendance'],
        cues: [{ at: 'Admin', show: ['admin'] }, { at: 'module uses', show: ['e-admin-control', 'control', 'e-admin-att', 'attendance'] }],
      },
      { text: 'Attendance sends the days worked to Payroll, which works out salaries.', camera: ['admin', 'control', 'attendance', 'payroll'], cues: [{ at: 'Payroll', show: ['e-att-pay', 'payroll'] }] },
      {
        text: 'Payroll and Outflow, which handles buying, send their payments to Control.', camera: ['payroll', 'outflow', 'control'],
        cues: [{ at: 'Outflow', show: ['outflow'] }, { at: 'Control', show: ['e-pay-control', 'e-out-control'] }],
      },
      {
        text: 'Control checks each payment and passes it to Treasury, which watches the bank.', camera: ['control', 'treasury', 'bank'],
        cues: [{ at: 'Treasury', show: ['e-control-tre', 'treasury'] }, { at: 'bank', show: ['e-bank-tre'] }],
      },
      {
        text: 'Inflow tells Treasury what customers and investors have paid.', camera: ['inflow', 'treasury', 'bank'],
        cues: [{ at: 'Inflow', show: ['inflow'] }, { at: 'Treasury', show: ['e-in-tre'] }],
      },
      {
        text: 'Accounting records it all and makes the reports.', camera: ['inflow', 'payroll', 'accounting'],
        cues: [{ at: 'Accounting', show: ['accounting'] }, { at: 'makes', show: records }],
      },
    ],
  },
  {
    no: 3, title: 'Heads: a label for every amount', layer: 3, module: 'accounting',
    sentences: [
      { text: 'Every amount gets a head, which is a label for a type of money.', camera: heads5, cues: [{ at: 'amount', show: ['c3-sample', 'c3-amount'] }, { at: 'head', show: ['c3-tag'] }] },
      {
        text: 'There are 47 heads, in five groups.', camera: heads5,
        cues: [{ at: '47', show: ['c3-count'] }, { at: 'groups', show: ['assets', 'liabilities', 'equity', 'income', 'expenses'].map(g => `c3-cab-${g}`) }],
      },
      { text: 'Assets are what Vayron owns or is owed.', camera: heads5, cues: [{ at: 'Assets', show: ['c3-on-assets'] }, { at: 'owns', show: ['c3-name-assets'] }] },
      { text: 'Liabilities are what it owes.', camera: heads5, cues: [{ at: 'Liabilities', show: ['c3-on-liabilities'] }, { at: 'what', show: ['c3-name-liabilities'] }] },
      { text: "Equity is the owners' share.", camera: heads5, cues: [{ at: 'Equity', show: ['c3-on-equity'] }, { at: 'owners', show: ['c3-name-equity'] }] },
      {
        text: 'Income is what it earns, and expenses are its costs.', camera: heads5,
        cues: [{ at: 'Income', show: ['c3-on-income'] }, { at: 'what', show: ['c3-name-income'] }, { at: 'expenses', show: ['c3-on-expenses'] }, { at: 'costs', show: ['c3-name-expenses'] }],
      },
      { text: 'For example, money in the bank is an asset, and rent is an expense.', camera: heads5, cues: [{ at: 'bank', show: ['c3-ex-bank'] }, { at: 'rent', show: ['c3-ex-rent'] }] },
    ],
  },
  {
    no: 4, title: 'Money in: investor and loan', layer: 3, module: 'inflow',
    sentences: [
      {
        text: 'In our sample month, an outside investor puts in 1,000,000 rupees.', camera: board4,
        cues: [{ at: 'sample', show: ['c4-sample'] }, { at: 'investor', show: ['c4-terms', 'c4-e-terms', 'c4-investor'] }, { at: '1,000,000', show: ['c4-bank', 'c4-e-inv', 'c4-in1'] }],
      },
      { text: 'Every transaction has two equal sides, called debit and credit.', dock: true, camera: board4, hide: ['c4-sample'], cues: [{ at: 'two', show: ['txn-1'] }] },
      { text: 'Debit shows where the money went.', dock: true, camera: board4, cues: [{ at: 'where', show: ['txn-1-debit'] }] },
      { text: 'Credit shows where it came from.', dock: true, camera: board4, cues: [{ at: 'where', show: ['txn-1-credit'] }] },
      {
        text: 'Here the bank is debited, and share capital, the money owners put in, is credited.', dock: true, camera: board4,
        cues: [{ at: 'bank', run: ['c4-e-inv'] }, { at: 'debited', show: ['txn-1-lines', 'txn-1-bank'] }],
      },
      { text: 'Next, Crescent Care lends 200,000.', dock: true, camera: board4, cues: [{ at: 'Crescent Care', show: ['c4-cc'] }, { at: '200,000', show: ['c4-e-cc', 'c4-in2'] }] },
      { text: 'The bank is debited again, and the loans head is credited.', dock: true, camera: board4, cues: [{ at: 'The', show: ['txn-2'] }, { at: 'debited', show: ['txn-2-lines'] }] },
      { text: 'The bank now holds 1,200,000.', dock: true, camera: board4, cues: [{ at: '1,200,000', show: ['txn-2-bank', 'c4-holds'] }] },
      {
        text: 'But none of this is income: the investor now owns a share, and the loan must be paid back.', dock: true, camera: board4,
        cues: [{ at: 'income', show: ['c4-not'] }, { at: 'share', show: ['c4-share'] }, { at: 'paid back', show: ['c4-back'] }],
      },
    ],
  },
  {
    no: 5, title: 'Money in: a customer pays', layer: 3, module: 'inflow',
    sentences: [
      {
        text: 'Vayron agrees a contract with a customer and does the work.', camera: board5,
        cues: [{ at: 'contract', show: ['c5-contract'] }, { at: 'customer', show: ['c5-customer'] }, { at: 'work', show: ['c5-e-work', 'c5-work', 'c5-st1'] }],
      },
      {
        text: 'It sends an invoice, a request for payment, for 206,000.', camera: board5,
        cues: [{ at: 'invoice', show: ['c5-st2', 'c5-e-inv', 'c5-invoice'] }, { at: '206,000', show: ['c5-sample', 'c5-st3', 'c5-e-cust'] }],
      },
      { text: 'That includes 6,000 of sales tax, collected for the government.', camera: board5, cues: [{ at: '6,000', show: ['c5-tax'] }] },
      { text: 'The invoice reaches Accounting before any cash moves.', camera: board5, cues: [{ at: 'Accounting', show: ['c5-e-acc', 'c5-acc'] }, { at: 'before', show: ['c5-before'] }] },
      { text: 'Receivable, the money customers owe Vayron, is debited.', dock: true, camera: board5, hide: ['c5-sample'], cues: [{ at: 'Receivable', show: ['txn-3'] }, { at: 'customers', show: ['c5-rec'] }, { at: 'debited', show: ['txn-3-lines'] }] },
      { text: 'The project fees head and the sales tax payable head are credited.', dock: true, camera: board5, cues: [] },
      { text: 'Payable means money Vayron still owes.', dock: true, camera: board5, cues: [{ at: 'still', show: ['c5-owed'] }] },
      { text: 'The bank has not changed yet.', dock: true, camera: board5, cues: [{ at: 'bank', show: ['c5-bank'] }, { at: 'not', show: ['txn-3-bank', 'c5-same'] }] },
      {
        text: 'Later, the customer holds back 8,000 as income tax and pays 198,000.', dock: true, camera: board5, hide: ['c5-same'],
        cues: [{ at: '8,000', show: ['c5-e-slip', 'c5-slip', 'c5-amt8'] }, { at: '198,000', show: ['c5-e-bank', 'c5-amt198'] }],
      },
      {
        text: 'The bank and the tax held back are debited, and receivable is credited.', dock: true, camera: board5, hide: ['c5-rec'],
        cues: [{ at: 'The', show: ['txn-4'] }, { at: 'debited', show: ['txn-4-lines'] }, { at: 'credited', show: ['c5-e-rec', 'c5-receipt', 'c5-st4'] }],
      },
      { text: 'The bank rises to 1,398,000.', dock: true, camera: board5, cues: [{ at: '1,398,000', show: ['txn-4-bank', 'c5-holds'] }] },
    ],
  },
  {
    no: 6, title: 'Money out: paying a bill', layer: 3, module: 'outflow',
    sentences: [
      { text: 'Vayron orders internet service, and a bill for 5,000 arrives.', camera: board6, cues: [{ at: 'orders', show: ['c6-order'] }, { at: '5,000', show: ['c6-sample', 'c6-bill', 'c6-st1'] }] },
      {
        text: 'The order, the proof of service and the bill must all agree.', camera: board6,
        cues: [{ at: 'proof', show: ['c6-service'] }, { at: 'must', show: ['c6-e-order', 'c6-e-service', 'c6-e-bill'] }, { at: 'agree', show: ['c6-agree', 'c6-st2'] }],
      },
      { text: 'The bill reaches Accounting before any cash moves.', camera: board6, cues: [{ at: 'Accounting', show: ['c6-e-acc', 'c6-acc'] }, { at: 'before', show: ['c6-before'] }] },
      { text: 'The utilities and internet head is debited, and the payable head is credited.', dock: true, camera: board6, hide: ['c6-sample'], cues: [{ at: 'The', show: ['txn-5'] }, { at: 'debited', show: ['txn-5-lines'] }] },
      { text: 'The bank has not changed yet.', dock: true, camera: board6, cues: [{ at: 'bank', show: ['c6-bank0'] }, { at: 'not', show: ['txn-5-bank', 'c6-same'] }] },
      { text: 'Next, the payment goes through three people.', camera: people, hide: ['txn-5'], cues: [{ at: 'payment', show: ['c6b-sample', 'c6b-st1', 'c6b-st2', 'c6b-bill'] }] },
      {
        text: 'The maker enters it, the checker reviews it, and the signatory gives the final yes.', camera: people,
        cues: [{ at: 'maker', show: ['c6b-e-maker', 'c6b-maker'] }, { at: 'checker', show: ['c6b-e-checker', 'c6b-checker'] }, { at: 'signatory', show: ['c6b-e-sign', 'c6b-sign'] }, { at: 'yes', show: ['c6b-st3'] }],
      },
      { text: 'For this small amount, the signatory is the CFO, the chief financial officer.', camera: people, cues: [{ at: 'small amount', show: ['c6b-cap', 'c6b-assumed'] }, { at: 'CFO', show: ['c6b-cfo'] }] },
      {
        text: 'Now it is paid: the payable head is debited, the bank is credited, and 1,393,000 is left.', dock: true, camera: board6b, hide: ['c6b-sample', 'c6b-cap', 'c6b-assumed'],
        cues: [
          { at: 'paid', show: ['c6b-e-bank', 'c6b-bank'] }, { at: 'debited', show: ['txn-6', 'txn-6-lines'] },
          { at: 'bank is', show: ['c6b-e-vendor', 'c6b-vendor', 'c6b-amt5', 'c6b-st4'] }, { at: '1,393,000', show: ['txn-6-bank'] },
        ],
      },
      {
        text: 'Then 10,000 fills the petty cash box, used for small costs, and 1,500 of it buys office supplies.', dock: true, camera: board6b,
        cues: [
          { at: 'Then', show: ['txn-7'] }, { at: '10,000', show: ['txn-7-lines', 'txn-7-bank'] }, { at: 'petty cash', show: ['c6b-e-petty', 'c6b-petty', 'c6b-amt10'] },
          { at: '1,500', show: ['txn-8', 'txn-8-lines', 'txn-8-bank'] }, { at: 'office', show: ['c6b-e-supplies', 'c6b-supplies', 'c6b-amt15'] },
        ],
      },
    ],
  },
  {
    no: 7, title: 'Attendance and payroll', layer: 3, module: 'payroll',
    sentences: [
      say('Attendance is marked every day.', 'c7-*', [['Attendance', 'c7-cal', 'c7-key'], ['every', 'c7-w1', 'c7-w2', 'c7-w3', 'c7-st1']]),
      say('Here, one day was never marked, so payroll stops and the month is sent back.', 'c7-*', [
        ['never', 'c7-miss', 'c7-never'], ['stops', 'c7-gate', 'c7-e-gate', 'c7-stop', 'c7-off', 'c7-offtag'], ['sent back', 'c7-e-back', 'c7-sup', 'c7-back'],
      ]),
      say('Once it is fixed, the supervisor approves the month.', 'c7-*', [['fixed', '-c7-miss', '-c7-never', 'c7-fix'], ['approves', '-c7-stop', '-c7-back', '-c7-off', '-c7-offtag', 'c7-ok', 'c7-open', 'c7-st2', 'c7-e-pay', 'c7-pay', 'c7-go']]),
      say('The salary is 90,000, but two unpaid absences bring it to 84,000.', 'c7b-sheet, c7b-sample, c7b-sign, c7b-st3', [['salary', 'c7b-sheet', 'c7b-sample'], ['90,000', 'c7b-r1'], ['two unpaid', 'c7b-r2'], ['84,000', 'c7b-r3']]),
      say('Then come deductions, the amounts taken off: income tax, and EOBI, the government pension scheme.', 'c7b-sheet, c7b-sample, c7b-sign, c7b-st3', [['income tax', 'c7b-r4'], ['EOBI', 'c7b-r5']]),
      say("The employee's net pay, the amount received, is 82,593.", 'c7b-sheet, c7b-sample, c7b-sign, c7b-st3', [['82,593', 'c7b-r6', 'c7b-st1']]),
      say('HR enters the payroll, the finance manager checks it, and the CFO and CEO sign together.', 'c7b-sheet, c7b-sample, c7b-sign, c7b-st3', [['HR', 'c7b-e-hr', 'c7b-hr'], ['finance', 'c7b-e-fm', 'c7b-fm'], ['CFO', 'c7b-e-sign', 'c7b-sign'], ['together', 'c7b-st2']]),
      say('Payroll reaches Accounting before any cash moves.', 'c7b-sheet, c7b-sample, c7b-sign, c7b-acc', [['Accounting', 'c7b-e-acc', 'c7b-acc'], ['before', 'c7b-before']]),
      say('The technical staff salaries head is debited, and the amounts still owed are credited as payables.', 'c7b-*', [['The', 'txn-9'], ['debited', 'txn-9-lines']], { dock: true, hide: ['c7b-sample'] }),
      say('The bank has not changed yet.', 'c7b-*', [['bank', 'c7b-bank'], ['not', 'txn-9-bank', 'c7b-same']], { dock: true }),
      say('The company also owes its own share of EOBI.', 'c7b-*', [['The', 'txn-10'], ['own', 'c7b-own'], ['EOBI', 'txn-10-lines', 'txn-10-bank']], { dock: true }),
      say("It pays into SESSI too, Sindh's scheme for workers' medical care and injury, but our sample has no amount for that.", 'c7b-*', [['SESSI', 'c7b-sessi']], { dock: true }),
      say('Now the salary, the tax and EOBI are paid: the payables are debited, and the bank is credited.', 'c7b-*', [
        ['Now', 'txn-11'], ['Now the', 'c7b-e-bank'], ['salary', 'txn-11-lines'], ['tax and', 'txn-11-bank'], ['salary,', 'c7b-e-emp', 'c7b-emp', 'c7b-amt1'], ['EOBI', 'c7b-e-off', 'c7b-off', 'c7b-amt2'],
        ['payables', 'txn-12'], ['debited', 'txn-12-lines'], ['credited', 'c7b-st3'],
      ], { dock: true, hide: ['c7b-same'] }),
      say('The bank falls to 1,296,965.', 'c7b-*', [['1,296,965', 'txn-12-bank'], ['965', 'c7b-holds']], { dock: true }),
    ],
  },
  {
    no: 8, title: 'Bigger amounts, higher signatory', layer: 3, module: 'outflow',
    sentences: [
      say('The 6,000 of sales tax is paid to the government.', 'c8-*', [['The', 'txn-13', 'c8-bank'], ['sales tax', 'c8-e-tax', 'c8-tax', 'c8-amt1'], ['paid', 'txn-13-lines'], ['government', 'txn-13-bank']], { dock: true }),
      say('Crescent Care gets a service fee of 10,000 for shared support.', 'c8-*', [['Crescent', 'txn-14'], ['service fee', 'c8-e-cc', 'c8-cc', 'c8-amt2'], ['10,000', 'txn-14-lines'], ['support', 'txn-14-bank']], { dock: true }),
      say('Vayron also repays 50,000 of the loan, plus 2,000 of mark-up, the cost of borrowing.', 'c8b-st1, c8b-assumed, c8b-doc, c8b-ceo', [
        ['repays', 'c8b-sample', 'c8b-doc'], ['50,000', 'c8b-r1'], ['2,000', 'c8b-r2'], ['mark-up', 'c8b-r3'], ['cost', 'c8b-e-maker', 'c8b-maker', 'c8b-st1'], ['borrowing', 'c8b-e-checker', 'c8b-checker', 'c8b-st2'],
      ], { hide: ['txn-13', 'txn-14'] }),
      say('The CFO can sign up to 50,000, but this is 52,000, so the CEO signs.', 'c8b-st1, c8b-assumed, c8b-doc, c8b-ceo', [['up to', 'c8b-one', 'c8b-assumed'], ['52,000', 'c8b-two'], ['CEO', 'c8b-e-ceo', 'c8b-ceo'], ['signs', 'c8b-st3']]),
      say('Above 500,000, both sign together, and all these limits are assumed.', 'c8b-st1, c8b-assumed, c8b-doc, c8b-ceo', [['Above', 'c8b-three']]),
      say('The loans head and the mark-up head are debited, and the bank is credited.', 'c8b-*', [['The', 'txn-15'], ['debited', 'txn-15-lines'], ['bank', 'c8b-e-bank', 'c8b-bank', 'c8b-st4'], ['credited', 'c8b-e-cc', 'c8b-cc', 'c8b-amt']], { dock: true, hide: ['c8b-sample'] }),
      say('The bank falls to 1,228,965.', 'c8b-*', [['1,228,965', 'txn-15-bank'], ['965', 'c8b-holds']], { dock: true }),
    ],
  },
  {
    no: 9, title: 'Bank matching', layer: 3, module: 'control',
    sentences: [
      say('The bank sends a statement, its own list of money in and out.', 'c9-*', [['statement', 'c9-sample', 'c9-bank'], ['list', 'c9-b', 'c9-sum']]),
      say('Vayron compares each line with its records.', 'c9-*', [['Vayron', 'c9-books'], ['compares', 'c9-v', 'c9-old'], ['line', 'c9-t1'], ['records', 'c9-t2']]),
      say("One line is missing from Vayron's books: a bank charge of 500.", 'c9-*', [['missing', 'c9-gap'], ['bank charge', 'c9-hit']]),
      say('So it is added: the bank charges head is debited, and the bank is credited.', 'c9-*', [['So', 'txn-16'], ['added', '-c9-gap', 'c9-new'], ['debited', 'txn-16-lines']], { dock: true, hide: ['c9-sample'] }),
      say('Now both sides agree on 1,228,465.', 'c9-*', [['both', 'c9-t3'], ['agree', '-c9-old', 'c9-end', 'c9-agree'], ['1,228,465', 'txn-16-bank']], { dock: true }),
    ],
  },
  {
    no: 10, title: 'The month in one view', layer: 3, module: 'accounting',
    sentences: [
      say('In total, 1,398,000 came in.', 'ca-*', [['total', 'ca-sample'], ['1,398,000', 'ca-in'], ['came', 'ca-e-in', 'ca-bank']]),
      say('The investor gave 1,000,000, the loan was 200,000, and the customer paid 198,000.', 'ca-*', [['1,000,000', 'ca-i1'], ['200,000', 'ca-i2'], ['198,000', 'ca-i3']]),
      say('And 169,535 went out.', 'ca-*', [['169,535', 'ca-e-out', 'ca-out']]),
      say('The employee got 82,593, Crescent Care 62,000, and petty cash 10,000.', 'ca-*', [['82,593', 'ca-o1'], ['62,000', 'ca-o2'], ['10,000', 'ca-o3']]),
      say('The rest went to tax offices, the internet vendor and a bank charge.', 'ca-*', [['tax offices', 'ca-o4'], ['internet', 'ca-o5'], ['bank charge', 'ca-o6']]),
      say('That leaves 1,228,465 in the bank.', 'ca-*', [['1,228,465', 'ca-holds']]),
      say('But profit before income tax is only 94,965.', 'cab-*', [['But', 'cab-sample', 'cab-bank', 'cab-b'], ['94,965', 'cab-profit']]),
      say('Profit is income of 200,000, less expenses of 105,035.', 'cab-*', [['Profit', 'cab-sheet'], ['200,000', 'cab-inc'], ['105,035', 'cab-exp', 'cab-e-profit']]),
      say("The bank holds much more, because the investor's money and the loan are not income.", 'cab-*', [['investor', 'cab-inv'], ['loan', 'cab-loan'], ['not income', 'cab-not']]),
      say('Last, the trial balance lists what is left under each head.', 'cac-*', [['Last', 'cac-acc', 'cac-sample'], ['trial', 'cac-e-tb', 'cac-tb', 'cac-cols'], ['left', 'cac-r1'], ['head', 'cac-r2']]),
      say('Debits and credits both total 1,350,000, so the books balance.', 'cac-*', [['1,350,000', 'cac-total'], ['balance', 'cac-e-scale', 'cac-scale']]),
    ],
  },
  {
    no: 11, title: 'The full map', layer: 2,
    sentences: [
      {
        text: 'So money comes in, is checked, goes out, and every step is recorded.', camera: all,
        cues: [{ at: 'money', run: cashIn }, { at: 'checked', run: checks }, { at: 'goes out', run: cashOut }, { at: 'every step', run: records, show: ['totals', 'tag-sample'] }],
      },
      { text: 'This is a proposed design, and an accountant must confirm the tax rates.', camera: all, cues: [{ at: 'proposed design', show: ['tag-proposed'] }] },
      { text: 'Click any picture to learn more.', camera: all, cues: [] },
    ],
  },
]

/** One audio file per sentence: chapter 1, sentence 2 is 01-02.mp3. */
export const audioFile = (chapterNo: number, sentence: number) => `${String(chapterNo).padStart(2, '0')}-${String(sentence + 1).padStart(2, '0')}.mp3`

/** How the recorded voice says some words. Captions keep the normal spelling. */
export const pronunciation: [RegExp, string][] = [
  [/\bVayron\b/g, 'Wayron'],
  // "Record" as something you do: ri-CORD. Everywhere else it is a thing: REC-ord.
  [/\bboth record\b/g, 'both recorde'], [/\brecord any\b/g, 'recorde any'], [/\b(Accounting|Wayron) records it\b/g, '$1 recordes it'], [/\b[Rr]ecords (the days|every)\b/g, 'recordes $1'],
  [/\bCFO\b/g, 'C F O'], [/\bCEO\b/g, 'C E O'], [/\bHR\b/g, 'H R'], [/\bEOBI\b/g, 'E O B I'], [/\bSESSI\b/g, 'S E S S I'],
]
export const spoken = (text: string) => pronunciation.reduce((t, [pattern, words]) => t.replace(pattern, words), text)
