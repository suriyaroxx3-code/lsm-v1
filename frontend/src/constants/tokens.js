// ── DESIGN TOKENS ────────────────────────────────────────────
export const C = {
  p50:  'oklch(0.97 0.02 280)',
  p100: 'oklch(0.93 0.06 280)',
  p200: 'oklch(0.85 0.11 280)',
  p300: 'oklch(0.72 0.17 280)',
  p400: 'oklch(0.60 0.22 280)',
  p500: 'oklch(0.52 0.26 284)',
  p600: 'oklch(0.42 0.25 280)',
  p700: 'oklch(0.34 0.22 280)',
  p800: 'oklch(0.27 0.22 280)',
  p900: 'oklch(0.22 0.24 280)',
  grad:    'linear-gradient(135deg, oklch(0.26 0.22 278) 0%, oklch(0.42 0.28 284) 50%, oklch(0.52 0.30 298) 100%)',
  gradBtn: 'linear-gradient(135deg, oklch(0.42 0.25 280), oklch(0.55 0.28 298))',
  border:      'oklch(0.91 0.04 280)',
  borderLight: 'oklch(0.95 0.03 280)',
  txt:    'oklch(0.24 0.20 280)',
  txtSub: 'oklch(0.50 0.12 280)',
  txtMut: 'oklch(0.65 0.08 280)',
  bg: 'oklch(0.97 0.02 280)',
};

export const STATUS = {
  'Draft':        { c:'#6b7280', bg:'#f3f4f6', dot:'#9ca3af', bd:'#e5e7eb' },
  'Needs Review': { c:'#d97706', bg:'#fffbeb', dot:'#f59e0b', bd:'#fcd34d' },
  'Final':        { c:'#059669', bg:'#ecfdf5', dot:'#10b981', bd:'#a7f3d0' },
  'Published':    { c:C.p600,   bg:C.p100,    dot:C.p500,    bd:C.p200    },
};

export const RES_TYPE = {
  Document: { emoji:'📄', bg:'oklch(0.93 0.07 230)', c:'oklch(0.38 0.20 230)' },
  Link:     { emoji:'🔗', bg:C.p100,                 c:C.p600 },
  Tool:     { emoji:'🛠️', bg:'oklch(0.93 0.07 30)',  c:'oklch(0.44 0.20 30)' },
  Reading:  { emoji:'📚', bg:'oklch(0.93 0.07 152)', c:'oklch(0.38 0.18 152)' },
};

export const DAYS   = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
export const DSHORT = ['Mon','Tue','Wed','Thu','Fri'];
