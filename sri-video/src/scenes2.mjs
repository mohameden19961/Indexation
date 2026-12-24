import * as L from './lib.mjs'
import { scene, P, K, C, on, now, titre, icone } from './moteur.mjs'
import { X, carteDoc, jeton, barre, quiz } from './commun.mjs'
const { ICE, INK, PINK, WHITE, MUTE, PALE, OK, DC, DISP, MONO, T, RT, box, circ, line, path, pill, mes, loupe, page, check, clamp, lerp, eOut, eIO, eBack, alpha, move, fr, clip } = L
const ROSE = '#FFD7E6', B = { f: DISP, w: 700 }, MB = { f: MONO, w: 700 }
const lin = x => x

// ───────── 4. Index inversé
const uniq = d => [...new Set(d)]
scene('index', [
  { a: 'inv', f() {
    titre('Chercher « index » en lisant tout ?')
    const z = P('bill', .9, 0, eIO), u = clamp((now() - C('naive') - .8) / 4.2)
    move(0, 0, () => X.prep.forEach((d, i) => { const x = 120 + i * 430, pass = u * 4 > i, act = pass && u * 4 < i + 1 && u < 1
      box(x, 230, 390, 560, 22, WHITE, { sh: 8, st: act ? PINK : null, lw: 8 }); box(x, 230, 390, 100, 22, DC[i + 1]); box(x, 290, 390, 40, 0, DC[i + 1]); T('D' + (i + 1), x + 195, 282, { s: 50, ...B, col: WHITE, al: 'center' })
      d.forEach((t, j) => { const hit = t === 'index' && u * 4 > i + (j + 1) / 6; if (hit) box(x + 30, 352 + j * 84, 330, 68, 12, PINK); T(t, x + 50, 387 + j * 84, { s: 42, ...MB, col: hit ? WHITE : INK }) })
      if (act) box(x + 10, 340 + 430 * ((u * 4) % 1), 370, 6, 3, PINK) }), 1 - .93 * z, 960, 500)
    if (z > 0) for (let i = 0; i < 40 * 19; i++) { const a = clamp(z * 2.4 - Math.hypot(i % 40 - 20, Math.floor(i / 40) - 9) / 16); box(135 + (i % 40) * 42, 200 + Math.floor(i / 40) * 40, 26, 30, 5, DC[1 + i * 7 % 4], { a: a * .8 }) }
    alpha(P('bill', .6, .7), () => { box(560, 420, 800, 190, 28, INK); T('des milliards de pages', 960, 516, { s: 64, ...B, col: WHITE, al: 'center' }) })
  } },
  { de: 'inv', a: 'build', f() {
    titre('Inverser le point de vue')
    const q = P('i1', .6, 0, eIO)
    alpha(P('book') * (1 - q), () => { box(400, 220, 1120, 720, 24, WHITE, { sh: 10 }); line(960, 240, 960, 920, { col: PALE, lw: 6 }); T('Index', 460, 300, { s: 60, ...B }); [['algorithme', '12, 48'], ['base de données', '7, 31'], ['hyperlien', '22'], ['index', '9, 54, 87'], ['moteur', '3, 54'], ['requête', '18, 60']].forEach(([a, b], i) => { const y = 400 + i * 82, h = i === 3 ? P('book', .5, 2) : 0; box(440, y - 34, 490, 68, 10, ROSE, { a: h }); T(a, 460, y, { s: 36, w: h > .5 ? 700 : 500 }); T(b, 910, y, { s: 36, al: 'right', w: 700, col: h > .5 ? PINK : INK }) }); [9, 54, 87].forEach((n, i) => { const x = 1035 + i * 145; move(0, 0, () => { page(x, 480, 120, { col: PINK }); T('p. ' + n, x + 60, 690, { s: 34, w: 700, al: 'center' }) }, K('book', 2.6 + i * .3), x + 60, 560) }) })
    alpha(P('i1'), () => { box(120, 230, 800, 640, 24, WHITE, { sh: 8 }); T('Document → mots', 170, 300, { s: 50, ...B }); X.prep.forEach((d, i) => { const y = 410 + i * 118; jeton(i + 1, 205, y, { k: K('i1', .3 + i * .15) }); line(260, y, 320, y, { arrow: 20, col: MUTE }); T(uniq(d).slice(0, 4).join(', '), 345, y, { s: 32, f: MONO }) }) })
    alpha(P('i2'), () => { box(1000, 230, 800, 640, 24, INK, { sh: 0 }); T('Mot → documents', 1050, 300, { s: 50, ...B, col: WHITE }); ['index', 'moteur', 'pag', 'robot'].forEach((t, i) => { const y = 410 + i * 118; T(t, 1050, y, { s: 42, ...MB, col: WHITE }); line(1250, y, 1310, y, { arrow: 20, col: PALE }); X.postings[t].forEach((d, j) => jeton(d, 1380 + j * 96, y, { k: K('i2', .3 + i * .15 + j * .1) })) }) })
  } },
  { de: 'build', a: 'and', f() {
    titre('Construction, document par document')
    X.prep.forEach((d, i) => { const h = on('b' + (i + 1), ['b2', 'b3', 'b4', 'voc'][i]), a = .35 + .65 * P('b' + (i + 1)), y = 220 + i * 190; alpha(a, () => { box(120, y, 600, 166, 18, WHITE, { sh: 7, st: h > .05 ? DC[i + 1] : null, lw: 8 * h }); jeton(i + 1, 185, y + 83, { r: 42 }); const u = d.map((t, j) => t + (d.indexOf(t) !== j ? '' : '')); T(u.slice(0, 2).join('  '), 260, y + 55, { s: 38, ...MB }); T(u.slice(2).join('  '), 260, y + 112, { s: 38, ...MB }) }) })
    const v = P('voc'), p = P('post'), r = P('tri'); box(840, 210, 330, 750, 18, ROSE, { a: v * (1 - P('post', .4)) }); box(1190, 210, 610, 750, 18, ROSE, { a: p })
    X.vocab.forEach((t, i) => { const y = 262 + i * 92, first = X.postings[t][0], ap = P('b' + first, .4, .5 + i * .06); T(t, 870, y, { s: 42, ...MB, a: ap }); line(840, y + 46, 1800, y + 46, { col: PALE, lw: 3, a: i < 7 ? 1 : 0 })
      X.postings[t].forEach((d, j) => { const q = P('b' + d, .75, .4 + i * .06, eIO); if (q <= 0) return; const gx = 1250 + j * 100; jeton(d, lerp(560, gx, q), lerp(303 + (d - 1) * 190, y, q) - 40 * Math.sin(Math.PI * q), { r: 32 }); if (j) T('<', gx - 50, y, { s: 34, w: 700, col: PINK, al: 'center', a: r }) }) })
    T('Vocabulaire', 870, 990, { s: 34, ...B, col: PINK, a: v }); T('Posting lists', 1220, 990, { s: 34, ...B, col: PINK, a: p }); T('numéros triés', 1770, 990, { s: 34, al: 'right', col: PINK, w: 600, a: r })
  } },
  { de: 'and', a: 'cost', f() {
    titre('index ET pag : intersection de deux listes')
    const L1 = [1, 3], L2 = [2, 3, 4], px = i => 560 + i * 230
    const a = P('g1', .5, 1.6, eIO), b = P('g2', .5, 1.4, eIO), f = P('g3', .4, .9), R = P('res')
    ;[['index', L1, 330, 'l1', a, 'haut'], ['pag', L2, 620, 'l2', b, 'bas']].forEach(([t, l, y, q, m]) => { T(t, 120, y, { s: 64, ...MB, a: P(q) }); l.forEach((d, i) => { const hit = d === 3 ? f : 0, past = (l === L1 ? i < m : i < m); circ(px(i), y, 86, null, { st: PINK, lw: 12, a: hit }); jeton(d, px(i), y, { r: 62, k: K(q, i * .2), a: past && m > .9 ? .3 : 1 }) })
      const x = px(m), s = l === L1 ? -1 : 1, yy = y + s * 92; alpha(P('ptr'), () => path([[x, yy], [x - 26, yy + s * 42], [x + 26, yy + s * 42]], { fill: PINK, close: 1 })) })
    const msg = [['g1', '1 < 2', 'on avance en haut'], ['g2', '3 > 2', 'on avance en bas'], ['g3', '3 = 3', 'trouvé !']]; msg.forEach(([q, m, d], i) => alpha(on(q, i < 2 ? msg[i + 1][0] : 'res'), () => { box(1290, 330, 510, 290, 24, i === 2 ? PINK : INK); T(m, 1545, 430, { s: 96, ...B, col: WHITE, al: 'center' }); T(d, 1545, 540, { s: 42, col: WHITE, al: 'center' }) }))
    alpha(R, () => { box(1290, 330, 510, 290, 24, PINK); T('Résultat', 1545, 400, { s: 44, ...B, col: WHITE, al: 'center' }); jeton(3, 1545, 510, { r: 62, k: K('res', .2) }) })
    carteDoc(3, 120, 830, 1140, 124, { a: P('res', .5, .8), s: 46 })
  } },
  { de: 'cost', f() {
    titre('Un parcours linéaire')
    const q = P('or', .6); alpha(1 - q, () => { ;[['liste 1', 5, 330], ['liste 2', 9, 490]].forEach(([t, n, y], k) => { T(t, 120, y, { s: 44, ...B }); for (let i = 0; i < n; i++) { const p = clamp((now() - C('cost') - .3) / 4) * n > i; box(340 + i * 112, y - 45, 92, 90, 12, p ? (k ? DC[4] : DC[1]) : PALE) } }); T('coût ∝ longueur 1 + longueur 2', 120, 700, { s: 74, ...B, a: P('cost2') }); T('et non la taille du web', 120, 800, { s: 54, col: PINK, w: 600, a: P('cost2', .5, 2) }) })
    alpha(q, () => { T('index OU pag', 120, 300, { s: 72, ...MB }); T('Union : tout document présent dans au moins une liste', 120, 390, { s: 42, col: MUTE }); [1, 2, 3, 4].forEach(i => { jeton(i, 260 + (i - 1) * 260, 620, { r: 90, k: K('or', .6 + i * .35) }) }) })
  } }], (c, p) => { [-66, 0, 66].forEach((y, i) => { box(-100, y - 22, 66, 44, 8, c); line(-26, y, -2, y, { col: c, lw: 6, p: clamp(p * 3 - i) }); for (let j = 0; j < [2, 3, 1][i]; j++) box(8 + j * 34, y - 14, 28 * clamp(p * 4 - i - j * .4), 28, 6, null, { st: c, lw: 6 }) }) }, '#0B6B52')

