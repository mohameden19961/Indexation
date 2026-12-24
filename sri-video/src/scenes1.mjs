import * as L from './lib.mjs'
import { scene, P, K, C, on, now, titre, icone, TL } from './moteur.mjs'
import { X, carteDoc, jeton, barre, quiz } from './commun.mjs'
const { W, ICE, INK, PINK, WHITE, MUTE, PALE, OK, DC, DISP, MONO, SANS, T, RT, box, circ, line, path, pill, mes, loupe, page, check, clamp, lerp, eOut, eIO, eBack, alpha, move, fr, bg, clip } = L
const rnd = i => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5; return v - Math.floor(v) }

// ───────── Introduction
scene('intro', [
  { a: 'idx', fond: INK, f() {
    const m = P('r', .8, 0, eIO), y = lerp(480, 170, m)
    T('Trois mots. Une réponse.', 960, 340, { s: 80, f: DISP, w: 700, col: WHITE, al: 'center', a: P(.3, .8) * (1 - m) })
    barre('indexation des pages', 460, y, 1000, 110, { car: clamp((now() - C('q') - .3) / 1.9), curseur: true })
    for (let i = 0; i < 5; i++) { const k = P('r', .5, .5 + i * .13), h = i === 0 ? P('s', .5) : 0, v = 330 + i * 134 + (1 - k) * 60
      alpha(k * (i ? 1 - .55 * P('s', .5) : 1), () => { box(460 - 20 * h, v, 1000 + 40 * h, 112, 18, WHITE, { st: h > .05 ? PINK : null, lw: 7 * h }); page(490, v + 16, 60, { col: INK }); box(590, v + 28, 560 - i * 50, 20, 8, INK, { a: .85 }); box(590, v + 64, 760 - (i * 83) % 200, 13, 6, INK, { a: .25 }) }) }
    pill('1er', 1400, 386, { fill: PINK, col: WHITE, f: DISP, w: 700, k: K('s', .2) })
  } },
  { de: 'idx', a: 'plan', f() {
    titre('Tout se prépare avant la question')
    const p = i => eIO(clamp((now() - C('idx') - .5 - i * .035) / 1.5))
    for (let i = 0; i < 48; i++) { const u = p(i), x0 = 130 + rnd(i) * 620, y0 = 230 + rnd(i + 99) * 640, x1 = 1067 + (i % 8) * 92, y1 = 360 + Math.floor(i / 8) * 88
      move(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 60, () => page(-20, -26, 40, { col: DC[1 + i % 4], fill: WHITE, n: 3 }), lerp(1.7, 1, u)) }
    box(1000, 270, 770, 610, 20, null, { st: INK, lw: 5, a: P('idx', .6, 1.6) }); box(1000, 210, 230, 62, 12, INK, { a: P('idx', .6, 1.6) }); T('index', 1115, 242, { s: 36, f: MONO, w: 700, col: WHITE, al: 'center', a: P('idx', .6, 1.6) })
    const q = P('how', .6); T('Comment le construire ?', 120, 480 + 30 * (1 - q), { s: 62, f: DISP, w: 700, a: q })
    const r = P('how', .6, 1.8); T('Comment classer ?', 120, 580 + 30 * (1 - r), { s: 62, f: DISP, w: 700, col: PINK, a: r })
  } },
  { de: 'plan', a: 'corp', f() {
    titre('Huit étapes, du texte brut au classement')
    const n = ['SGBD ou SRI', 'Le cycle', 'Prétraitement', 'Index inversé', 'Booléen strict', 'Vectoriel', 'Booléen pondéré', 'BM25']
    n.forEach((l, i) => { const x = 120 + (i % 4) * 428, y = 220 + Math.floor(i / 4) * 390, a = P('p' + (i + 1), .5), k = K('p' + (i + 1)), act = on('p' + (i + 1), i < 7 ? 'p' + (i + 2) : undefined)
      box(x, y, 396, 356, 22, null, { st: PALE, lw: 4 })
      move(0, 0, () => { box(x, y, 396, 356, 22, act > .5 ? PINK : INK, { a }); alpha(a, () => { icone(i, x + 198, y + 140, 170, WHITE, P('p' + (i + 1), 1.1, .15, eIO)); T(l, x + 28, y + 304, { s: 36, f: DISP, w: 700, col: WHITE }); T(String(i + 1), x + 366, y + 304, { s: 38, f: DISP, w: 500, col: WHITE, al: 'right', a: .7 }) }) }, .85 + .15 * k, x + 198, y + 178) })
  } },
  { de: 'corp', f() {
    titre('Notre exemple, du début à la fin')
    for (let i = 1; i <= 4; i++) carteDoc(i, 120 + 70 * (1 - P('docs', .6, i * .22)), 220 + (i - 1) * 142, 1100, 118, { a: P('docs', .5, i * .22), s: 40 })
    alpha(P('rq', .5), () => { T('La requête', 1300, 390, { s: 44, f: DISP, w: 700, col: PINK }); T('indexation', 1300, 480, { s: 80, f: DISP, w: 700 }); T('des pages', 1300, 575, { s: 80, f: DISP, w: 700 }) })
    barre('indexation des pages', 120, 830, 1100, 120, { car: P('rq', 1.4, .2, x => x), curseur: true, s: 46 })
  } }], () => {}, INK)

