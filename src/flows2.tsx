// Layer 3: the pictures and arrows of chapters 7 to 10. Amounts come from the sample month in data.ts.
import { Bank, Employees, Gate, GateClosed, GateOpen, Ledger, One, Payroll, Scale, SmallTower, TaxOffice, Tick, Two } from './art'
import { money, trialBalance, txns } from './data'
import type { EdgeDef, NodeDef } from './kit'
import { T, arrow, card, mark, pic, rows, sample, sheet, statuses, tag, type At } from './pieces'
import { C } from './theme'

const Y = { c7: 17000, c7b: 19000, c8: 22000, c8b: 24000, c9: 27000, ca: 30000, cab: 32000, cac: 34000 }
const book = <g transform="translate(0 14) scale(1.3)"><Ledger /></g>

// ---- chapter 7, first part: 30 days. One was never marked; two are unpaid absences.
const MISSING = 16, ABSENT = [7, 23], cell = (i: number): At => [22 + (i % 10) * 45, 78 + Math.floor(i / 10) * 52]
const days = (from: number) => mark(Y.c7, [0, 90], [0, 60, 484, 240], (
  <g>{Array.from({ length: 10 }, (_, k) => from + k).filter(i => i !== MISSING).map(i => {
    const [x, y] = cell(i), away = ABSENT.includes(i)
    return <g key={i}><rect x={x} y={y} width={37} height={40} rx={6} fill={away ? C.bg : C.soft} stroke={C.light} strokeWidth={2} />{away ? <circle cx={x + 18.5} cy={y + 20} r={9} fill="none" stroke={C.main} strokeWidth={4} /> : <path d={`M${x + 10} ${y + 21} l6 7 l12 -15`} fill="none" stroke={C.second} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />}</g>
  })}</g>
))
const [mx, my] = cell(MISSING)
const chapter7: Record<string, NodeDef> = {
  ...statuses(Y.c7, 'c7', 0, 20, ['Draft', 'Attendance checked']),
  'c7-cal': sheet(Y.c7, [0, 90], 484, 292, 'Attendance'),
  'c7-w1': days(0), 'c7-w2': days(10), 'c7-w3': days(20),
  'c7-key': mark(Y.c7, [0, 90], [0, 236, 484, 290], <g fontSize={26} fill={C.text}><path d="M26 262 l6 7 l12 -15" fill="none" stroke={C.second} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={271}>Worked</text><circle cx={206} cy={262} r={9} fill="none" stroke={C.main} strokeWidth={4} /><text x={228} y={271}>Unpaid absence</text></g>),
  'c7-miss': mark(Y.c7, [0, 90], [0, 60, 484, 240], <g><rect x={mx - 5} y={my - 5} width={47} height={50} rx={9} fill={C.main} stroke={C.bg} strokeWidth={3} /><text x={mx + 18.5} y={my + 31} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.bg}>?</text></g>),
  'c7-never': tag(Y.c7, [242, 420], 'One day never marked', 'info', true),
  'c7-fix': mark(Y.c7, [0, 90], [0, 60, 484, 240], <g><rect x={mx - 3} y={my - 3} width={43} height={46} rx={8} fill={C.bg} stroke={C.second} strokeWidth={4} /><path d={`M${mx + 10} ${my + 21} l6 7 l12 -15`} fill="none" stroke={C.second} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>),
  'c7-gate': { ...pic(Y.c7, [780, 240], <Gate />, ''), container: true },
  'c7-stop': mark(Y.c7, [780, 240], [-95, -118, 95, 40], <GateClosed />),
  'c7-open': mark(Y.c7, [780, 240], [-95, -130, 95, 40], <GateOpen />),
  'c7-off': pic(Y.c7, [1280, 240], <g opacity={0.3}><Payroll /></g>, 'Payroll'),
  'c7-offtag': tag(Y.c7, [1280, 375], 'Payroll stops', 'info', true),
  'c7-pay': pic(Y.c7, [1280, 240], <Payroll />, 'Payroll'),
  'c7-go': tag(Y.c7, [1280, 375], 'Payroll can start'),
  'c7-sup': pic(Y.c7, [780, 520], <One />, 'Supervisor'),
  'c7-back': tag(Y.c7, [915, 372], 'Sent back'),
  'c7-ok': tag(Y.c7, [1035, 510], 'Month approved'),

  // second part: the pay sheet, the approvals and the payments
  ...statuses(Y.c7b, 'c7b', 420, 20, ['Calculated', 'Approved', 'Paid']),
  'c7b-sheet': sheet(Y.c7b, [0, 60], 330, 330, 'Pay sheet'),
  'c7b-r1': rows(Y.c7b, [0, 142], 330, [['Salary', '90,000']]),
  'c7b-r2': rows(Y.c7b, [0, 182], 330, [['2 absences', '− 6,000']]),
  'c7b-r3': rows(Y.c7b, [0, 230], 330, [['Earned', '84,000']], { bold: true }),
  'c7b-r4': rows(Y.c7b, [0, 272], 330, [['Income tax', '− 1,000']]),
  'c7b-r5': rows(Y.c7b, [0, 312], 330, [['EOBI', '− 407']]),
  'c7b-r6': rows(Y.c7b, [0, 360], 330, [['Net pay', '82,593']], { bold: true }),
  'c7b-sample': sample(Y.c7b, [165, 20]),
  'c7b-hr': pic(Y.c7b, [452, 190], <One shirt={C.light} />, 'Maker', 'HR', 80),
  'c7b-fm': pic(Y.c7b, [675, 190], <One />, 'Checker', 'Finance manager', 118),
  'c7b-sign': pic(Y.c7b, [910, 190], <Two />, 'Sign together', 'CFO and CEO', 112),
  'c7b-acc': pic(Y.c7b, [165, 560], book, 'Accounting'),
  'c7b-before': tag(Y.c7b, [332, 432], 'Before cash moves'),
  'c7b-bank': pic(Y.c7b, [910, 500], <Bank />, 'Bank'),
  'c7b-same': tag(Y.c7b, [910, 622], 'Not changed yet'),
  'c7b-holds': tag(Y.c7b, [885, 622], 'Holds 1,296,965'),
  'c7b-own': tag(Y.c7b, [205, 690], 'Own EOBI share: 2,035'),
  'c7b-sessi': tag(Y.c7b, [212, 740], 'SESSI: no sample amount'),
  'c7b-emp': pic(Y.c7b, [597, 500], <Employees />, 'Employee', '', 90),
  'c7b-amt1': tag(Y.c7b, [675, 385], 'Cash out 82,593', 'out'),
  'c7b-off': pic(Y.c7b, [590, 712], <TaxOffice />, 'Tax office', 'and EOBI office', 110),
  'c7b-amt2': tag(Y.c7b, [845, 740], 'Cash out 3,442', 'out'),
}

