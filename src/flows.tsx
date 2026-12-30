// Layer 3: the pictures and arrows of chapters 3 to 6 (flows2.tsx has 7 to 10, explore-scenes.tsx has E1 to E11). Each chapter has its own place far below layer 2.
// The debit and credit panel beside them is ChapterPanel in pages.tsx. Amounts come from the sample month.
import { Agree, Bank, Cabinet, Customers, Investor, Ledger, One, Paper, PettyCash, Receipt, Signed, SmallTower, Supplies, Vendors, Work } from './art'
import { groupMeaning, groups, heads } from './data'
import { exploreEdges, exploreNodes } from './explore-scenes'
import { controlEdges, controlNodes } from './flows2'
import type { EdgeDef, NodeDef } from './kit'
import { T, arrow, pic, sample, statuses, tag } from './pieces'
import { C } from './theme'

/** The picture of layer 2 that opens each chapter of layer 3. */
export const doors: Record<string, string> = {
  c3: 'accounting', c4: 'inflow', c5: 'inflow', c6: 'outflow', c7: 'payroll', c8: 'outflow', c9: 'control', ca: 'accounting',
  x1: 'accounting', x2: 'admin', x3: 'inflow', x4: 'outflow', x5: 'outflow', x6: 'control', x7: 'treasury', x8: 'control', x9: 'accounting', xa: 'accounting', xb: 'accounting',
}

const Y = { c3: 4000, c4: 7000, c5: 10000, c6: 13000, c6b: 15000 }
// ---- chapter 3: five cabinets, one for each group of heads
const columns = Object.fromEntries(groups.flatMap((g, i) => {
  const x = 150 + i * 310, id = g.toLowerCase(), words = groupMeaning[g].split(' '), cut = g === 'Assets' ? 3 : words.length
  const lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].filter(Boolean)
  const cabinet: NodeDef = { x, y: Y.c3 + 390, layer: 3, box: [-95, -118, 95, 58], draw: () => <Cabinet /> }
  const light: NodeDef = { x, y: Y.c3 + 390, layer: 3, back: true, container: true, box: [-145, -120, 145, 268], draw: () => <rect x={-145} y={-120} width={290} height={388} rx={24} fill={C.soft} stroke={C.second} strokeWidth={3} /> }
  const name: NodeDef = {
    x, y: Y.c3 + 390, layer: 3, box: [-140, 62, 140, 200],
    draw: () => <g><text y={94} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.main}>{g}</text>{lines.map((l, k) => <text key={l} y={132 + k * 34} textAnchor="middle" fontSize={26} fill={C.text}>{l}</text>)}</g>,
  }
  return [[`c3-cab-${id}`, cabinet], [`c3-on-${id}`, light], [`c3-name-${id}`, name]]
})) as Record<string, NodeDef>