// ───────── 1. SGBD / SRI
const ET = [['Aminata', 'DWM3', 14], ['Brahim', 'RSS3', 12], ['Cheikh', 'DWM3', 16], ['Dieynaba', 'DSI3', 13], ['Emir', 'DWM3', 11]]
scene('sgbd', [
  { a: 'sql', f() {
    titre('Pourquoi pas une simple base de données ?')
    const s = "SELECT * FROM documents WHERE texte LIKE '%indexation%';", n = Math.round(s.length * clamp((now() - C('a') - 1) / 2.6))
    box(120, 230, 1680, 130, 18, INK); T(s.slice(0, n), 160, 297, { s: 40, f: MONO, col: WHITE })
    for (let i = 1; i <= 4; i++) carteDoc(i, 120, 410 + (i - 1) * 124, 1000, 104, { a: P('a', .5, .3 + i * .1) * (1 - .55 * P('a', .5, 4)), s: 36 })
    alpha(P('a', .5, 4), () => { T('0', 1470, 590, { s: 300, f: DISP, w: 700, col: PINK, al: 'center' }); T('ligne trouvée', 1470, 760, { s: 48, f: DISP, w: 700, al: 'center' }); T('D3 contient « indexe », pas « indexation »', 1470, 830, { s: 30, col: MUTE, al: 'center' }) })
  } },
  { de: 'sql', a: 'sri', f() {
    titre('Le SGBD : données structurées, réponse exacte')
    const q = P('req', .6), h = P('hit', .7)
    alpha(q, () => { box(1120, 230, 680, 250, 18, INK); [['SELECT', ' nom, note'], ['FROM', '   etudiants'], ['WHERE', "  filiere = 'DWM3'"]].forEach(([a, b], i) => RT([[a, { col: '#FF8DB8', w: 700 }], [b, { col: WHITE }]], 1160, 290 + i * 64, { s: 38, f: MONO })) })
    const cols = [120, 460, 760], x1 = 1040; ['nom', 'filiere', 'note'].forEach((t, i) => { const a = P('tab', .4, i * .18); box(cols[i], 230, [330, 290, 280][i], 84, 10, INK, { a }); T(t, cols[i] + 26, 273, { s: 34, f: MONO, w: 700, col: WHITE, a }) })
    ET.forEach((r, j) => { const ok = r[1] === 'DWM3', y = 326 + j * 104, s = P('hit', .3, j * .22)
      alpha(P('tab', .4, .5 + j * .1) * (ok ? 1 : 1 - .75 * s), () => { r.forEach((v, i) => { box(cols[i], y, [330, 290, 280][i], 92, 10, ok && s > .5 ? '#FFD7E6' : WHITE); T(String(v), cols[i] + 26, y + 47, { s: 36, w: i === 1 ? 700 : 500 }) }) }); if (s > 0) check(1078, y + 46, 25, ok, K('hit', j * .22)) })
    alpha(P('exact', .5), () => { T('3 lignes', 1160, 590, { s: 88, f: DISP, w: 700, col: PINK }); T('Oui ou non pour chaque ligne.', 1160, 690, { s: 38 }); T('Aucun ordre de pertinence.', 1160, 750, { s: 38 }) })
  } },
  { de: 'sri', a: 'cmp', f() {
    titre('Le SRI : texte libre, réponse classée')
    for (let i = 0; i < 9; i++) { const k = P('pg', .5, i * .1); move(0, 40 * (1 - k), () => alpha(k * (1 - P('rank', .5)), () => page(150 + (i % 3) * 170, 230 + Math.floor(i / 3) * 215, 130, { col: DC[1 + i % 4] }))) }
    alpha(P('vague', .5), () => barre('indexation des pages', 780, 240, 1020, 116, { car: P('vague', 1.6, 0, x => x), curseur: true, s: 46 }))
    alpha(1 - P('rank', .5), () => [['un cours ?', 960, 520], ['un outil ?', 1300, 640], ['une solution ?', 1580, 500]].forEach(([t, x, y], i) => { line(1290, 366, x, y - 45, { col: PINK, lw: 4, p: P('interp', .5, i * .75), dash: [4, 14] }); pill(t, x, y + 6 * Math.sin(now() * 1.6 + i), { s: 44, f: DISP, w: 700, fill: WHITE, st: PINK, k: K('interp', .2 + i * .75) }) }))
    alpha(P('rank', .5), () => { T('pertinence estimée', 1800, 425, { s: 32, col: MUTE, al: 'right' }); [3, 1, 2, 4].forEach((d, i) => { const y = 460 + i * 122, k = P('rank', .6, .4 + i * .25), w = [.92, .55, .24, .18][i]
      T(String(i + 1), 640, y + 48, { s: 64, f: DISP, w: 700, a: k, al: 'center' }); jeton(d, 760, y + 48, { k: K('rank', .4 + i * .25), r: 42 }); box(830, y + 14, 970, 68, 12, WHITE, { a: k }); box(830, y + 14, 970 * w * k, 68, 12, DC[d]) })
      page(180, 470, 300, { col: INK, hl: 1 }) })
  } },
  { de: 'cmp', f() {
    titre('Deux métiers différents')
    const x = [120, 540, 1190]; box(x[1], 210, 610, 100, 16, INK); box(x[2], 210, 610, 100, 16, PINK)
    T('SGBD', x[1] + 305, 262, { s: 52, f: DISP, w: 700, col: WHITE, al: 'center' }); T('SRI', x[2] + 305, 262, { s: 52, f: DISP, w: 700, col: WHITE, al: 'center' })
    ;[['Données', 'structurées', 'texte libre'], ['Requête', 'précise', 'vague'], ['Réponse', 'exacte', 'classée par pertinence'], ['Erreur', 'non : la condition décide', 'possible : on l’évalue']].forEach((r, i) => { const y = 334 + i * 164, a = P('c' + (i + 1), .5), b = P('c' + (i + 1), .5, .5)
      T(r[0], x[0], y + 74, { s: 44, f: DISP, w: 700, a }); box(x[1], y, 610, 148, 16, WHITE, { a }); T(r[1], x[1] + 305, y + 76, { s: 42, al: 'center', a }); box(x[2], y, 610, 148, 16, '#FFD7E6', { a: b }); T(r[2], x[2] + 305, y + 76, { s: 42, w: 700, al: 'center', a: b }) })
  } }], (c, p) => { box(-95, -80, 100, 160, 10, null, { st: c, lw: 9 }); [-40, 0, 40].forEach((y, i) => line(-95, y, 5, y, { col: c, lw: 7, p: clamp(p * 3 - i) })); line(-45, -80, -45, 80, { col: c, lw: 7, p }); loupe(50, 0, 36 * p, c, { lw: 11 }) }, '#1B4B8F')