// ---- chapter 8: sales tax, service fee, then the loan repayment and its higher signatory
const chapter8: Record<string, NodeDef> = {
  'c8-bank': pic(Y.c8, [820, 330], <Bank />, 'Bank'),
  'c8-tax': pic(Y.c8, [130, 160], <TaxOffice />, 'Tax office', 'Sales tax', 100),
  'c8-cc': pic(Y.c8, [130, 480], <SmallTower />, 'Crescent Care', 'Shared support', 125),
  'c8-amt1': tag(Y.c8, [420, 95], 'Cash out 6,000', 'out'),
  'c8-amt2': tag(Y.c8, [420, 510], 'Cash out 10,000', 'group'),

  ...statuses(Y.c8b, 'c8b', 5, 15, ['Draft', 'Checked', 'Approved', 'Sent to bank']),
  'c8b-one': card(Y.c8b, [160, 130], 315, 'Up to 50,000', ['The CFO signs', 'Like the 5,000 bill']),
  'c8b-two': card(Y.c8b, [492, 130], 315, '50,001 to 500,000', ['The CEO signs', 'This one: 52,000'], { solid: true }),
  'c8b-three': card(Y.c8b, [824, 130], 315, 'Above 500,000', ['The CFO and CEO', 'sign together']),
  'c8b-assumed': tag(Y.c8b, [950, 15], 'Assumed limits'),
  'c8b-sample': sample(Y.c8b, [145, 230]),
  'c8b-doc': sheet(Y.c8b, [0, 268], 290, 190, 'Repayment'),
  'c8b-r1': rows(Y.c8b, [0, 346], 290, [['Loan', '50,000']]),
  'c8b-r2': rows(Y.c8b, [0, 384], 290, [['Mark-up', '2,000']]),
  'c8b-r3': rows(Y.c8b, [0, 430], 290, [['Total', '52,000']], { bold: true }),
  'c8b-maker': pic(Y.c8b, [432, 370], <One shirt={C.light} />, 'Maker', 'Accounts officer', 112),
  'c8b-checker': pic(Y.c8b, [670, 370], <One />, 'Checker', 'Finance manager', 116),
  'c8b-ceo': pic(Y.c8b, [890, 370], <One shirt={C.main} />, 'Signatory', 'CEO', 90),
  'c8b-bank': pic(Y.c8b, [890, 670], <Bank />, 'Bank'),
  'c8b-cc': pic(Y.c8b, [330, 670], <SmallTower />, 'Crescent Care', '', 120),
  'c8b-amt': tag(Y.c8b, [605, 605], 'Cash out 52,000', 'group'),
  'c8b-holds': tag(Y.c8b, [605, 710], 'Holds 1,228,965'),
}