// ───────── 5. Booléen strict
const disque = (x, y, r) => c => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7) }
scene('booleen', [
  { a: 'plus', f() {
    titre('Présent ou absent : 1 ou 0'); const v = P('venn', .7, 0, eIO), ts = ['index', 'pag', 'robot', 'moteur']
    alpha(1 - v, () => { for (let d = 1; d <= 4; d++) jeton(d, 620 + d * 210, 280, { r: 46 }); ts.forEach((t, i) => { T(t, 330, 415 + i * 120, { s: 48, ...MB }); for (let d = 1; d <= 4; d++) { const o = X.postings[t].includes(d), k = K('b0', (i + d) * .12); move(0, 0, () => { box(620 + d * 210 - 85, 365 + i * 120, 170, 100, 14, o ? INK : WHITE); T(o ? '1' : '0', 620 + d * 210, 416 + i * 120, { s: 54, ...MB, al: 'center', col: o ? WHITE : MUTE }) }, k, 620 + d * 210, 415 + i * 120) } }); ['ET', 'OU', 'SAUF'].forEach((t, i) => pill(t, 780 + i * 260, 920, { s: 46, ...B, fill: PINK, col: WHITE, k: K('ops', .6 + i * .3) })) })
    alpha(v, () => { const r = 260, a = [700, 580], b = [1040, 580], A = disque(...a, r), O = disque(...b, r)
      circ(...a, r, WHITE); circ(...b, r, WHITE)
      alpha(on('v1', 'v2'), () => clip(A, () => circ(...b, r, PINK))); alpha(on('v2', 'v3'), () => { circ(...a, r, PINK); circ(...b, r, PINK) }); alpha(on('v3'), () => { circ(...a, r, PINK); clip(A, () => circ(...b, r, WHITE)) })
      circ(...a, r, null, { st: INK, lw: 7 }); circ(...b, r, null, { st: INK, lw: 7 }); T('index', 560, 285, { s: 46, ...MB, al: 'center' }); T('pag', 1190, 285, { s: 46, ...MB, al: 'center' })
      jeton(1, 590, 580); jeton(3, 870, 580); jeton(2, 1160, 520); jeton(4, 1160, 640)
      ;[['v1', 'ET', 'la zone commune', 'v2'], ['v2', 'OU', 'tout', 'v3'], ['v3', 'SAUF', 'le premier sans le second']].forEach(([q, t, d, z]) => alpha(on(q, z), () => { T(t, 1400, 540, { s: 120, ...B, col: PINK }); T(d, 1400, 640, { s: 33 }) })) })
  } },
  { de: 'plus', a: 'lim', f() { icone(4, 1440, 530, 520, INK, P('plus', 1.6, .3, eIO)); ['simple', 'rapide', 'prévisible'].forEach((t, i) => { const d = 1.9 + i * .85; check(200, 330 + i * 200, 52, true, K('plus', d)); T(t, 300 + 40 * (1 - P('plus', .5, d)), 330 + i * 200, { s: 130, ...B, a: P('plus', .5, d) }) }) } },
  { de: 'lim', a: 'next', f() {
    titre('Tout ou rien'); const c2 = (x, t, l, q, n) => alpha(P(q), () => { box(x, 220, 820, 480, 24, WHITE, { sh: 8 }); RT([['index ', MB], [t, { ...B, col: PINK }], [' pag', MB]], x + 50, 300, { s: 54 }); [1, 2, 3, 4].forEach(d => jeton(d, x + 130 + (d - 1) * 185, 460, { r: 62, k: K(q, .3 + d * .1), a: l.includes(d) ? 1 : .18 })); T(n, x + 50, 630, { s: 42, w: 600 }) })
    c2(120, 'ET', [3], 'x1', '1 réponse : trop peu'); c2(980, 'OU', [1, 2, 3, 4], 'x3', '4 réponses, sans ordre')
    const a = on('x2', 'x3'); circ(250, 460, 88, null, { st: PINK, lw: 10, a }); T('parle d’index, mais rejeté', 170, 565, { s: 34, col: PINK, w: 700, a })
    ;[['nob', 'Pas de degré de pertinence, donc pas de classement'], ['nof', 'Cité 10 fois = cité 1 fois']].forEach(([q, t], i) => { check(160, 800 + i * 100, 32, false, K(q)); T(t, 220, 800 + i * 100, { s: 50, ...B, a: P(q) }) })
  } },
  { de: 'next', fond: INK, f() { const q = P('next2', .8, 0, eIO)
    alpha(1 - .75 * q, () => { T('Présent ou absent ?', 960, lerp(480, 280, q), { s: lerp(120, 70, q), ...B, col: WHITE, al: 'center' }) })
    alpha(q, () => { T('À quel point ?', 960, 480, { s: 150, ...B, col: PINK, al: 'center' }); box(460, 690, 1000, 26, 13, WHITE, { a: .25 }); const u = .5 + .42 * Math.sin((now() - C('next2')) * 1.8); box(460, 690, 1000 * u, 26, 13, PINK); circ(460 + 1000 * u, 703, 38, WHITE); T('0', 420, 703, { s: 44, ...B, col: WHITE, al: 'right' }); T('1', 1505, 703, { s: 44, ...B, col: WHITE }); T(fr(u, 2), 460 + 1000 * u, 780, { s: 44, ...MB, col: WHITE, al: 'center' }) })
  } }], (c, p) => { const d = 46 * (2 - p); circ(-d, 0, 74, null, { st: c, lw: 9 }); circ(d, 0, 74, null, { st: c, lw: 9 }); clip(disque(-d, 0, 74), () => circ(d, 0, 74, c, { a: .6 * p })) }, '#A83A00')