// ───────── 2. Cycle
const etape = (n, x, y, nom, cue, hot, f) => { const a = P(cue, .5), k = K(cue); box(x, y, 520, 335, 22, null, { st: PALE, lw: 4 })
  move(0, 0, () => alpha(a, () => { box(x, y, 520, 335, 22, WHITE, { sh: 8, st: hot > .05 ? PINK : null, lw: 9 * hot }); f(x + 260, y + 125, now() - C(cue)); T(`${n}. ${nom}`, x + 30, y + 288, { s: 42, f: DISP, w: 700, col: hot > .5 ? PINK : INK }) }), .9 + .1 * k, x + 260, y + 167) }
scene('cycle', [
  { a: 'same', f() {
    const xs = [120, 700, 1280], y1 = 160, y2 = 640
    T('Hors ligne', 120, 105, { s: 52, f: DISP, w: 700, a: P('off') }); T('avant toute requête', 410, 108, { s: 34, col: MUTE, a: P('off') })
    T('En ligne', 120, 585, { s: 52, f: DISP, w: 700, a: P('on') }); T('à chaque requête', 355, 588, { s: 34, col: MUTE, a: P('on') })
    alpha(1 - P('off'), () => { T('De pages brutes', 960, 300, { s: 90, f: DISP, w: 700, al: 'center' }); T('à une liste classée', 960, 410, { s: 90, f: DISP, w: 700, al: 'center', col: PINK }) })
    alpha(P('off'), () => {
      etape(1, xs[0], y1, 'Collecte', 'e1', on('e1', 'e2'), (x, y, u) => { const n = [[-180, 0], [-70, -70], [-60, 65], [60, -20], [170, -70], [175, 55]], g = [[0, 1], [0, 2], [1, 3], [3, 4], [3, 5], [2, 3]]; g.forEach(([a, b], i) => line(x + n[a][0], y + n[a][1], x + n[b][0], y + n[b][1], { col: PALE, lw: 5, p: clamp(u * 1.5 - i * .3) })); n.forEach(([a, b], i) => { const k = eBack(clamp(u * 1.6 - i * .35)); if (k > 0) move(0, 0, () => page(x + a - 24, y + b - 31, 48, { col: DC[1 + i % 4], n: 3 }), k, x + a, y + b) }); const r = (u * .7) % 3, [A, B] = [g[0], g[2], g[3]][Math.floor(r)], f = eIO(r % 1); circ(x + lerp(n[A][0], n[B][0], f), y + lerp(n[A][1], n[B][1], f), 17, PINK) })
      etape(2, xs[1], y1, 'Prétraitement', 'e2', on('e2', 'e3'), (x, y, u) => { pill('les pages du web', x, y - 62, { s: 32, a: 1, st: PALE }); line(x, y - 22, x, y + 14, { arrow: 20, p: clamp(u - 1), col: MUTE }); pill('pag', x - 75, y + 55, { s: 34, fill: INK, col: WHITE, k: eBack(clamp(u - 2)) }); pill('web', x + 75, y + 55, { s: 34, fill: INK, col: WHITE, k: eBack(clamp(u - 2.4)) }) })
      etape(3, xs[2], y1, 'Indexation', 'e3', on('e3', 'on'), (x, y, u) => [['index', [1, 3]], ['pag', [2, 3, 4]], ['robot', [2, 3]]].forEach(([t, l], i) => { T(t, x - 200, y - 65 + i * 68, { s: 34, f: MONO, w: 700, a: clamp(u * 2 - i) }); l.forEach((d, j) => jeton(d, x - 10 + j * 66, y - 65 + i * 68, { r: 25, k: eBack(clamp(u * 2 - i - j * .5)) })) }))
      line(646, 330, 694, 330, { arrow: 24, col: PINK, lw: 7, p: P('e2', .4) }); line(1226, 330, 1274, 330, { arrow: 24, col: PINK, lw: 7, p: P('e3', .4) }) })
    alpha(P('on'), () => {
      etape(4, xs[0], y2, 'Requête', 'e4', on('e4', 'e5'), (x, y, u) => { pill('indexation des pages', x, y - 62, { s: 32, st: PINK }); line(x, y - 22, x, y + 14, { arrow: 20, p: clamp(u - 1), col: MUTE }); pill('index', x - 90, y + 55, { s: 34, fill: PINK, col: WHITE, k: eBack(clamp(u - 1.6)) }); pill('pag', x + 90, y + 55, { s: 34, fill: PINK, col: WHITE, k: eBack(clamp(u - 2)) }) })
      etape(5, xs[1], y2, 'Appariement', 'e5', on('e5', 'e6'), (x, y, u) => { pill('index', x - 160, y - 45, { s: 30, fill: PINK, col: WHITE }); pill('pag', x - 160, y + 45, { s: 30, fill: PINK, col: WHITE }); [[-45, 1], [-45, 3], [45, 2], [45, 3], [45, 4]].forEach(([a, d], i) => line(x - 90, y + a, x + 130, y - 82 + (d - 1) * 55, { col: DC[d], lw: 5, p: clamp(u * 1.3 - i * .4) })); [1, 2, 3, 4].forEach(d => jeton(d, x + 155, y - 82 + (d - 1) * 55, { r: 23 })) })
      etape(6, xs[2], y2, 'Classement', 'e6', on('e6'), (x, y, u) => [3, 1, 2, 4].forEach((d, i) => { const w = [330, 170, 42, 32][i] * eOut(clamp(u - .4 - i * .25)); jeton(d, x - 190, y - 82 + i * 55, { r: 22 }); box(x - 155, y - 100 + i * 55, w, 36, 7, DC[d]) }))
      line(646, 810, 694, 810, { arrow: 24, col: PINK, lw: 7, p: P('e5', .4) }); line(1226, 810, 1274, 810, { arrow: 24, col: PINK, lw: 7, p: P('e6', .4) }); line(1540, 502, 1010, 632, { arrow: 26, col: INK, lw: 6, p: P('e5', .7, .3), dash: [2, 14] }) })
  } },
  { de: 'same', a: 'split', f() {
    titre('Même traitement des deux côtés')
    const q = P('s4', .7, .4, eIO), y = 470, g = lerp(170, 0, q), miss = P('s3') * (1 - P('s4', .4))
    const bx = 640; T('dans l’index', 380, 320, { s: 38, col: MUTE, al: 'center', a: P('s1') }); T('dans la requête', 1540, 320, { s: 38, col: MUTE, al: 'center', a: P('s2') })
    alpha(P('s1'), () => { box(960 - bx - g, y - 80, bx - 6, 160, 24, INK); T('index', 960 - g - bx / 2, y, { s: 80, f: MONO, w: 700, col: WHITE, al: 'center' }) })
    alpha(P('s2'), () => { box(966 + g, y - 80, bx - 6, 160, 24, PINK); const xx = 966 + g + bx / 2, w = mes('indexation', { s: 80, f: MONO, w: 700 }), wi = mes('index', { s: 80, f: MONO, w: 700 }); const x0 = lerp(xx - w / 2, xx - wi / 2, q); T('index', x0, y, { s: 80, f: MONO, w: 700, col: WHITE }); T('ation', x0 + wi, y + 90 * q, { s: 80, f: MONO, w: 700, col: WHITE, a: 1 - q }) })
    alpha(miss, () => T('≠', 960, y, { s: 150, f: DISP, w: 700, col: PINK, al: 'center' }))
    alpha(P('s3') * (1 - P('s4', .4)), () => T('Aucun document trouvé', 960, 720, { s: 64, f: DISP, w: 700, al: 'center' }))
    if (q > .9) check(963, y, 52, true, K('s4', 1.05)); alpha(P('s4', .5, 1.1), () => { T('Trouvés :', 780, 720, { s: 64, f: DISP, w: 700, al: 'center' }); jeton(1, 1010, 718, { r: 48 }); jeton(3, 1130, 718, { r: 48 }) })
  } },
  { de: 'split', f() {
    titre('Pourquoi c’est si rapide')
    const a = P('sp1', 2.4, 0, eIO), b = P('sp2', .3, .2)
    T('À l’avance', 120, 330, { s: 48, f: DISP, w: 700 }); box(120, 380, 1680, 130, 20, WHITE); box(120, 380, 1680 * a, 130, 20, INK); clip(c => c.rect(120, 380, 1680 * a, 130), () => T('collecter, nettoyer, indexer', 160, 446, { s: 46, w: 600, col: WHITE }))
    T('À la requête', 120, 640, { s: 48, f: DISP, w: 700, a: P('sp2') }); box(120, 690, 1680, 130, 20, WHITE, { a: P('sp2') }); box(120, 690, 26, 130, 8, PINK, { a: b }); T('consulter l’index', 180, 756, { s: 46, w: 600, a: P('sp2', .5, .4) }); T('Longueurs illustratives, sans échelle', 1800, 900, { s: 28, col: MUTE, al: 'right' })
  } }], (c, p) => { for (let i = 0; i < 6; i++) { const g = -Math.PI / 2 + i * Math.PI / 3, k = clamp(p * 6 - i); circ(80 * Math.cos(g), 80 * Math.sin(g), 21 * k, i === 5 ? PINK : c); if (k >= 1 || i) { const h = g + .33; } circ(0, 0, 80, null, { st: c, lw: 6, p, a: .5 }) } }, '#0B5563')