export const flowNodes: Record<string, NodeDef> = {
  'c3-amount': {
    x: 560, y: Y.c3 + 105, layer: 3, box: [-130, -100, 130, 75],
    draw: () => (
      <g>
        <rect x={-130} y={-60} width={260} height={120} rx={18} fill={C.bg} stroke={C.main} strokeWidth={2.5} />
        <text y={-14} textAnchor="middle" fontSize={T} fill={C.main}>An amount</text>
        <text y={38} textAnchor="middle" fontSize={44} fontWeight={700} fill={C.text}>5,000</text>
      </g>
    ),
  },
  'c3-tag': {
    x: 1010, y: Y.c3 + 105, layer: 3, box: [-300, -60, 225, 60],
    draw: () => (
      <g>
        <path d="M-319 0 C-280 44 -250 -36 -196 0" fill="none" stroke={C.second} strokeWidth={4} strokeLinecap="round" />
        <path d="M-226 0 L-180 -58 H210 a14 14 0 0 1 14 14 V44 a14 14 0 0 1 -14 14 H-180 Z" fill={C.main} />
        <circle cx={-192} r={9} fill={C.bg} />
        <text x={22} y={-14} textAnchor="middle" fontSize={T} fill={C.bg}>Its head</text>
        <text x={22} y={30} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.bg}>Utilities and internet</text>
      </g>
    ),
  },
  'c3-sample': sample(Y.c3, [250, 105]),
  'c3-count': tag(Y.c3, [1420, 105], `${heads.length} heads`, 'info', true),
  ...columns,
  'c3-ex-bank': tag(Y.c3, [150, 620], 'Bank (PKR)'),
  'c3-ex-rent': tag(Y.c3, [150 + 4 * 310, 620], 'Rent'),

  // ---- chapter 4: the investor and the loan
  'c4-terms': pic(Y.c4, [130, 130], <Signed tick />, 'Approved terms', '', 125),
  'c4-investor': pic(Y.c4, [130, 385], <Investor />, 'Outside investor', '', 135),
  'c4-cc': pic(Y.c4, [130, 640], <SmallTower />, 'Crescent Care', '', 120),
  'c4-bank': pic(Y.c4, [800, 385], <Bank />, 'Bank'),
  'c4-in1': tag(Y.c4, [455, 325], 'Cash in 1,000,000', 'in'),
  'c4-in2': tag(Y.c4, [455, 580], 'Cash in 200,000', 'group'),
  'c4-holds': tag(Y.c4, [800, 235], 'Holds 1,200,000'),
  'c4-sample': sample(Y.c4, [800, 40]),
  'c4-not': tag(Y.c4, [800, 180], 'Not income', 'info', true),
  'c4-share': tag(Y.c4, [455, 415], 'Owns a share'),
  'c4-back': tag(Y.c4, [455, 670], 'Must be paid back'),

  // ---- chapter 5: a customer pays
  ...statuses(Y.c5, 'c5', 5, 20, ['Ready to bill', 'Waiting for approval', 'Billed', 'Paid']),
  'c5-contract': pic(Y.c5, [95, 210], <Signed />, 'Contract', '', 80),
  'c5-work': pic(Y.c5, [325, 210], <Work />, 'Work done', '', 90),
  'c5-invoice': {
    x: 600, y: Y.c5 + 195, layer: 3, container: true, box: [-130, -115, 130, 115],
    draw: () => (
      <g>
        <rect x={-130} y={-115} width={260} height={230} rx={14} fill={C.bg} stroke={C.main} strokeWidth={2.5} />
        <path d="M-130 -67 V-101 a14 14 0 0 1 14 -14 H116 a14 14 0 0 1 14 14 V-67 Z" fill={C.main} />
        <text y={-81} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.bg}>Invoice</text>
        <path d="M-112 46 H112" stroke={C.border} strokeWidth={2.5} />
        <text x={-112} y={88} fontSize={T} fontWeight={700} fill={C.text}>Total</text><text x={112} y={88} textAnchor="end" fontSize={T} fontWeight={700} fill={C.text}>206,000</text>
      </g>
    ),
  },
  'c5-tax': {
    x: 600, y: Y.c5 + 195, layer: 3, box: [-114, -50, 114, 36],
    draw: () => <g fontSize={T} fill={C.text}><text x={-112} y={-22}>Fee</text><text x={112} y={-22} textAnchor="end">200,000</text><text x={-112} y={22}>Sales tax</text><text x={112} y={22} textAnchor="end">6,000</text></g>,
  },
  'c5-acc': pic(Y.c5, [900, 210], <g transform="translate(0 14) scale(1.3)"><Ledger /></g>, 'Accounting'),
  'c5-before': tag(Y.c5, [900, 88], 'Before cash moves'),
  'c5-owed': tag(Y.c5, [900, 336], 'Sales tax owed'),
  'c5-customer': pic(Y.c5, [600, 530], <Customers />, 'Customer'),
  'c5-rec': tag(Y.c5, [600, 654], 'Owes 206,000'),
  'c5-bank': pic(Y.c5, [310, 530], <Bank />, 'Bank'),
  'c5-same': tag(Y.c5, [310, 654], 'Not changed yet'),
  'c5-slip': pic(Y.c5, [900, 530], <g><Paper w={82} h={104} lines={5} /></g>, 'Tax held back', '', 125),
  'c5-amt8': tag(Y.c5, [752, 468], '8,000'),
  'c5-amt198': tag(Y.c5, [440, 394], 'Cash in 198,000', 'in'),
  'c5-receipt': pic(Y.c5, [80, 530], <Receipt />, 'Receipt', 'matched', 80),
  'c5-holds': tag(Y.c5, [310, 654], 'Holds 1,398,000'),
  'c5-sample': sample(Y.c5, [140, 370]),

  // ---- chapter 6, first part: the bill
  'c6-order': pic(Y.c6, [110, 210], <Signed />, 'Order', '', 80),
  'c6-service': pic(Y.c6, [360, 210], <Signed tick />, 'Proof of service', '', 130),
  'c6-bill': pic(Y.c6, [620, 210], <g><g transform="translate(0 -36) scale(1.45)"><Paper w={56} h={72} /></g></g>, 'Bill', '5,000', 80),
  'c6-acc': pic(Y.c6, [880, 210], <g transform="translate(0 14) scale(1.3)"><Ledger /></g>, 'Accounting'),
  'c6-before': tag(Y.c6, [880, 88], 'Before cash moves'),
  'c6-agree': pic(Y.c6, [360, 500], <Agree />, 'All three agree', '', 130),
  'c6-bank0': pic(Y.c6, [880, 500], <Bank />, 'Bank'),
  'c6-same': tag(Y.c6, [880, 624], 'Not changed yet'),
  ...statuses(Y.c6, 'c6', 20, 20, ['Received', 'Matched']),
  'c6-sample': sample(Y.c6, [880, 20]),

  // ---- chapter 6, second part: three people, then the payment
  ...statuses(Y.c6b, 'c6b', 20, 20, ['Received', 'Matched', 'Approved', 'Paid']),
  'c6b-bill': pic(Y.c6b, [95, 200], <Agree />, 'Bill', '5,000'),
  'c6b-maker': pic(Y.c6b, [345, 200], <One shirt={C.light} />, 'Maker', 'Accounts officer', 118),
  'c6b-checker': pic(Y.c6b, [605, 200], <One />, 'Checker', 'Finance manager', 118),
  'c6b-sign': pic(Y.c6b, [870, 200], <One shirt={C.main} />, 'Signatory', '', 90),
  'c6b-cfo': tag(Y.c6b, [870, 318], 'CFO', 'info', true),
  'c6b-cap': tag(Y.c6b, [330, 398], 'Up to 50,000: the CFO signs'),
  'c6b-assumed': tag(Y.c6b, [330, 446], 'Assumed limit'),
  'c6b-bank': pic(Y.c6b, [870, 510], <Bank />, 'Bank'),
  'c6b-vendor': pic(Y.c6b, [560, 510], <Vendors />, 'Vendor'),
  'c6b-amt5': tag(Y.c6b, [632, 392], 'Cash out 5,000', 'out'),
  'c6b-petty': pic(Y.c6b, [560, 755], <PettyCash />, 'Petty cash box', '', 125),
  'c6b-amt10': tag(Y.c6b, [805, 775], 'Cash out 10,000', 'out'),
  'c6b-supplies': pic(Y.c6b, [190, 755], <Supplies />, 'Office supplies', '', 125),
  'c6b-amt15': tag(Y.c6b, [375, 685], '1,500'),
  'c6b-sample': sample(Y.c6b, [900, 20]),

  ...controlNodes, ...exploreNodes,
}

