// Éléments récurrents : corpus fil rouge, requête, quiz.
import { readFileSync } from 'node:fs'
import * as L from './lib.mjs'
import { P, K, C, now } from './moteur.mjs'
const { INK, PINK, WHITE, MUTE, DC, MONO, DISP, T, RT, box, circ, pill, mes, loupe, clamp, move, alpha } = L
export const X = JSON.parse(readFileSync(new URL('../data/calculs.json', import.meta.url)))
export const carteDoc = (i, x, y, w, h = 110, o = {}) => {
  const { a = 1, s = 34, k = 1, txt = X.docs[i - 1] } = o
  move(0, 0, () => alpha(a, () => { box(x, y, w, h, 16, WHITE, { sh: 7 }); box(x, y, 110, h, [16, 0, 0, 16], DC[i]); T('D' + i, x + 55, y + h / 2, { s: 44, f: DISP, w: 700, col: WHITE, al: 'center' }); T(txt, x + 140, y + h / 2, { s }) }), k, x + w / 2, y + h / 2)
}
export const jeton = (i, cx, cy, o = {}) => { const { r = 36, k = 1, a = 1, fill = DC[i] } = o; if (k <= 0) return; alpha(a, () => move(0, 0, () => { box(cx - r, cy - r, 2 * r, 2 * r, 14, fill); T(String(i), cx, cy + 1, { s: r * 1.05, f: DISP, w: 700, col: WHITE, al: 'center' }) }, k, cx, cy)) }
export const barre = (txt, x, y, w, h = 100, o = {}) => { // barre de recherche
  const { car = 1, curseur = false, s = 42 } = o
  box(x, y, w, h, h / 2, WHITE, { st: PINK, lw: 6 }); loupe(x + h * .52, y + h * .44, h * .17)
  const v = txt.slice(0, Math.round(txt.length * car)); T(v, x + h * 1.05, y + h / 2 + 1, { s })
  if (curseur && now() % 1 < .55) box(x + h * 1.05 + mes(v, { s }) + 6, y + h * .27, 4, h * .46, 0, INK)
}
export const quiz = (l1, l2, rep) => () => { // fond rose, compte à rebours, réponse
  T('À vous de jouer', 120, 150, { s: 44, f: DISP, w: 700, col: WHITE, a: .85 })
  T(l1, 120, 300, { s: 76, f: DISP, w: 700, col: WHITE }); T(l2, 120, 395, { s: 76, f: DISP, w: 700, col: WHITE })
  const u = clamp((now() - C('timer')) / 5), a = 1 - P('ans', .4)
  alpha(a * P('timer', .4), () => { circ(960, 700, 150, null, { st: 'rgba(255,255,255,.3)', lw: 20 }); circ(960, 700, 150, null, { st: WHITE, lw: 20, p: 1 - u }); T(String(Math.max(1, Math.ceil(5 * (1 - u)))), 960, 706, { s: 150, f: DISP, w: 700, col: WHITE, al: 'center' }) })
  alpha(1 - a, rep)
}