// ───────── 3. Prétraitement
const D3 = 'Un robot indexe les pages du web.', M = D3.replace('.', '').split(' '), VID = { Un: 1, les: 1, du: 1 }
scene('pretraitement', [
  { a: 'tok', f() {
    titre('Pour la machine : une suite de caractères')
    carteDoc(3, 390, 280, 1140, 130, { s: 52, a: P('a') }); const n = D3.length, w = 50
    ;[...D3].forEach((h, i) => { const k = K('a', 2.6 + i * .06), x = 960 - n * w / 2 + i * w + w / 2; if (k <= 0) return; move(0, 0, () => { box(x - 22, 560, 44, 76, 8, h === ' ' ? PALE : INK); T(h, x, 598, { s: 38, f: MONO, w: 700, col: WHITE, al: 'center' }) }, k, x, 598); T(String(h.codePointAt(0)), x, 672, { s: 22, f: MONO, col: MUTE, al: 'center', a: k }) })
    T('code de chaque caractère', 960, 740, { s: 32, col: MUTE, al: 'center', a: P('a', .5, 5) })
  } },
  { de: 'tok', a: 'stop', f() {
    titre('1. Tokeniser : découper en unités')
    const g = P('cut', .9, .2, eIO), lo = P('low', .5, .4), s = 54, ws = M.map(m => mes(m, { s, f: MONO, w: 700 })), sp = 32, tot = ws.reduce((a, b) => a + b, 0), up = P('hard', .6, 0, eIO)
    let x = 960 - (tot + sp * 6 * (1 + g * .75) + 0) / 2, y = lerp(500, 330, up)
    M.forEach((m, i) => { box(x - 14 * g, y - 55, ws[i] + 28 * g, 110, 14, WHITE, { a: g, st: DC[3], lw: 4 }); const a0 = lo > .5 ? m.toLowerCase() : m; T(a0, x, y, { s, f: MONO, w: 700, col: i === 0 && lo > 0 && lo < 1 ? PINK : INK }); x += ws[i] + sp * (1 + g * .75) })
    T('.', x - sp * (1 + g * .75) + 18 * g, y + 260 * P('low', .8, 1.2), { s, f: MONO, w: 700, col: PINK, a: 1 - P('low', .8, 1.2) })
    alpha(P('hard'), () => { T('Les pièges du français', 120, 520, { s: 46, f: DISP, w: 700 })
      ;[['h1', "l'index", ['l’', 'index'], 'deux unités'], ['h2', 'peut-être', ['peut-être'], 'une seule unité']].forEach(([q, a, l, n], i) => alpha(P(q), () => { const X0 = 120 + i * 860; box(X0, 590, 820, 330, 22, WHITE, { sh: 8 }); T(a, X0 + 410, 660, { s: 58, f: MONO, w: 700, al: 'center' }); line(X0 + 410, 705, X0 + 410, 745, { arrow: 22, col: PINK, p: P(q, .4, .5) }); let u = X0 + 410 - (l.length > 1 ? 110 : 0); l.forEach((z, j) => pill(z, u + j * 210, 800, { s: 44, fill: INK, col: WHITE, k: K(q, .8 + j * .2) })); T(n, X0 + 410, 880, { s: 32, col: MUTE, al: 'center', a: P(q, .4, 1) }) })) })
  } },
  { de: 'stop', a: 'stem', f() {
    titre('2. Retirer les mots vides')
    const s = 54, m = M.map(z => z.toLowerCase()), vd = [1, 0, 0, 1, 0, 1, 0], w = m.map(z => mes(z, { s, f: MONO, w: 700 }) + 48), gone = i => P('st2', .8, i * .08, eIO), mk = i => P('st1', .4, i * .2), up = P('st3', .6, 0, eIO), y = lerp(460, 340, up)
    const act = w.map((z, i) => (z + 18) * (vd[i] ? 1 - gone(i) : 1)); let x = 960 - act.reduce((a, b) => a + b, 0) / 2
    m.forEach((z, i) => { const v = vd[i], cx = x + act[i] / 2; pill(z, cx, y + (v ? 190 * gone(i) : 0), { s, f: MONO, w: 700, fill: v && mk(i) > .5 ? '#FFD7E6' : P('st2', .4, .6) > .5 && !v ? DC[3] : WHITE, col: v && mk(i) > .5 ? PINK : P('st2', .4, .6) > .5 && !v ? WHITE : INK, a: v ? 1 - gone(i) : 1 }); x += act[i] })
    T('un · les · du : présents presque partout', 960, 640, { s: 40, al: 'center', a: P('st1', .5, .5) * (1 - P('st2')), col: PINK, w: 600 }); T('4 termes porteurs de sens', 960, 640, { s: 48, f: DISP, w: 700, al: 'center', a: P('st2', .5, .8) * (1 - P('st3')) })
    alpha(P('st3'), () => { box(120, 520, 1680, 340, 22, WHITE, { sh: 8 }); T('Attention à la négation', 170, 590, { s: 44, f: DISP, w: 700, col: PINK }); const q = P('st3', .8, 1.6, eIO); ['ne', 'pas', 'indexer'].forEach((z, i) => pill(z, [330, 500, 740][i], 740 + (i < 2 ? 60 * q : 0), { s: 52, fill: i < 2 ? '#FFD7E6' : INK, col: i < 2 ? PINK : WHITE, a: i < 2 ? 1 - q : 1 })); line(960, 740, 1130, 740, { arrow: 28, lw: 6, p: P('st3', .5, 1.8), col: PINK }); T('le sens s’inverse', 1180, 742, { s: 56, f: DISP, w: 700, a: P('st3', .5, 2.6) }) })
  } },
  { de: 'stem', a: 'code', f() {
    titre('3. Réunir les variantes d’un mot')
    alpha(1 - P('two', .4), () => ['indexe', 'indexer', 'indexation', 'pages', 'page'].forEach((z, i) => pill(z, 360 + i * 300, 540 + 50 * Math.sin(i * 2 + now()), { s: 50, fill: i < 3 ? INK : PINK, col: WHITE, k: K('stem', i * .15) })))
    const col = (x, t, cue, sub) => alpha(P('two') * (.35 + .65 * P(cue)), () => { box(x, 210, 820, 740, 24, WHITE, { sh: 8 }); T(t, x + 50, 285, { s: 56, f: DISP, w: 700, col: cue === 'm1' ? PINK : DC[1] }); T(sub, x + 50, 350, { s: 34, col: MUTE }) })
    col(120, 'Stemming', 'm1', 'des règles qui coupent les suffixes'); col(980, 'Lemmatisation', 'l1', 'la forme du dictionnaire')
    ;[['index', 'e', 'm1', 1.2], ['index', 'er', 'm1', 1.7], ['index', 'ation', 'm1', 2.2], ['pag', 'es', 'm2', 2.4]].forEach(([r, u, q, d], i) => { const y = 455 + i * 112, a = P(q, .4, d - 1), c = P(q, .6, d, eIO), s = 52, wr = mes(r, { s, f: MONO, w: 700 }); alpha(a, () => { T(r, 180, y, { s, f: MONO, w: 700 }); T(u, 180 + wr + 26 * c, y + 34 * c, { s, f: MONO, w: 700, col: PINK, a: 1 - .8 * c }); line(182 + wr, y - 38, 182 + wr, y + 38, { col: PINK, lw: 5, p: c }); line(560, y, 640, y, { arrow: 22, col: MUTE, p: c }); T(r, 680, y, { s, f: MONO, w: 700, a: P(q, .4, d + .5) }) }) })
    T('Rapide, mais « pag » n’est pas un mot', 170, 900, { s: 36, w: 600, col: PINK, a: P('m2', .5, 1) })
    ;[['pages', 'page'], ['indexe', 'indexer']].forEach(([r, u], i) => { const y = 455 + i * 112; alpha(P('l2', .4, i * 1.5), () => { T(r, 1040, y, { s: 52, f: MONO, w: 700 }); line(1300, y, 1380, y, { arrow: 22, col: MUTE, p: P('l2', .4, .4 + i * 1.5) }); T(u, 1420, y, { s: 52, f: MONO, w: 700, col: DC[1], a: P('l2', .4, .7 + i * 1.5) }) }) })
    alpha(P('l2', .5, 3.4), () => { pill('dictionnaire', 1180, 740, { s: 32, st: DC[1] }); T('+', 1360, 740, { s: 48, w: 700, al: 'center' }); pill('catégorie du mot', 1575, 740, { s: 32, st: DC[1] }); T('Plus propre, mais plus lent', 1030, 900, { s: 36, w: 600, col: DC[1] }) })
  } },
  { de: 'code', a: 'quiz', f() {
    titre('En Python, avec NLTK')
    box(120, 210, 1680, 440, 22, INK); const g = '#8FD3E8', r = '#FF8DB8', o = { s: 35, f: MONO }
    ;[['k1', [['tokens = ', {}], ['RegexpTokenizer', { col: g }], ['(', {}], ['r"\\w+"', { col: r }], [').tokenize(texte.lower())', {}]]],
      ['k2', [['vides  = set(', {}], ['stopwords', { col: g }], ['.words(', {}], ['"french"', { col: r }], ['))', {}]]],
      ['k2', [['mots   = [t for t in tokens if t not in vides]', {}]]],
      ['k3', [['stem   = ', {}], ['SnowballStemmer', { col: g }], ['(', {}], ['"french"', { col: r }], [')', {}]]],
      ['k3', [['termes = [stem.stem(t) for t in mots]', {}]]]].forEach(([q, seg], i) => { const u = P(q, .7, i === 2 || i === 4 ? .5 : 0, x => x); clip(c => c.rect(120, 210, 40 + 1640 * u, 440), () => alpha(u > 0 ? 1 : 0, () => { T(String(i + 1), 170, 275 + i * 78, { ...o, col: WHITE, a: .35 }); RT(seg.map(([t, z]) => [t, { col: WHITE, ...z }]), 230, 275 + i * 78, o) })) })
    ;[['k4', 'PorterStemmer', 'pour l’anglais', X.pf, false], ['k5', 'SnowballStemmer("french")', 'pour le français', X.sf, true]].forEach(([q, n, d, v, ok], i) => alpha(P(q), () => { const x = 120 + i * 860; box(x, 690, 820, 270, 22, WHITE, { sh: 8, st: ok ? OK : '#B3261E', lw: 5 }); T(n, x + 40, 745, { s: 36, f: MONO, w: 700 }); T(d, x + 40, 795, { s: 32, col: MUTE }); ['indexaient', 'recherchées'].forEach((z, j) => T(`${z} → ${v[j]}`, x + 40, 860 + j * 56, { s: 36, f: MONO })); check(x + 750, 750, 32, ok, K(q, .3)) }))
  } },
  { de: 'quiz', fond: PINK, f: quiz('Que devient notre requête', 'après ces trois opérations ?', () => {
    ;[['indexation', 'index', .9], ['des', '', 0], ['pages', 'pag', 2.2]].forEach(([a, b, d], i) => { const x = [460, 960, 1390][i], q = P('ans', .5, d + (i ? 0 : 0)); pill(a, x, 560, { s: 60, w: 700, fill: WHITE, a: b ? 1 : 1 - .75 * q }); if (!b) return line(x - 80, 560, x + 80, 560, { col: INK, lw: 8, p: q }); line(x, 630, x, 710, { col: WHITE, lw: 7, arrow: 28, p: q }); pill(b, x, 780, { s: 60, w: 700, fill: INK, col: WHITE, k: K('ans', d + .3) }) })
    T('Mêmes termes que dans l’index', 960, 925, { s: 48, f: DISP, w: 700, col: WHITE, al: 'center', a: P('ans2') })
  }) }], (c, p) => { [-62, 0, 62].forEach((y, i) => { box(-95, y - 21, [190, 130, 160][i], 42, 8, null, { st: c, lw: 8 }); line([20, -10, 10][i], y - 38, [20, -10, 10][i], y + 38, { col: PINK === c ? c : '#FF8DB8', lw: 8, p: clamp(p * 3 - i) }) }) }, '#5A2B8C')
