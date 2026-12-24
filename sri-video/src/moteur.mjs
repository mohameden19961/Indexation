// Assemble les scènes : plans fondus, cartes de chapitre, barre de progression.
import { readFileSync } from 'node:fs'
import * as L from './lib.mjs'
const { W, H, ICE, INK, PINK, WHITE, MUTE, PALE, DISP, clamp, eOut, eIO, eBack, alpha, move, T, box, bg, clip, circ } = L
export const TL = JSON.parse(readFileSync(new URL(`../build/timeline${process.env.LANGUE === 'ar' ? '.ar' : ''}.json`, import.meta.url)))
let t = 0, S = null
export const now = () => t
export const C = n => { const v = S.cues[n]; if (v === undefined) throw Error(`repère inconnu ${S.id}/${n}`); return v }
export const P = (n, d = .6, dl = 0, e = eOut) => e(clamp((t - (typeof n === 'number' ? n : C(n)) - dl) / d)) // progression 0..1 depuis un repère
export const K = (n, dl = 0) => eBack(clamp((t - (typeof n === 'number' ? n : C(n)) - dl) / .55)) // apparition élastique
export const on = (n, m) => P(n, .35) * (m ? 1 - P(m, .35) : 1) // actif entre deux repères
const scenes = {}
export const scene = (id, plans, icone, fond) => { scenes[id] = { plans, icone, fond } }
const icones = () => TL.scenes.slice(1).map(s => scenes[s.id].icone)
export const icone = (i, x, y, s, col, p = 1) => move(x, y, () => icones()[i](col, p), s / 200)
export const titre = (str, o = {}) => T(str, 120, 128, { s: 58, f: DISP, w: 700, col: INK, ...o })

function plan(p, fin) {
  const a = typeof p.de === 'number' ? p.de : C(p.de), b = p.a ? C(p.a) : fin
  if (t < a - .25 || t > b + .1) return
  const i = p.de === undefined ? 1 : clamp((t - a + .25) / .5), o = p.a ? 1 - clamp((t - b + .3) / .35) : 1
  const q = eOut(i)
  if (p.fond) alpha(Math.min(i * 1.6, 1) * (p.a ? 1 - clamp((t - b + .2) / .3) : 1), () => bg(p.fond))
  alpha(q * o, () => move((1 - q) * 50 - (1 - o) * 50, 0, p.f))
}
export function image(ctx, temps) {
  L.setCtx(ctx); t = temps
  const k = Math.max(0, TL.scenes.findIndex(s => t < s.fin)); S = TL.scenes[k]; const D = scenes[S.id]
  bg(ICE)
  D.plans.forEach((p, i) => { const de = i ? p.de : S.contenu; plan({ ...p, de }, S.fin) })
  if (k) carte(k, D)
  // barre de progression
  const x0 = 120, L0 = W - 240, fonce = D.plans.some(p => p.fond && p.fond !== ICE && t >= (p === D.plans[0] ? S.contenu : C(p.de)) && (!p.a || t < C(p.a)))
  if (!(k && t < S.contenu - .3)) TL.scenes.forEach((s, i) => {
    const u = x0 + L0 * s.debut / TL.duree + 3, w = L0 * (s.fin - s.debut) / TL.duree - 6
    box(u, 1040, w, 7, 4, fonce ? WHITE : INK, { a: .18 }); box(u, 1040, w * clamp((t - s.debut) / (s.fin - s.debut)), 7, 4, fonce ? WHITE : INK, { a: .85 })
  })
}
function carte(k, D) { // iris : la loupe s'ouvre sur le chapitre, puis sur son contenu
  const a = S.debut, b = S.contenu; if (t > b + .3) return
  const p = eIO(clamp((t - a) / .7)), q = eIO(clamp((t - b + .45) / .7)), R = 1250, col = D.fond
  if (p < 1) { bg(ICE) }
  clip(c => { c.arc(W / 2, H / 2, R * p, 0, 2 * Math.PI); if (q > 0) { c.moveTo(W / 2 + R * q, H / 2); c.arc(W / 2, H / 2, R * q, 2 * Math.PI, 0, true) } }, () => {
    bg(col)
    const i = P(a + .5, .8), y = 1 - i
    circ(1450, 540, 330 * K(a + .45), WHITE, { a: .12 })
    move(1450, 540, () => D.icone(WHITE, P(a + .6, 1.3, 0, eIO)), 2.1 * (.9 + .1 * i))
    T(String(k), 120, 330 + 40 * y, { s: 240, f: DISP, w: 700, col: WHITE, a: i })
    const mots = S.titre.split(' '), li = ['']
    for (const m of mots) (li.at(-1) + ' ' + m).length > 20 && li.at(-1) ? li.push(m) : (li[li.length - 1] = (li.at(-1) + ' ' + m).trim())
    li.forEach((l, j) => T(l, 120, 560 + j * 100 + 40 * (1 - P(a + .65 + j * .1, .7)), { s: 88, f: DISP, w: 700, col: WHITE, a: P(a + .65 + j * .1, .7) }))
  })
  if (p < 1) circ(W / 2, H / 2, R * p, null, { st: PINK, lw: 26 })
  if (q > 0 && q < 1) circ(W / 2, H / 2, R * q, null, { st: PINK, lw: 26 })
}
