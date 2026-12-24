// node rendu.mjs                     -> dist/indexation-referencement-1080p.mp4
// node rendu.mjs --image 125.5 ...   -> build/images/t125.5.png (contrôle d'images fixes)
import { fork, spawn, spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { cpus } from 'node:os'
import { fileURLToPath } from 'node:url'
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
GlobalFonts.loadFontsFromDir('assets/fonts')
if (process.argv.includes('--ar')) process.env.LANGUE = 'ar' // hérité par les processus de rendu
const AR = process.env.LANGUE === 'ar', SUF = AR ? '.ar' : '', FPS = 30, arg = process.argv.slice(2).filter(x => x !== '--ar')
const OUT = `dist/indexation-referencement-1080p${AR ? '-arabe-egyptien' : ''}.mp4`, SEG = `build/parts${SUF}`
await import('./src/scenes1.mjs'); await import('./src/scenes2.mjs'); await import('./src/scenes3.mjs')
const { image, TL } = await import('./src/moteur.mjs')
const cv = createCanvas(1920, 1080), ctx = cv.getContext('2d')
const run = (a) => { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: 'inherit' }); if (r.status) process.exit(1) }

if (arg[0] === '--image') {
  mkdirSync('build/images', { recursive: true })
  for (const t of arg.slice(1)) { image(ctx, +t); writeFileSync(`build/images/t${t}.png`, cv.toBuffer('image/png')) }
} else if (arg[0] === '--part') {
  const [, k, a, b] = arg.map(Number)
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1920x1080', '-r', FPS, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-threads', '2', '-g', '60', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', `${SEG}/${k}.mp4`].map(String), { stdio: ['pipe', 'inherit', 'inherit'] })
  const fini = new Promise(r => ff.on('close', r))
  for (let i = a; i < b; i++) { image(ctx, i / FPS); if (!ff.stdin.write(Buffer.from(cv.data()))) await new Promise(r => ff.stdin.once('drain', r)); if ((i - a) % 300 === 299) process.send?.(300) }
  ff.stdin.end(); process.exit(await fini)
} else {
  mkdirSync(SEG, { recursive: true }); mkdirSync('dist', { recursive: true })
  if (!existsSync(`build/audio${SUF}.wav`)) throw Error("Pas d'audio : lancer d'abord scripts/voix.py")
  const N = Math.round(TL.duree * FPS), n = Math.max(1, cpus().length), t0 = Date.now(); let fait = 0
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((ok, ko) => { const p = fork('rendu.mjs', ['--part', k, Math.floor(N * k / n), Math.floor(N * (k + 1) / n)].map(String)); p.on('message', m => { fait += m; if (fait % 1500 === 0) console.log(`${fait}/${N} images, ${((Date.now() - t0) / 1000).toFixed(0)} s`) }); p.on('close', c => c ? ko(Error('segment ' + k)) : ok()) })))
  writeFileSync(`${SEG}/liste.txt`, Array.from({ length: n }, (_, k) => `file '${k}.mp4'`).join('\n'))
  writeFileSync(`build/chapitres${SUF}.txt`, ';FFMETADATA1\ntitle=Techniques d\'indexation et de référencement web\n' + TL.scenes.map(s => `[CHAPTER]\nTIMEBASE=1/1000\nSTART=${Math.round(s.debut * 1000)}\nEND=${Math.round(s.fin * 1000)}\ntitle=${s.titre}\n`).join(''))
  run(['-f', 'concat', '-safe', '0', '-i', `${SEG}/liste.txt`, '-i', `build/audio${SUF}.wav`, '-i', `build/sous-titres${SUF}.srt`, '-i', `build/chapitres${SUF}.txt`, '-map', '0:v', '-map', '1:a', '-map', '2:s', '-map_metadata', '3', '-map_chapters', '3', '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-c:s', 'mov_text', '-metadata:s:s:0', `language=${AR ? 'arz' : 'fra'}`, '-metadata:s:a:0', `language=${AR ? 'arz' : 'fra'}`, '-t', String(TL.duree), '-movflags', '+faststart', OUT])
  run(['-i', `build/sous-titres${SUF}.srt`, OUT.replace('.mp4', '.srt')]); console.log(`${OUT} terminé en ${((Date.now() - t0) / 1000).toFixed(0)} s`)
}
