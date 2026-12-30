// The colours in CLAUDE.md. Blue is the theme; green, orange and purple are only for money, always with a label.
export const C = {
  bg: '#ffffff',
  panel: '#f3f7fc',
  soft: '#e8f0fa',
  main: '#1f4e8c',
  second: '#2f6fc0',
  light: '#86b0e2',
  border: '#cddcef',
  text: '#1c2733',
}
export type Kind = 'in' | 'out' | 'group' | 'info'
export const K: Record<Kind, { line: string; dark: string; pale: string }> = {
  in: { line: '#2a8a57', dark: '#1d6b42', pale: '#e3f4ea' },
  out: { line: '#dc7a1e', dark: '#a34f06', pale: '#fdeedd' },
  group: { line: '#7b4fb8', dark: '#5d3594', pale: '#f0e8fa' },
  info: { line: C.second, dark: C.main, pale: C.soft },
}
