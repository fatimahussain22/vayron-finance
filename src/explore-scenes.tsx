// The pictures and arrows of the Explore chapters, E1 to E11 (x1 to x9, xa, xb). Words are in explore.ts.
import type { ReactNode } from 'react'
import { Admin, Agree, Attendance, Bank, Cabinet, Control, Customers, Forecast, Ledger, Lock, Marked, One, Paper, Payroll, PettyCash, Receipt, Signed, SmallTower, Supplies, Tick, Treasury, Vendors, VayronOffice } from './art'
import { expenseParts, groups, heads } from './data'
import type { EdgeDef, NodeDef } from './kit'
import { arrow, card, mark, pic, sample, sheet, statuses, tag, type At } from './pieces'
import { C } from './theme'

const y = (n: number) => 40000 + n * 3000
const Y = { x1: y(1), x2: y(2), x3: y(3), x4: y(4), x5: y(5), x6: y(6), x7: y(7), x8: y(8), x9: y(9), xa: y(10), xb: y(11) }
const book = <g transform="translate(0 14) scale(1.3)"><Ledger /></g>
const plus = <g transform="translate(38 -80)"><circle r={22} fill={C.second} stroke={C.bg} strokeWidth={3} /><path d="M-10 0 H10 M0 -10 V10" stroke={C.bg} strokeWidth={5} strokeLinecap="round" /></g>

// ---- E1: cabinets with some of the heads inside
const inside: Record<string, string[]> = { Assets: ['Bank (PKR)', 'Petty cash', 'Receivable'], Liabilities: ['Payable', 'Loans', 'Customer advances'], Equity: ['Share capital', 'Retained profit', 'Dividends paid'], Income: ['Project fees', 'Support fees'], Expenses: ['In three parts'] }
const cabinets = Object.fromEntries(groups.flatMap((g, i) => {
  const x = 150 + i * 310, id = `x1-${g.toLowerCase()}`
  return [[id, pic(Y.x1, [x, 180], <Cabinet />, g)], [`${id}-n`, card(Y.x1, [x, 365], 292, `${heads.filter(h => h.group === g).length} heads`, inside[g])]]
})) as Record<string, NodeDef>
const partCard = (k: number, a: string, b: string) => card(Y.x1, [250 + k * 520, 520], 480, `${expenseParts[k] === 'Other' ? 'Other costs' : expenseParts[k]}: ${heads.filter(h => h.part === expenseParts[k]).length}`, [`${a}, ${b}`])

const step = (y0: number, x: number, n: number, art: ReactNode, a: string, b: string) => pic(y0, [x, 190], art, `${n}. ${a}`, b, 125)