export const flowEdges: Record<string, EdgeDef> = {
  'c4-e-terms': arrow(Y.c4, 'info', [130, 236], [130, 268]),
  'c4-e-inv': arrow(Y.c4, 'in', [235, 370], [700, 370]),
  'c4-e-cc': arrow(Y.c4, 'group', [235, 625], [800, 625], [800, 494]),

  'c5-e-work': arrow(Y.c5, 'info', [182, 190], [226, 190]),
  'c5-e-inv': arrow(Y.c5, 'info', [418, 190], [460, 190]),
  'c5-e-acc': arrow(Y.c5, 'info', [742, 190], [820, 190]),
  'c5-e-cust': arrow(Y.c5, 'info', [600, 318], [600, 408]),
  'c5-e-bank': arrow(Y.c5, 'in', [505, 500], [412, 500]),
  'c5-e-slip': arrow(Y.c5, 'info', [695, 510], [845, 510]),
  'c5-e-rec': arrow(Y.c5, 'info', [208, 500], [160, 500]),

  'c6-e-order': arrow(Y.c6, 'info', [110, 312], [110, 480], [250, 480]),
  'c6-e-service': arrow(Y.c6, 'info', [360, 312], [360, 376]),
  'c6-e-bill': arrow(Y.c6, 'info', [620, 344], [620, 480], [470, 480]),
  'c6-e-acc': arrow(Y.c6, 'info', [690, 190], [800, 190]),

  'c6b-e-maker': arrow(Y.c6b, 'info', [200, 185], [268, 185]),
  'c6b-e-checker': arrow(Y.c6b, 'info', [424, 185], [526, 185]),
  'c6b-e-sign': arrow(Y.c6b, 'info', [684, 185], [790, 185]),
  'c6b-e-bank': arrow(Y.c6b, 'info', [870, 346], [870, 388]),
  'c6b-e-vendor': arrow(Y.c6b, 'out', [770, 480], [662, 480]),
  'c6b-e-petty': arrow(Y.c6b, 'out', [870, 612], [870, 735], [660, 735]),
  'c6b-e-supplies': arrow(Y.c6b, 'info', [460, 735], [292, 735]),

  ...controlEdges, ...exploreEdges,
}