// ---- chapter 9: every movement of the bank, on the bank's own list and in Vayron's books
const short: Record<number, string> = { 1: 'Investor', 2: 'Loan', 4: 'Customer', 6: 'Internet bill', 7: 'Petty cash', 11: 'Salary', 12: 'Tax and EOBI', 13: 'Sales tax', 14: 'Service fee', 15: 'Loan repaid', 16: 'Bank charge' }
const moved = txns.filter(t => t.after !== t.before).map(t => [short[t.no], `${t.after > t.before ? '+' : '−'} ${money(Math.abs(t.after - t.before))}`] as [string, string])
const last = moved.length - 1, R = 110, S = 41, W = 420, X2 = 560, rowY = (i: number) => R + i * S
const ticks = (from: number, to: number) => mark(Y.c9, [490, 0], [-20, rowY(from) - 18, 20, rowY(to) + 18], <g>{Array.from({ length: to - from + 1 }, (_, k) => <Tick key={k} x={0} y={rowY(from + k)} r={16} />)}</g>)
const chapter9: Record<string, NodeDef> = {
  'c9-bank': sheet(Y.c9, [0, 25], W, 580, 'Bank statement'),
  'c9-books': sheet(Y.c9, [X2, 25], W, 580, "Vayron's books"),
  'c9-hit': mark(Y.c9, [8, rowY(last)], [0, -21, W - 16, 21], <rect y={-21} width={W - 16} height={42} rx={9} fill={C.soft} stroke={C.second} strokeWidth={3.5} />),
  'c9-gap': mark(Y.c9, [X2 + 8, rowY(last)], [0, -21, W - 16, 21], <g><rect y={-21} width={W - 16} height={42} rx={9} fill={C.bg} stroke={C.main} strokeWidth={3} strokeDasharray="9 7" /><text x={(W - 16) / 2} y={10} textAnchor="middle" fontSize={T} fontWeight={700} fill={C.main}>Missing</text></g>),
  'c9-b': rows(Y.c9, [0, R], W, moved, { step: S }),
  'c9-v': rows(Y.c9, [X2, R], W, moved.slice(0, last), { step: S }),
  'c9-t1': ticks(0, 4), 'c9-t2': ticks(5, last - 1),
  'c9-new': rows(Y.c9, [X2, rowY(last)], W, moved.slice(last)),
  'c9-t3': ticks(last, last),
  'c9-sum': rows(Y.c9, [0, rowY(last) + 52], W, [['Balance', money(txns[15].after)]], { bold: true }),
  'c9-old': rows(Y.c9, [X2, rowY(last) + 52], W, [['Balance', money(txns[15].before)]], { bold: true }),
  'c9-end': rows(Y.c9, [X2, rowY(last) + 52], W, [['Balance', money(txns[15].after)]], { bold: true }),
  'c9-sample': sample(Y.c9, [490, -8]),
  'c9-agree': mark(Y.c9, [490, rowY(last) + 52], [-26, -26, 26, 26], <Tick x={0} y={0} r={24} />),
}