export const exploreNodes: Record<string, NodeDef> = {
  'x1-count': tag(Y.x1, [770, 20], '47 heads', 'info', true), ...cabinets,
  'x1-p1': partCard(0, 'Technical staff salaries', 'Hosting'), 'x1-p2': partCard(1, 'Rent', 'Marketing'), 'x1-p3': partCard(2, 'Bank charges', 'Income tax'),
  'x1-ins': tag(Y.x1, [770, 608], "Insurance: only cover for Vayron's own office"),

  'x2-admin': pic(Y.x2, [120, 280], <Admin />, 'Admin'),
  'x2-box': mark(Y.x2, [330, 0], [0, 0, 330, 560], <rect width={330} height={560} rx={24} fill={C.soft} stroke={C.border} strokeWidth={2.5} />),
  'x2-r1': card(Y.x2, [495, 75], 280, 'Companies', ['Such as Vayron']), 'x2-r2': card(Y.x2, [495, 205], 280, 'Employees', ['With the salary']),
  'x2-r3': card(Y.x2, [495, 335], 280, 'Users', ['And their roles']), 'x2-r4': card(Y.x2, [495, 465], 280, 'Caps', ['Highest amounts']),
  'x2-cap': tag(Y.x2, [495, 600], 'Cap: the most a person can approve'),
  'x2-att': pic(Y.x2, [930, 190], <Attendance />, 'Attendance'), 'x2-pay': pic(Y.x2, [1330, 190], <Payroll />, 'Payroll'),
  'x2-sal': tag(Y.x2, [1240, 40], 'Salary: straight from Admin'),
  'x2-con': pic(Y.x2, [930, 480], <Control />, 'Control'), 'x2-all': card(Y.x2, [1300, 460], 420, 'Every other module', ['Uses these records too']),

  'x3-wrong': pic(Y.x3, [100, 140], <Marked sign="cross" />, 'Wrong invoice', '', 120), 'x3-cn': pic(Y.x3, [370, 140], <Signed tick />, 'Credit note', 'Corrects it'),
  'x3-part': pic(Y.x3, [720, 140], <Marked sign="gap" />, 'Part payment'), 'x3-rest': tag(Y.x3, [720, 265], 'The rest stays as a balance'),
  'x3-early': pic(Y.x3, [1200, 140], <Receipt />, 'Early payment', 'An advance', 120), 'x3-owed': tag(Y.x3, [1200, 292], 'Vayron owes the work'),
  'x3-late': pic(Y.x3, [100, 460], <Marked sign="clock" />, 'Late payment', '', 110), 'x3-rem': pic(Y.x3, [370, 460], <Marked sign="bell" />, 'Reminder'),
  'x3-bad': pic(Y.x3, [640, 460], <Marked sign="cross" />, 'Bad debt', 'A cost'), 'x3-nocash': tag(Y.x3, [640, 612], 'No cash moves'),
  'x3-assumed': tag(Y.x3, [980, 612], 'Assumed'), 'x3-for': pic(Y.x3, [980, 460], <Customers />, 'Foreign customer', '', 140),
  'x3-fc': pic(Y.x3, [1330, 460], <Bank />, 'Foreign currency', 'account', 140), 'x3-gain': tag(Y.x3, [1330, 612], 'Rate change: gain or loss'),

  'x4-order': pic(Y.x4, [110, 150], <Signed />, 'Purchase order', 'A promise', 125), 'x4-none': tag(Y.x4, [190, 325], 'Nothing in the books yet'),
  'x4-service': pic(Y.x4, [390, 150], <Signed tick />, 'Service done', 'Confirmed', 105), 'x4-bill': pic(Y.x4, [650, 150], <g transform="translate(0 -36) scale(1.45)"><Paper w={56} h={72} /></g>, 'Bill', 'Arrives', 80),
  'x4-compare': pic(Y.x4, [900, 150], <Agree />, 'All three', 'Compared'), 'x4-back': tag(Y.x4, [775, 385], 'They do not agree: sent back'),
  'x4-appr': pic(Y.x4, [1150, 150], <One />, 'Approval'), 'x4-run': pic(Y.x4, [1400, 150], <Vendors />, 'Payment run', 'Transfer or cheque', 125),
  'x4-adv': pic(Y.x4, [230, 510], <Receipt />, 'Vendor advance', 'Paid early', 125), 'x4-advtag': tag(Y.x4, [620, 510], 'Not a cost until the bill arrives'),
  'x4-match': pic(Y.x4, [1400, 510], <g><Bank /></g>, 'Bank statement', 'Matched', 125),

  'x5-bank': pic(Y.x5, [110, 180], <Bank />, 'Bank'), 'x5-box': pic(Y.x5, [500, 180], <PettyCash />, 'Petty cash box', '', 125), 'x5-sup': pic(Y.x5, [880, 180], <Supplies />, 'Office supplies', '', 125),
  'x5-a1': tag(Y.x5, [265, 50], 'Cash out 10,000', 'out'), 'x5-a2': tag(Y.x5, [695, 120], '1,500'), 'x5-not': tag(Y.x5, [200, 310], 'Not an expense'), 'x5-exp': tag(Y.x5, [880, 310], 'An expense', 'info', true),
  'x5-sample': sample(Y.x5, [880, 30]),
  'x5-left': tag(Y.x5, [540, 310], '8,500 left in the box'),
  'x5-emp': pic(Y.x5, [110, 500], <One />, 'Employee', 'Pays first'), 'x5-rec': pic(Y.x5, [370, 500], <Signed />, 'Receipt'), 'x5-app': pic(Y.x5, [625, 500], <Signed tick />, 'Approval'),
  'x5-paid': pic(Y.x5, [880, 500], <Receipt />, 'Paid back', '', 90), 'x5-none': tag(Y.x5, [800, 625], 'Reimbursement: no sample amount'),

  'x6-shield': pic(Y.x6, [150, 250], <g transform="scale(1.4)"><Control /></g>, '', '', 150),
  'x6-r1': card(Y.x6, [600, 130], 520, '1. Not your own payment', ['No one approves a payment', 'they entered']), 'x6-r2': card(Y.x6, [1160, 130], 520, '2. Two people for bank details', ['One changes them,', 'another approves the payment']),
  'x6-r3': card(Y.x6, [600, 290], 520, '3. Never delete', ['Records are cancelled', 'with a reason']), 'x6-r4': card(Y.x6, [1160, 290], 520, '4. No splitting', ["The cap counts the day's total", 'for each payee']),
  'x6-st': tag(Y.x6, [140, 440], 'Payment status'), ...statuses(Y.x6, 'x6-s', 330, 440, ['Draft', 'Checked', 'Approved', 'Sent to bank', 'Matched']), 'x6-rej': tag(Y.x6, [640, 510], 'It can also be: Rejected'),

  'x7-tre': pic(Y.x7, [130, 290], <Treasury />, 'Treasury'),
  'x7-pkr': pic(Y.x7, [520, 150], <Bank />, 'Rupee account', '', 120), 'x7-fc': pic(Y.x7, [1180, 150], <Bank />, 'Foreign currency account', '', 210), 'x7-neither': tag(Y.x7, [850, 14], 'Neither cash in nor cash out'),
  'x7-fore': pic(Y.x7, [520, 440], <Forecast />, 'Cash forecast', 'Money expected', 125), 'x7-ro': pic(Y.x7, [850, 440], <Marked sign="back" />, 'Bank connection', '', 130), 'x7-rotag': tag(Y.x7, [850, 565], 'Read-only (proposed)'),
  'x7-shows': tag(Y.x7, [1250, 380], 'Shows balances and transactions'), 'x7-cannot': tag(Y.x7, [1250, 440], 'It cannot pay', 'info', true), 'x7-notyet': tag(Y.x7, [1250, 500], 'The bank is not chosen yet'),

  'x8-list': pic(Y.x8, [120, 150], <Agree />, 'Statement', 'and records'), 'x8-three': tag(Y.x8, [430, 20], 'Three results'),
  'x8-ok': card(Y.x8, [460, 130], 330, 'It matches', ['Nothing to do']), 'x8-books': card(Y.x8, [850, 130], 390, 'Missing in our books', ['Such as a bank charge']), 'x8-added': tag(Y.x8, [850, 218], 'A record is added'),
  'x8-bank': card(Y.x8, [1280, 130], 410, 'Missing at the bank', ['A cheque not yet cashed']), 'x8-waits': tag(Y.x8, [1280, 218], 'It waits'),
  'x8-d3': pic(Y.x8, [300, 385], <One shirt={C.light} />, 'After 3 days', 'Finance manager', 118), 'x8-d7': pic(Y.x8, [760, 385], <One />, 'After 7 days', 'CFO', 110), 'x8-d15': pic(Y.x8, [1220, 385], <One shirt={C.main} />, 'After 15 days', 'CEO', 110),
  'x8-ours': card(Y.x8, [250, 580], 440, "A deposit: Vayron's books", ['DEBIT']), 'x8-theirs': card(Y.x8, [740, 580], 440, 'The bank statement', ['CREDIT']), 'x8-why': card(Y.x8, [1230, 580], 440, 'Why?', ['The bank owes it to Vayron'], { solid: true }),

  'x9-v': pic(Y.x9, [180, 190], <VayronOffice />, "Vayron's books", '', 140), 'x9-cc': pic(Y.x9, [1320, 190], <SmallTower />, "Crescent Care's books", '', 185),
  'x9-event': card(Y.x9, [750, 170], 350, 'The same event', ['Such as the service fee'], { kind: 'group' }),
  'x9-to': tag(Y.x9, [180, 320], 'Due to group: must pay', 'group'), 'x9-from': tag(Y.x9, [1290, 320], 'Due from group: will receive', 'group'), 'x9-cancel': tag(Y.x9, [725, 320], 'They cancel out', 'group', true),
  'x9-loans': tag(Y.x9, [750, 390], 'A loan between them: under loans, and it also cancels out', 'group'),
  'x9-fee': card(Y.x9, [180, 490], 350, 'Service fee', ['An expense for Vayron']), 'x9-loan': card(Y.x9, [560, 490], 350, 'Repaying the loan', ['Not an expense']), 'x9-mark': card(Y.x9, [940, 490], 350, 'Mark-up', ['An expense']), 'x9-div': card(Y.x9, [1320, 490], 350, 'Dividend', ['None in the sample']),

  'xa-title': tag(Y.xa, [750, 20], 'Closing the month: five steps', 'info', true),
  'xa-1': step(Y.xa, 130, 1, <Receipt />, 'Match', 'the bank'), 'xa-2': step(Y.xa, 440, 2, <g><Signed />{plus}</g>, 'Record', 'missing costs'), 'xa-3': step(Y.xa, 750, 3, <SmallTower />, 'Check', 'group balances'), 'xa-4': step(Y.xa, 1060, 4, book, 'Review', 'the trial balance'), 'xa-5': step(Y.xa, 1370, 5, <Lock />, 'Lock', 'the month'),
  'xa-none': tag(Y.xa, [180, 480], 'Costs with no cash'), 'xa-dep': card(Y.xa, [600, 480], 440, 'Depreciation', ['Equipment losing value']), 'xa-bad': card(Y.xa, [1150, 480], 560, 'Bad debt', ['An invoice that will never be paid']),

  'xb-as': sheet(Y.xb, [0, 0], 700, 420, 'Assumed'), 'xb-no': sheet(Y.xb, [800, 0], 700, 420, 'Not known or not decided'),
  ...Object.fromEntries([['a1', 'Crescent Care is the holding company', 0], ['a2', 'The payment limits', 1], ['a3', 'The role names', 2], ['a4', 'Foreign customers', 3]].map(([id, text, i]) => [`xb-${id}`, line([0, 110 + (i as number) * 78], text as string, true)])),
  ...Object.fromEntries([['n1', 'The names of the other companies', 0], ['n2', 'The bank', 1], ['n3', 'The technology', 2]].map(([id, text, i]) => [`xb-${id}`, line([800, 110 + (i as number) * 78], text as string, false)])),
  'xb-acc': card(Y.xb, [750, 510], 1100, 'An accountant must confirm', ['The tax, EOBI and SESSI rates'], { solid: true }),
}
function line([x, y0]: At, text: string, ticked: boolean): NodeDef {
  return { x, y: Y.xb + y0, layer: 3, box: [20, -24, 680, 24], draw: () => <g>{ticked ? <Tick x={50} y={0} r={19} /> : <g><circle cx={50} r={19} fill={C.bg} stroke={C.main} strokeWidth={3} /><text x={50} y={10} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.main}>?</text></g>}<text x={90} y={11} fontSize={31} fill={C.text}>{text}</text></g> }
}

