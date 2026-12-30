// Layer 1 (the group) and layer 2 (inside Vayron). Arrows run only through the gaps between
// parts, so no two arrows cross. tools/check.mjs measures this.
import { Admin, Attendance, Bank, Control, Customers, Employees, Inflow, Investor, Ledger, Outflow, Payroll, PettyCash, PlainOffice, SmallTower, TaxOffice, Tower, Treasury, VayronOffice, Vendors } from './art'
import { asset } from './asset'
import { flowEdges, flowNodes } from './flows'
import { NAME, TAG, panel, part, pill, type EdgeDef, type NodeDef } from './kit'
import { C, K } from './theme'

const logo = (x: number, y: number, h: number) => <image href={asset('vayron-logo.png')} x={x} y={y} width={h * (3000 / 709)} height={h} aria-label="Vayron" />

// ---- layer 1, far above layer 2, so the camera zooms into Vayron and arrives there
const T = -2400
const COMPANY = T + 420
const place = (x: number, name: string): NodeDef => ({
  x, y: COMPANY, layer: 1, box: [-130, -125, 130, 104],
  draw: () => <g><g transform="scale(1.05)"><PlainOffice /></g><text y={96} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.text}>{name}</text></g>,
})
const lineDown = (x: number, top: number): EdgeDef => ({ points: x === 1180 ? [[1180, T + 78], [1180, top]] : [[1180, T + 78], [1180, T + 190], [x, T + 190], [x, top]], layer: 1, kind: 'info' })

export const nodes: Record<string, NodeDef> = {
  intro: {
    x: 1180, y: -4200, layer: 0, container: true, box: [-560, -230, 560, 230],
    draw: () => (
      <g>
        <rect x={-560} y={-230} width={1120} height={460} rx={32} fill={C.panel} stroke={C.border} strokeWidth={2.5} />
        {logo(-275, -160, 130)}
        <text y={56} textAnchor="middle" fontSize={56} fontWeight={700} fill={C.text}>How Our Money Flows</text>
      </g>
    ),
  },
  'intro-tag': pill(1180, -4200 + 145, 'Proposed design', { layer: 0, solid: true }),

  cc: {
    x: 1180, y: T, layer: 1, box: [-110, -205, 480, 72],
    draw: () => <g><Tower /><text x={130} y={-62} fontSize={44} fontWeight={700} fill={C.text}>Crescent Care</text></g>,
  },
  'cc-tag': { ...pill(1180 + 130 + 193, T - 12, 'Holding company', { layer: 1, size: 30 }), x: 1180 + 130 + 150 },
  'cc-assumed': { ...pill(0, T + 38, 'Assumed', { layer: 1, size: 28 }), x: 1180 + 130 + 75 },
  vayron: {
    x: 470, y: COMPANY, layer: 1, box: [-165, -165, 165, 112],
    draw: () => <g><g transform="scale(1.2)"><VayronOffice /></g><text y={104} textAnchor="middle" fontSize={38} fontWeight={700} fill={C.main}>Vayron</text></g>,
  },
  'vayron-tag': pill(470, COMPANY + 146, 'Sells services only', { layer: 1, size: 28 }),
  'vayron-ring': {
    x: 470, y: COMPANY, layer: 1, back: true, container: true, box: [-190, -180, 190, 182],
    draw: () => <rect x={-190} y={-180} width={380} height={362} rx={28} fill={C.soft} stroke={C.second} strokeWidth={4} strokeDasharray="14 9" />,
  },
  'co-b': place(980, 'Company B'),
  'co-c': place(1390, 'Company C'),
  'co-d': place(1800, 'Company D'),
  'tag-b': pill(980, COMPANY + 146, 'Placeholder', { layer: 1, size: 28 }),
  'tag-c': pill(1390, COMPANY + 146, 'Placeholder', { layer: 1, size: 28 }),
  'tag-d': pill(1800, COMPANY + 146, 'Placeholder', { layer: 1, size: 28 }),

  // ---- layer 2
  'panel-vayron': panel(530, 0, 1980, 1000, logo(24, 14, 38)),
  'panel-in': panel(0, 0, 370, 590, 'Cash in', 'in'),
  'panel-group': panel(0, 620, 370, 1000, 'Group money', 'group'),
  'panel-out': panel(2140, 0, 2520, 1000, 'Cash out', 'out'),

  customers: part(185, 192, <Customers />, 'Customers', 105),
  investor: part(185, 460, <Investor />, 'Investor'),
  cc2: part(185, 812, <SmallTower />, ['Crescent', 'Care']),
  bank: part(1055, 130, <Bank />, 'Bank'),
  vendors: part(2330, 185, <Vendors />, 'Vendors'),
  employees: part(2330, 413, <Employees />, 'Employees', 105),
  tax: part(2330, 641, <TaxOffice />, 'Tax offices', 110),
  petty: part(2330, 869, <PettyCash />, 'Petty cash box', 145),

  inflow: part(705, 403, <Inflow />, 'Inflow'),
  treasury: part(1055, 403, <Treasury />, 'Treasury'),
  control: part(1405, 403, <Control />, 'Control'),
  admin: part(1755, 403, <Admin />, 'Admin'),
  outflow: part(1055, 696, <Outflow />, 'Outflow'),
  payroll: part(1405, 696, <Payroll />, 'Payroll'),
  attendance: part(1755, 696, <Attendance />, 'Attendance', 110),
  accounting: {
    x: 560, y: 850, layer: 2, container: true, box: [0, 0, 1390, 130],
    draw: () => (
      <g>
        <rect width={1390} height={130} rx={22} fill={C.bg} stroke={C.second} strokeWidth={2.5} />
        <g transform="translate(86 84) scale(0.95)"><Ledger /></g>
        <text x={160} y={78} fontSize={NAME} fontWeight={700} fill={C.text}>Accounting</text>
      </g>
    ),
  },
  totals: {
    x: 960, y: 872, layer: 2, box: [0, 0, 970, 100],
    draw: () => (
      <g>
        {([['Cash in', '1,398,000', 'in', 0], ['Cash out', '169,535', 'out', 310], ['Left in the bank', '1,228,465', 'info', 620]] as const).map(([a, b, k, x]) => (
          <g key={a} transform={`translate(${x} 0)`}>
            <rect width={x === 620 ? 350 : 290} height={100} rx={16} fill={K[k].pale} stroke={K[k].line} strokeWidth={2} />
            <text x={18} y={42} fontSize={TAG} fontWeight={600} fill={K[k].dark}>{a}</text>
            <text x={18} y={84} fontSize={NAME} fontWeight={700} fill={C.text}>{b}</text>
          </g>
        ))}
      </g>
    ),
  },
  'tag-sample': pill(1745, 834, 'Sample figures', {}),

  'tag-in': pill(870, 32, 'Cash in', { kind: 'in' }),
  'tag-out': pill(1275, 32, 'Cash out', { kind: 'out' }),
  'tag-group-in': pill(650, 212, 'Cash in →', { kind: 'group' }),
  'tag-group-out': pill(858, 258, '← Cash out', { kind: 'group' }),
  'tag-modules': pill(1510, 32, '8 modules'),
  'tag-proposed': pill(1800, 32, 'Proposed design', { solid: true }),

  ...flowNodes, // layer 3
}