// ---- chapter 10: the month in one view
const half = Math.ceil(trialBalance.length / 2), tbRow = (r: (typeof trialBalance)[number]): [string, string, string] => [r.head, r.debit ? money(r.debit) : '', r.credit ? money(r.credit) : '']
const chapter10: Record<string, NodeDef> = {
  'ca-in': sheet(Y.ca, [0, 70], 500, 300, 'Cash in 1,398,000', 'in'),
  'ca-i1': rows(Y.ca, [0, 160], 500, [['Outside investor', '1,000,000']]),
  'ca-i2': rows(Y.ca, [0, 220], 500, [['Loan from Crescent Care', '200,000']]),
  'ca-i3': rows(Y.ca, [0, 280], 500, [['Customer', '198,000']]),
  'ca-bank': pic(Y.ca, [750, 240], <Bank />, 'Bank'),
  'ca-holds': tag(Y.ca, [750, 372], 'Left: 1,228,465', 'info', true),
  'ca-out': sheet(Y.ca, [1000, 70], 500, 400, 'Cash out 169,535', 'out'),
  'ca-o1': rows(Y.ca, [1000, 155], 500, [['Employee', '82,593']]),
  'ca-o2': rows(Y.ca, [1000, 208], 500, [['Crescent Care', '62,000']]),
  'ca-o3': rows(Y.ca, [1000, 261], 500, [['Petty cash', '10,000']]),
  'ca-o4': rows(Y.ca, [1000, 314], 500, [['Tax offices', '9,442']]),
  'ca-o5': rows(Y.ca, [1000, 367], 500, [['Internet vendor', '5,000']]),
  'ca-o6': rows(Y.ca, [1000, 420], 500, [['Bank charge', '500']]),
  'ca-sample': sample(Y.ca, [750, 20]),

  'cab-bank': pic(Y.cab, [260, 190], <Bank />, 'In the bank'),
  'cab-b': card(Y.cab, [260, 330], 330, '1,228,465'),
  'cab-profit': card(Y.cab, [1130, 330], 480, '94,965', ['Profit before income tax'], { solid: true }),
  'cab-sheet': sheet(Y.cab, [890, 60], 480, 190, 'Profit'),
  'cab-inc': rows(Y.cab, [890, 146], 480, [['Income', '200,000']]),
  'cab-exp': rows(Y.cab, [890, 202], 480, [['Less expenses', '− 105,035']]),
  'cab-inv': card(Y.cab, [250, 480], 400, "Investor's money", ['1,000,000']),
  'cab-loan': card(Y.cab, [690, 480], 400, 'Loan', ['200,000']),
  'cab-not': tag(Y.cab, [1060, 480], 'Not income', 'info', true),
  'cab-sample': sample(Y.cab, [620, 60]),

  'cac-acc': pic(Y.cac, [110, 280], book, 'Accounting'),
  'cac-tb': sheet(Y.cac, [290, 0], 860, 655, 'Trial balance'),
  'cac-cols': rows(Y.cac, [290, 78], 860, [['Head', 'Debit', 'Credit']]),
  'cac-r1': rows(Y.cac, [290, 121], 860, trialBalance.slice(0, half).map(tbRow)),
  'cac-r2': rows(Y.cac, [290, 125 + half * 38], 860, trialBalance.slice(half).map(tbRow)),
  'cac-total': rows(Y.cac, [290, 628], 860, [['Total', money(trialBalance.reduce((s, r) => s + r.debit, 0)), money(trialBalance.reduce((s, r) => s + r.credit, 0))]], { bold: true }),
  'cac-scale': pic(Y.cac, [1370, 280], <Scale />, 'The books balance', 'Debit = credit', 165),
  'cac-sample': sample(Y.cac, [1370, 40]),
}
export const controlNodes: Record<string, NodeDef> = { ...chapter7, ...chapter8, ...chapter9, ...chapter10 }

export const controlEdges: Record<string, EdgeDef> = {
  'c7-e-gate': arrow(Y.c7, 'info', [492, 225], [668, 225]),
  'c7-e-back': arrow(Y.c7, 'info', [780, 305], [780, 398]),
  'c7-e-pay': arrow(Y.c7, 'info', [890, 225], [1170, 225]),

  'c7b-e-hr': arrow(Y.c7b, 'info', [338, 180], [380, 180]),
  'c7b-e-fm': arrow(Y.c7b, 'info', [526, 180], [598, 180]),
  'c7b-e-sign': arrow(Y.c7b, 'info', [752, 180], [810, 180]),
  'c7b-e-acc': arrow(Y.c7b, 'info', [165, 398], [165, 462]),
  'c7b-e-bank': arrow(Y.c7b, 'info', [910, 326], [910, 380]),
  'c7b-e-emp': arrow(Y.c7b, 'out', [810, 465], [694, 465]),
  'c7b-e-off': arrow(Y.c7b, 'out', [810, 510], [735, 510], [735, 690], [692, 690]),

  'c8-e-tax': arrow(Y.c8, 'out', [716, 300], [560, 300], [560, 145], [240, 145]),
  'c8-e-cc': arrow(Y.c8, 'group', [716, 345], [560, 345], [560, 465], [240, 465]),

  'c8b-e-maker': arrow(Y.c8b, 'info', [298, 355], [352, 355]),
  'c8b-e-checker': arrow(Y.c8b, 'info', [510, 355], [592, 355]),
  'c8b-e-ceo': arrow(Y.c8b, 'info', [748, 355], [812, 355]),
  'c8b-e-bank': arrow(Y.c8b, 'info', [890, 506], [890, 550]),
  'c8b-e-cc': arrow(Y.c8b, 'group', [788, 655], [432, 655]),

  'ca-e-in': arrow(Y.ca, 'in', [512, 225], [645, 225]),
  'ca-e-out': arrow(Y.ca, 'out', [855, 225], [988, 225]),
  'cab-e-profit': arrow(Y.cab, 'info', [1130, 256], [1130, 278]),
  'cac-e-tb': arrow(Y.cac, 'info', [205, 265], [280, 265]),
  'cac-e-scale': arrow(Y.cac, 'info', [1160, 265], [1255, 265]),
}
