// Petite bibliothèque de dessin : tout est fonction pure du temps, donc chaque image est reproductible.
export const W = 1920, H = 1080
export const ICE = '#E4F1F5', INK = '#08242F', PINK = '#FF2E7E', WHITE = '#FFFFFF', MUTE = '#4B6671', PALE = '#C6DCE4', OK = '#0B8F6A'
export const DC = ['', '#1F5EFF', '#D95A00', '#0B8F6A', '#7A3FF2'] // couleur fixe de D1..D4 ; la requête est toujours rose
export const DISP = '"Space Grotesk"', SANS = 'Inter', MONO = '"JetBrains Mono"'
let c, A = 1
export const setCtx = x => { c = x; A = 1 }
export const ctx = () => c
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const lerp = (a, b, p) => a + (b - a) * p
export const eOut = x => 1 - (1 - x) ** 3
export const eIO = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2
export const eBack = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2
export const fr = (x, d = 3) => x.toFixed(d).replace('.', ',')
export const alpha = (a, f) => { if (a <= 0.002) return; const o = A; A = o * Math.min(1, a); f(); A = o }
export const move = (dx, dy, f, s = 1, cx = 0, cy = 0) => { c.save(); c.translate(dx + cx, dy + cy); c.scale(s, s); c.translate(-cx, -cy); f(); c.restore() }
export const T = (str, x, y, o = {}) => {
  const { s = 36, f = SANS, w = 500, col = INK, al = 'left', a = 1, it = false } = o
  if (a <= 0.002 || str === '') return 0
  c.font = `${it ? 'italic ' : ''}${w} ${s}px ${f}, Inter, "DejaVu Sans"`
  c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.globalAlpha = A * Math.min(1, a)
  c.fillText(str, x, y); return c.measureText(str).width
}
export const mes = (str, o = {}) => { const { s = 36, f = SANS, w = 500 } = o; c.font = `${w} ${s}px ${f}, Inter, "DejaVu Sans"`; return c.measureText(str).width }
// Segments colorés sur une ligne : [[texte, options], ...]
export const RT = (segs, x, y, o = {}) => {
  const ws = segs.map(([t, q]) => mes(t, { ...o, ...q })), tot = ws.reduce((a, b) => a + b, 0)
  let u = o.al === 'center' ? x - tot / 2 : o.al === 'right' ? x - tot : x
  segs.forEach(([t, q], i) => { T(t, u, y, { ...o, ...q, al: 'left' }); u += ws[i] }); return tot
}
export const box = (x, y, w, h, r, fill, o = {}) => {
  const { a = 1, st, lw = 3, sh = 0, dash } = o; if (a <= .002 || w <= 0 || h <= 0) return
  c.globalAlpha = A * Math.min(1, a)
  if (sh) { c.fillStyle = 'rgba(8,36,47,.10)'; c.beginPath(); c.roundRect(x + sh, y + sh, w, h, r); c.fill() }
  c.beginPath(); c.roundRect(x, y, w, h, Array.isArray(r) ? r : Math.min(r, w / 2, h / 2))
  if (fill) { c.fillStyle = fill; c.fill() }
  if (st && lw > .2) { c.strokeStyle = st; c.lineWidth = lw; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]) }
}
export const circ = (x, y, r, fill, o = {}) => {
  const { a = 1, st, lw = 3, p = 1, from = -Math.PI / 2 } = o; if (r <= 0 || a <= .002 || p <= 0) return
  c.globalAlpha = A * Math.min(1, a); c.beginPath(); c.arc(x, y, r, from, from + 2 * Math.PI * p)
  if (fill) { c.fillStyle = fill; c.fill() } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.lineCap = 'round'; c.stroke() }
}
export const line = (x1, y1, x2, y2, o = {}) => {
  const { col = INK, lw = 4, p = 1, a = 1, arrow = 0, dash } = o; if (p <= 0 || a <= .002 || lw <= .2) return
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), g = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x - x1, y - y1)
  c.globalAlpha = A * Math.min(1, a); c.strokeStyle = c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.setLineDash(dash || [])
  const k = arrow ? Math.min(arrow * .8, L) : 0
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x - k * Math.cos(g), y - k * Math.sin(g)); c.stroke(); c.setLineDash([])
  if (arrow && L > 2) { const q = Math.min(arrow, L); c.beginPath(); c.moveTo(x, y); c.lineTo(x - q * Math.cos(g - .45), y - q * Math.sin(g - .45)); c.lineTo(x - q * Math.cos(g + .45), y - q * Math.sin(g + .45)); c.fill() }
}
export const path = (pts, o = {}) => {
  const { col = INK, lw = 5, fill, a = 1, p = 1, close } = o; if (a <= .002 || p <= 0) return
  const n = Math.max(2, Math.ceil(pts.length * p)); c.globalAlpha = A * Math.min(1, a); c.beginPath()
  pts.slice(0, n).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (close) c.closePath()
  if (fill) { c.fillStyle = fill; c.fill() } else { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke() }
}
export const pill = (t, cx, cy, o = {}) => { // étiquette centrée ; renvoie sa largeur
  const { s = 34, fill = WHITE, col = INK, f = MONO, w = 500, a = 1, px = 24, h = s * 1.8, st, k = 1, minw = 0, dash } = o
  const q = Math.max(minw, mes(t, { s, f, w }) + 2 * px)
  if (a > .002 && k > 0) move(0, 0, () => { box(cx - q / 2, cy - h / 2, q, h, 14, fill, { a, st, dash }); T(t, cx, cy + 1, { s, f, w, col, al: 'center', a }) }, k, cx, cy)
  return q
}
export const loupe = (x, y, r, col = PINK, o = {}) => { const { lw = r * .24, a = 1, fill } = o; line(x + r * .75, y + r * .75, x + r * 1.75, y + r * 1.75, { col, lw: lw * 1.25, a }); circ(x, y, r, fill, { st: col, lw, a }) }
export const page = (x, y, w, o = {}) => { // petite page de texte, coin plié
  const { col = INK, fill = '#F7FBFC', a = 1, n = 5, hl = -1 } = o, h = w * 1.3, k = w * .26
  path([[x, y], [x + w - k, y], [x + w, y + k], [x + w, y + h], [x, y + h]], { fill, a, close: 1 })
  path([[x, y], [x + w - k, y], [x + w, y + k], [x + w, y + h], [x, y + h]], { col, a: a * .55, lw: Math.max(1.5, w * .02), close: 1 })
  path([[x + w - k, y], [x + w - k, y + k], [x + w, y + k]], { fill: col, a: a * .35, close: 1 })
  for (let i = 0; i < n; i++) box(x + w * .14, y + h * (.26 + i * .66 / n), w * [.7, .58, .72, .5, .64][i % 5], Math.max(2, h * .055), 9, i === hl ? PINK : col, { a: a * (i === hl ? 1 : .55) })
}
export const check = (x, y, r, ok, k = 1) => move(0, 0, () => { circ(x, y, r, ok ? OK : '#B3261E'); ok ? path([[x - r * .45, y], [x - r * .1, y + r * .36], [x + r * .48, y - r * .36]], { col: WHITE, lw: r * .22 }) : [1, -1].forEach(q => line(x - r * .36, y - r * .36 * q, x + r * .36, y + r * .36 * q, { col: WHITE, lw: r * .22 })) }, k, x, y)
export const bg = (col, a = 1) => { c.globalAlpha = A * a; c.fillStyle = col; c.fillRect(-60, -60, W + 120, H + 120) }
export const clip = (f, g) => { c.save(); c.beginPath(); f(c); c.clip(); g(); c.restore() }