export const edges: Record<string, EdgeDef> = {
  'e-cc-v': lineDown(470, COMPANY - 192),
  'e-cc-b': lineDown(980, COMPANY - 138),
  'e-cc-c': lineDown(1390, COMPANY - 138),
  'e-cc-d': lineDown(1800, COMPANY - 138),

  // cash
  'e-cust-bank': { points: [[296, 140], [400, 140], [400, 72], [952, 72]], layer: 2, kind: 'in' },
  'e-inv-bank': { points: [[286, 405], [432, 405], [432, 100], [952, 100]], layer: 2, kind: 'in' },
  'e-cc-bank': { points: [[286, 760], [464, 760], [464, 128], [952, 128]], layer: 2, kind: 'group' },
  'e-bank-cc': { points: [[952, 156], [496, 156], [496, 800], [286, 800]], layer: 2, kind: 'group' },
  'e-bank-vendors': { points: [[1158, 72], [2110, 72], [2110, 140], [2228, 140]], layer: 2, kind: 'out' },
  'e-bank-emp': { points: [[1158, 100], [2078, 100], [2078, 365], [2218, 365]], layer: 2, kind: 'out' },
  'e-bank-tax': { points: [[1158, 128], [2046, 128], [2046, 593], [2213, 593]], layer: 2, kind: 'out' },
  'e-bank-petty': { points: [[1158, 156], [2014, 156], [2014, 821], [2228, 821]], layer: 2, kind: 'out' },

  // records and approvals
  'e-admin-att': { points: [[1755, 508], [1755, 570]], layer: 2, kind: 'info', label: { lines: ['Employee', 'record'], x: 1850, y: 540 } },
  'e-admin-control': { points: [[1654, 375], [1508, 375]], layer: 2, kind: 'info', label: { lines: ['Users', 'and caps'], x: 1580, y: 328 } },
  'e-att-pay': { points: [[1638, 668], [1508, 668]], layer: 2, kind: 'info', label: { lines: ['Days', 'worked'], x: 1572, y: 621 } },
  'e-pay-control': { points: [[1432, 570], [1432, 508]], layer: 2, kind: 'info', label: { lines: ['Amounts', 'to pay'], x: 1520, y: 540 } },
  'e-out-control': { points: [[1055, 570], [1055, 538], [1378, 538], [1378, 508]], layer: 2, kind: 'info', label: { lines: ['To approve'], x: 1215, y: 538 } },
  'e-control-tre': { points: [[1302, 375], [1158, 375]], layer: 2, kind: 'info', label: { lines: ['Approved', 'payments'], x: 1230, y: 328 } },
  'e-in-tre': { points: [[808, 375], [952, 375]], layer: 2, kind: 'info', label: { lines: ['Money', 'received'], x: 880, y: 328 } },
  'e-bank-tre': { points: [[1055, 240], [1055, 277]], layer: 2, kind: 'info', label: { lines: ['Read-only (proposed)'], x: 1240, y: 258 } },
  'e-tre-acc': { points: [[1010, 508], [1010, 532], [890, 532], [890, 842]], layer: 2, kind: 'info', label: { lines: ['Bank', 'movements'], x: 794, y: 660 } },
  'e-in-acc': { points: [[690, 508], [690, 842]], layer: 2, kind: 'info', label: { lines: ['Invoices'], x: 612, y: 560 } },
  'e-out-acc': { points: [[1055, 802], [1055, 842]], layer: 2, kind: 'info', label: { lines: ['Bills'], x: 1120, y: 822 } },
  'e-pay-acc': { points: [[1405, 802], [1405, 842]], layer: 2, kind: 'info', label: { lines: ['Payroll'], x: 1484, y: 822 } },

  ...flowEdges, // layer 3
}

export const layerIds = (layer: 1 | 2) => [...Object.keys(edges).filter(id => edges[id].layer === layer), ...Object.keys(nodes).filter(id => nodes[id].layer === layer)]
export const LAYER1 = ['cc', 'vayron-ring', 'co-d', 'tag-d']
export const LAYER2 = ['panel-in', 'panel-out', 'panel-vayron']