// ───────── 6. Vectoriel
const axes = (x, y, w, h, tx, ty) => { line(x, y, x + w, y, { arrow: 24, lw: 5 }); line(x, y, x, y - h, { arrow: 24, lw: 5 }); T(tx, x + w, y + 78, { s: 32, col: MUTE, al: 'right' }); T(ty, x + 24, y - h + 4, { s: 32, col: MUTE }) }
scene('vectoriel', [
  { a: 'tf', f() {
    titre('Un texte devient une liste de nombres'); carteDoc(3, 120, 230, 1040, 120, { s: 46 })
    line(640, 375, 640, 450, { arrow: 28, col: PINK, lw: 8, p: P('a', .5, 2) }); T('[', 120, 560, { s: 130, f: DISP, w: 400, a: P('a', .4, 2.4) }); ;['index', 'pag', 'robot', 'web'].forEach((t, i) => { const k = X.vocab.indexOf(t), a = P('a', .5, 2.6 + i * .3); T(t, 270 + i * 260, 500, { s: 34, f: MONO, col: MUTE, al: 'center', a }); T(X.W[2][k] ? fr(X.W[2][k]) : '0', 270 + i * 260, 575, { s: 56, ...MB, al: 'center', a }) }); T(']', 1150, 560, { s: 130, f: DISP, w: 400, a: P('a', .4, 3.6) })
    alpha(P('w'), () => { box(120, 720, 700, 200, 22, INK); T('fréquence', 470, 790, { s: 60, ...B, col: WHITE, al: 'center' }); T('dans le document', 470, 860, { s: 36, col: WHITE, al: 'center' }) }); alpha(P('w', .5, 1.2), () => { T('×', 895, 820, { s: 110, ...B, col: PINK, al: 'center' }); box(970, 720, 700, 200, 22, INK); T('rareté', 1320, 790, { s: 60, ...B, col: WHITE, al: 'center' }); T('dans la collection', 1320, 860, { s: 36, col: WHITE, al: 'center' }) })
  } },
  { de: 'tf', a: 'idf', f() {
    titre('TF : la fréquence, amortie'); const x0 = 830, y0 = 870, sx = 9, sy = 175, f = n => n < 1 ? 0 : 1 + Math.log10(n), q = P('tf3', 2, .4, eIO)
    alpha(1 - P('tf3', .4), () => { alpha(P('tf1'), () => { box(420, 240, 420, 560, 22, WHITE, { sh: 8 }); T('page', 630, 300, { s: 44, ...MB, al: 'center', col: MUTE }); for (let i = 0; i < 10; i++) box(460 + (i % 2) * 175, 350 + Math.floor(i / 2) * 82, 160, 60, 10, PINK, { a: P('tf1', .3, .4 + i * .1) }) }); alpha(P('tf2'), () => { T('10 fois le mot', 960, 460, { s: 70, ...B }); T('≠ 10 fois plus', 960, 540, { s: 70, ...B, col: PINK }); T('pertinent', 960, 625, { s: 70, ...B, col: PINK }) }) })
    T('TF = 1 + log(tf)', 120, 330, { s: 66, ...B, a: P('tf3') }); T('0 si le terme est absent', 120, 410, { s: 38, col: MUTE, a: P('tf4', .5, 5) })
    ;[[1, '1'], [10, '2'], [100, '3']].forEach(([n, v], i) => { const a = P('tf4', .5, .2 + i * 1.2); RT([[`tf = ${n}`, { f: MONO }], ['  →  ', { col: MUTE }], [v, { ...MB, col: PINK }]], 120, 540 + i * 90, { s: 48, a }) })
    alpha(P('tf3'), () => { axes(x0, y0, 960, 640, 'occurrences (tf)', 'poids TF'); [1, 2, 3].forEach(v => { line(x0, y0 - v * sy, x0 + 920, y0 - v * sy, { col: PALE, lw: 3 }); T(String(v), x0 - 28, y0 - v * sy, { s: 32, al: 'right', col: MUTE }) }); const pts = []; for (let n = 1; n <= 100; n += .5) pts.push([x0 + n * sx, y0 - f(n) * sy]); path(pts, { col: PINK, lw: 9, p: q }); [1, 10, 100].forEach((n, i) => { const k = K('tf4', .2 + i * 1.2); circ(x0 + n * sx, y0 - f(n) * sy, 17 * k, INK); T(String(n), x0 + n * sx, y0 + 34, { s: 32, al: 'center', w: 700, a: k }) }) })
  } },
  { de: 'idf', a: 'prod', f() {
    titre('IDF : la rareté'); alpha(P('idf1'), () => { T('IDF = log( N / df )', 120, 270, { s: 84, ...B }); RT([['N', { w: 700, col: PINK }], [' : nombre total de documents    ', {}], ['df', { w: 700, col: PINK }], [' : documents contenant le terme', {}]], 120, 365, { s: 36 }) })
    ;[['web', 'i1', 'log(4/4)'], ['pag', 'i2', 'log(4/3)'], ['index', 'i3', 'log(4/2)']].forEach(([t, q, l], i) => { const y = 520 + i * 150; alpha(P(q), () => { T(t, 120, y, { s: 56, ...MB }); [1, 2, 3, 4].forEach((d, j) => jeton(d, 390 + j * 92, y, { r: 38, k: K(q, .15 + j * .1), a: X.postings[t].includes(d) ? 1 : .15 })); T(l, 790, y, { s: 44, f: MONO }); box(1060, y - 38, 520, 76, 12, WHITE); box(1060, y - 38, 520 * X.idf[t] / X.idf.index * P(q, .9, .9, eIO), 76, 12, PINK); T(X.idf[t] ? fr(X.idf[t]) : '0', 1800, y, { s: 54, ...MB, al: 'right', a: P(q, .4, 1.2) }) }) })
    T('Plus le terme est rare, plus il pèse', 120, 960, { s: 44, ...B, col: PINK, a: P('i4') })
  } },
  { de: 'prod', a: 'geo', f() {
    const m = P('mat', .6, 0, eIO); alpha(1 - m, () => { T('TF × IDF', 960, 470, { s: 190, ...B, al: 'center' }); T('fréquent ici', 700, 640, { s: 52, w: 600, col: PINK, al: 'center', a: P('p1', .5, .6) }); T('rare ailleurs', 1180, 640, { s: 52, w: 600, col: PINK, al: 'center', a: P('p1', .5, 1.8) }) })
    alpha(m, () => { titre('La matrice TF-IDF du corpus'); T('log base 10', 1800, 128, { s: 36, col: MUTE, al: 'right' }); const cx = j => 560 + j * 235; [1, 2, 3, 4].forEach((d, j) => jeton(d, cx(j), 235, { r: 36 })); alpha(P('mq'), () => { pill('requête', cx(4) + 30, 235, { s: 32, ...B, fill: PINK, col: WHITE }) })
      X.vocab.forEach((t, i) => { const y = 325 + i * 76; T(t, 120, y, { s: 40, ...MB, a: P('mat', .4, .1 * i) }); X.W.forEach((w, j) => { const v = w[i], a = P('mat', .4, .15 + .1 * i + .06 * j), h = t === 'pag' && j === 1 ? on('m1', 'mq') : 0; box(cx(j) - 105, y - 33, 210, 66, 9, v ? DC[j + 1] : WHITE, { a: a * (v ? .18 + .6 * v / .602 : 1) }); box(cx(j) - 105, y - 33, 210, 66, 9, null, { st: PINK, lw: 8, a: h }); T(v ? fr(v) : '0', cx(j), y + 1, { s: 34, ...MB, al: 'center', a, col: v > .5 ? WHITE : v ? INK : '#8FA5AE' }) }); const v = X.q[i], a = P('mq', .4, .05 * i); box(cx(4) - 75, y - 33, 210, 66, 9, v ? PINK : WHITE, { a }); T(v ? fr(v) : '0', cx(4) + 30, y + 1, { s: 34, ...MB, al: 'center', a, col: v ? WHITE : '#8FA5AE' }) })
      T('pag dans D2 :  (1 + log 2) × 0,125 = 1,301 × 0,125 = 0,163', 120, 970, { s: 40, w: 700, col: PINK, a: on('m1', 'mq') }) })
  } },
  { de: 'geo', a: 'cos', f() {
    titre('Des flèches dans un espace de termes'); const x0 = 180, y0 = 900, R = 640
    axes(x0, y0, 860, 700, 'terme « index »', 'terme « pag »')
    const q = Math.atan2(X.q[4], X.q[2]); let g = .95 - .08 * P('g2'); g = lerp(g, q, P('g4', .9, 0, eIO)); let gq = q; const o = P('g5', .9, 0, eIO); g = lerp(g, Math.PI / 2, o); gq = lerp(gq, 0, o); const b = P('g6', .8, 0, eIO); g = lerp(g, .75, b); gq = lerp(gq, q, b)
    const r = R * lerp(.5, 1, P('g6', 1.4, 2.4, eIO) + (1 - b)), a1 = P('g1', .8, .8), v = (g, r) => [x0 + r * Math.cos(g), y0 - r * Math.sin(g)]
    alpha(P('g3'), () => { const c = L.ctx(); path([[x0, y0], ...Array.from({ length: 30 }, (_, i) => v(lerp(gq, g, i / 29), 210))], { fill: PINK, a: .25, close: 1 }); const [mx, my] = v((g + gq) / 2, 260); T('θ', mx, my, { s: 54, ...B, col: PINK, al: 'center' }) })
    line(x0, y0, ...v(gq, 600), { col: PINK, lw: 11, arrow: 40, p: a1 }); line(x0, y0, ...v(g, r), { col: DC[1], lw: 11, arrow: 40, p: a1 }); const [ax, ay] = v(gq, 600), [bx, by] = v(g, r); T('requête', ax + 24, ay - 30, { s: 38, w: 700, col: PINK, a: a1 }); T('document', bx + 24, by - 26, { s: 38, w: 700, col: DC[1], a: a1 })
    alpha(P('g3'), () => { T('cos θ', 1250, 330, { s: 60, ...B }); T(fr(Math.cos(g - gq), 2), 1250, 450, { s: 150, ...B, col: PINK }) })
    ;[['g4', 'Même direction', 'le cosinus vaut 1', 'g5'], ['g5', 'Angle droit', 'aucun terme commun : 0', 'g6'], ['g6', 'Deux fois plus long', 'presque la même direction']].forEach(([k, t, d, z]) => alpha(on(k, z), () => { T(t, 1250, 640, { s: 54, ...B }); T(d, 1250, 710, { s: 38, col: MUTE }) })); T('Schéma de principe', 1800, 960, { s: 28, col: MUTE, al: 'right' })
  } },
  { de: 'cos', a: 'rank', f() {
    titre('Similarité cosinus'); T('cos(d, q)  =', 120, 290, { s: 72, ...B }); T('d · q', 760, 240, { s: 72, ...B, al: 'center', a: P('cos', .5, .8) }); line(560, 292, 960, 292, { lw: 6, p: P('cos', .5, 1.4) }); T('‖d‖ × ‖q‖', 760, 350, { s: 72, ...B, al: 'center', a: P('cos', .5, 1.8) }); T('produit scalaire', 1010, 240, { s: 36, col: MUTE, a: P('cos', .5, .9) }); T('produit des normes', 1010, 350, { s: 36, col: MUTE, a: P('cos', .5, 2) })
    alpha(P('calc'), () => { carteDoc(3, 120, 440, 760, 96, { s: 36 }); T('index 0,301   pag 0,125   robot 0,301   web 0', 920, 489, { s: 32, f: MONO }) })
    ;[['n1', 'd · q', '0,301² + 0,125²', fr(X.dots[2])], ['n2', '‖d‖', '√(0,301² + 0,125² + 0,301²)', fr(X.norms[2])], ['n3', '‖q‖', '√(0,301² + 0,125²)', fr(X.nq)]].forEach(([q, a, b, c], i) => { const y = 620 + i * 88; T(a, 120, y, { s: 46, ...B, a: P(q) }); T('= ' + b, 290, y, { s: 42, f: MONO, a: P(q, .5, .3) }); T('= ' + c, 1140, y, { s: 46, ...MB, col: PINK, a: P(q, .4, i ? 1.4 : 5) }) })
    alpha(P('n4'), () => { box(1400, 590, 400, 240, 24, PINK); T('cos(D3, q)', 1600, 645, { s: 40, w: 600, col: WHITE, al: 'center' }); T(fr(X.cos[2]), 1600, 745, { s: 112, ...B, col: WHITE, al: 'center' }) }); T('Calcul fait avec les valeurs non arrondies', 120, 930, { s: 30, col: MUTE, a: P('n4') })
  } },
  { de: 'rank', a: 'quiz', f() {
    titre('Le classement final'); const ord = [3, 1, 2, 4], tri = P('r1', 1, -.2, eIO), q = { 3: 'r1', 1: 'r2', 2: 'r3', 4: 'r3' }
    const lm = P('lm', .6)
    ;[1, 2, 3, 4].forEach(d => { const y = 260 + lerp(d - 1, ord.indexOf(d), tri) * 150, v = X.cos[d - 1], h = on(q[d], q[d] === 'r1' ? 'r2' : q[d] === 'r2' ? 'r3' : 'r4'); jeton(d, 180, y, { r: 50 }); box(260, y - 50, 1240, 100, 14, WHITE); box(260, y - 50, 1240 * v / .8 * P('rank', 1.2, .3 + d * .15, eIO), 100, 14, DC[d]); box(260, y - 50, 1240, 100, 14, null, { st: PINK, lw: 7, a: h }); T(fr(v), 1800, y, { s: 64, ...MB, al: 'right', a: P('rank', .5, 1) }) })
    alpha(1 - lm, () => { T('contient les deux termes', 960, 880, { s: 46, ...B, al: 'center', col: DC[3], a: on('r1', 'r2') }); T('rejeté par le ET, retrouvé ici', 960, 880, { s: 46, ...B, al: 'center', col: DC[1], a: on('r2', 'r3') }); T('Un score pour chacun, donc un ordre', 960, 880, { s: 46, ...B, al: 'center', a: P('r4') }) })
    alpha(lm, () => { T('Limites', 120, 890, { s: 48, ...B, col: PINK }); T('ordre des mots ignoré', 380, 890, { s: 42, w: 600, a: P('lm', .5, 1.5) }); T('termes supposés indépendants', 980, 890, { s: 42, w: 600, a: P('lm', .5, 3.4) }) })
  } },
  { de: 'quiz', fond: PINK, f: quiz('Un terme apparaît dans tous les', 'documents. Quel poids TF-IDF ?', () => { T('0', 960, 690, { s: 340 * K('ans') + 1, ...B, col: WHITE, al: 'center' }); T('IDF = log(N/N) = log 1 = 0', 960, 920, { s: 54, ...B, col: WHITE, al: 'center', a: P('ans', .5, 1.4) }) }) }
], (c, p) => { const v = (g, r) => [-80 + r * Math.cos(g), 80 - r * Math.sin(g)]; line(-80, 80, 90, 80, { col: c, lw: 7, a: .6 }); line(-80, 80, -80, -90, { col: c, lw: 7, a: .6 }); line(-80, 80, ...v(.4, 175), { col: c, lw: 10, arrow: 30, p }); line(-80, 80, ...v(1.05, 175), { col: c, lw: 10, arrow: 30, p }); circ(-80, 80, 70, null, { st: c, lw: 7, from: -1.05, p: .65 / 6.283 * p }) }, '#3B2FA8')