export const exploreEdges: Record<string, EdgeDef> = {
  'x2-e-rec': arrow(Y.x2, 'info', [218, 265], [322, 265]), 'x2-e-att': arrow(Y.x2, 'info', [642, 190], [822, 190]), 'x2-e-pay': arrow(Y.x2, 'info', [1040, 190], [1232, 190]), 'x2-e-con': arrow(Y.x2, 'info', [642, 465], [830, 465]),
  'x3-e-cn': arrow(Y.x3, 'info', [178, 125], [292, 125]), 'x3-e-rem': arrow(Y.x3, 'info', [178, 445], [292, 445]), 'x3-e-bad': arrow(Y.x3, 'info', [448, 445], [562, 445]), 'x3-e-fc': arrow(Y.x3, 'in', [1085, 445], [1228, 445]),
  'x4-e1': arrow(Y.x4, 'info', [188, 135], [312, 135]), 'x4-e2': arrow(Y.x4, 'info', [468, 135], [595, 135]), 'x4-e3': arrow(Y.x4, 'info', [705, 135], [798, 135]), 'x4-e4': arrow(Y.x4, 'info', [1002, 135], [1070, 135]), 'x4-e5': arrow(Y.x4, 'info', [1230, 135], [1298, 135]),
  'x4-e6': arrow(Y.x4, 'info', [1400, 284], [1400, 388]), 'x4-e-back': arrow(Y.x4, 'info', [900, 284], [900, 340], [650, 340], [650, 288]),
  'x5-e-fill': arrow(Y.x5, 'out', [212, 160], [398, 160]), 'x5-e-buy': arrow(Y.x5, 'info', [600, 160], [780, 160]), 'x5-e-rec': arrow(Y.x5, 'info', [190, 485], [290, 485]), 'x5-e-app': arrow(Y.x5, 'info', [450, 485], [545, 485]), 'x5-e-pay': arrow(Y.x5, 'info', [705, 485], [800, 485]),
  'x7-e-go': arrow(Y.x7, 'info', [622, 115], [1078, 115]), 'x7-e-back': arrow(Y.x7, 'info', [1078, 155], [622, 155]),
  'x8-e1': arrow(Y.x8, 'info', [420, 370], [645, 370]), 'x8-e2': arrow(Y.x8, 'info', [875, 370], [1105, 370]),
  'x9-e1': arrow(Y.x9, 'info', [570, 170], [330, 170]), 'x9-e2': arrow(Y.x9, 'info', [930, 170], [1240, 170]),
  'xa-e1': arrow(Y.xa, 'info', [215, 175], [355, 175]), 'xa-e2': arrow(Y.xa, 'info', [525, 175], [665, 175]), 'xa-e3': arrow(Y.xa, 'info', [835, 175], [975, 175]), 'xa-e4': arrow(Y.xa, 'info', [1150, 175], [1290, 175]),
}
