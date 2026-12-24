"""src/narration.txt -> build/audio.wav + build/timeline.json + sous-titres .srt
Usage : python scripts/voix.py [--duree 900]   (modèle Kokoro : voir scripts/installer_voix.sh)"""
import argparse, hashlib, json, pathlib, re, sys
import numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent
B = R / "build"; (B / "cache").mkdir(parents=True, exist_ok=True)
ap = argparse.ArgumentParser(); ap.add_argument("--duree", type=float, default=900); ap.add_argument("--vitesse", type=float, default=1.0)
ap.add_argument("--modele", default=str(R / "modeles/kokoro-multi-lang-v1_0")); a = ap.parse_args()
SR, CARTE, FIN = 24000, 3.2, 5.0

# Prononciation : ce que la voix doit lire à la place du texte affiché
DIRE = [("TF-IDF", "T F, I D F"), (r"\bTF\b", "T F"), (r"\bIDF\b", "I D F"), ("SGBD", "S G B D"), (r"\bSRI\b", "S R I"),
  ("NLTK", "N L T K"), ("BM25", "B M vingt-cinq"), (r"\bk1\b", "k un"), ("DWM3", "D W M trois"), (r"grand N\b", "grand N"),
  ("PorterStemmer", "Porteur-stémeur"), ("SnowballStemmer", "Snoboll-stémeur"), ("stemmers", "stémeurs"), ("[Ss]temming", "stémingue"),
  ("stopwords", "stoppe-ouordz"), ("posting list", "postingue liste"), ("tokens", "tokènes"), ("Elasticsearch", "Elastique-seurtche"),
  ("Lucene", "Lucène"), ("« pag »", "« pague »"), ("« Pag »", "« Pague »"), ("cosinus", "cossinusse"), ("« consult »", "« consulte »"), ("« french »", "« frènche »"), (r"\bdf\b", "d f"), (r"\btf\b", "t f"),
  (r"un moins w", "un moins double-vé"), (r"noté w", "noté double-vé"), ("web", "ouèbe"), ("[«»]", "")]
# Sous-titres : nombres en chiffres
CHIFFRES = [("zéro virgule cent soixante-trois", "0,163"), ("zéro virgule cent vingt-cinq", "0,125"), ("un virgule trois cent un", "1,301"),
  ("zéro virgule trois cent un", "0,301"), ("zéro virgule cent six", "0,106"), ("zéro virgule quatre cent quarante-quatre", "0,444"),
  ("zéro virgule trois cent vingt-six", "0,326"), ("zéro virgule sept cent trente-cinq", "0,735"), ("zéro virgule trois cent soixante-dix-sept", "0,377"),
  ("zéro virgule soixante-quinze", "0,75"), ("un virgule deux", "1,2"), ("zéro virgule huit", "0,8"), ("zéro virgule trois", "0,3"), ("zéro virgule deux", "0,2")]

_tts = None
def synth(txt):
    global _tts
    for p, r in DIRE: txt = re.sub(p, r, txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    f = B / "cache" / (hashlib.md5(f"{a.vitesse}|{txt}".encode()).hexdigest() + ".wav")
    if not f.exists():
        if _tts is None:
            import sherpa_onnx as so
            d = a.modele + "/"
            _tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=4, kokoro=so.OfflineTtsKokoroModelConfig(
                model=d + "model.onnx", voices=d + "voices.bin", tokens=d + "tokens.txt", data_dir=d + "espeak-ng-data", lang="fr"))))
        g = _tts.generate(txt, sid=30, speed=a.vitesse)  # 30 = ff_siwis
        assert g.sample_rate == SR and len(g.samples), txt
        x = np.array(g.samples, np.float32); on = np.flatnonzero(np.abs(x) > .008)
        x = x[max(0, on[0] - 480):on[-1] + 1200]
        r = np.sqrt(np.mean(x ** 2)); x = np.clip(x * min(.085 / r, .93 / np.abs(x).max()), -1, 1)
        sf.write(f, x, SR)
    return sf.read(f, dtype="float32")[0]

scenes, cur = [], None
for l in (R / "src/narration.txt").read_text().splitlines():
    if l.startswith("## "): i, t = l[3:].split(" | "); cur = dict(id=i, titre=t, par=[]); scenes.append(cur)
    elif l.strip() and not l.startswith("#"): cur["par"].append(l.strip())

# Découpage en phrases ; éléments : (texte avec repères) ou ("pause", s, nom)
def phrases(p):
    for bit in re.split(r"(\[pause [^\]]+\])", p):
        m = re.match(r"\[pause (\S+) (\w+)\]", bit)
        if m: yield ("pause", float(m[1]), m[2]); continue
        buf = ""
        for s in re.split(r"(?<=[.?!])\s+(?=[^»])", bit.strip()):
            buf = (buf + " " + s).strip()
            if len(re.sub(r"\{\w+\}", "", buf)) >= 24: yield buf; buf = ""
        if buf: yield buf
net = lambda s: re.sub(r"\{\w+\}", "", s)
items = [[list(phrases(p)) for p in s["par"]] for s in scenes]
parole = pause = 0; nph = npar = 0
for s in items:
    for p in s:
        npar += 1
        for x in p:
            if x[0] == "pause": pause += x[1]
            else: parole += len(synth(net(x))) / SR; nph += 1
fixe = CARTE * (len(scenes) - 1) + 1.0 + pause + FIN
g = (a.duree - fixe - parole) / (nph + 2.2 * npar)
print(f"parole {parole:.1f}s, {nph} phrases, {npar} paragraphes -> silence entre phrases {g:.2f}s")
if not .2 < g < .75: sys.exit("Durée incompatible : ajuster --vitesse ou le texte")

t, out, subs = 1.0, np.zeros(int(a.duree * SR), np.float32), []
tl = dict(duree=a.duree, scenes=[]); ev = []
for k, (s, ps) in enumerate(zip(scenes, items)):
    S = dict(id=s["id"], titre=s["titre"], debut=t if k else 0.0, cues={}); tl["scenes"].append(S)
    if k: ev.append(("chap", t)); t += CARTE
    S["contenu"] = t if k else 0.0
    for p in ps:
        for x in p:
            if x[0] == "pause":
                S["cues"][x[2]] = t; ev.append(("quiz", t, x[1])); t += x[1]; continue
            w = synth(net(x)); d = len(w) / SR; n = int(t * SR); out[n:n + len(w)] += w
            clean, L = "", max(1, len(net(x)))
            for q in re.split(r"(\{\w+\})", x):
                m = re.match(r"\{(\w+)\}", q)
                if m:
                    assert m[1] not in S["cues"], (s["id"], m[1]); S["cues"][m[1]] = round(t + d * len(clean) / L, 3)
                else: clean += q
            subs.append((t, t + d, clean.strip())); t += d + g
        t += 2.2 * g
    S["fin"] = t
tl["scenes"][-1]["fin"] = a.duree
(B / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1))

# Sous-titres : 2 lignes de 44 caractères au plus, durée au prorata
def ts(x): m = int(round(x * 1000)); return f"{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}"
srt, n = [], 0
for t0, t1, s in subs:
    for u, v in CHIFFRES: s = re.sub(u, v, s, flags=re.I)
    lig, cl = [], ""
    for w in re.sub(r" ([:;?!»])", "\u00a0\\1", s.replace("« ", "«\u00a0")).split(" "):
        if len(cl) + len(w) + 1 > 44 and cl: lig.append(cl); cl = w
        else: cl = (cl + " " + w).strip()
    lig.append(cl); tot = sum(map(len, lig)); c = t0
    for i in range(0, len(lig), 2):
        b = lig[i:i + 2]; d = (t1 - t0) * sum(map(len, b)) / tot; n += 1
        srt.append(f"{n}\n{ts(c)} --> {ts(c + d)}\n" + "\n".join(b) + "\n"); c += d
(B / "sous-titres.srt").write_text("\n".join(srt))

# Fond sonore synthétisé (aucun fichier externe) : nappe discrète, accord aux chapitres, tic des quiz
N = len(out); T = np.arange(N) / SR; mus = np.zeros(N, np.float32)
ACC = [(146.83, 220, 293.66, 369.99), (123.47, 185, 246.94, 293.66), (98, 146.83, 246.94, 293.66), (110, 164.81, 220, 277.18)]
D = 12.0
for i in range(int(a.duree / D) + 1):
    n0 = int(max(0, i * D - 2) * SR); n1 = min(N, int(((i + 1) * D + 2) * SR)); x = T[n0:n1]
    if len(x) < 10: continue
    e = np.clip((x - x[0]) / 4, 0, 1) * np.clip((x[-1] - x) / 4, 0, 1); e = e * e * (3 - 2 * e)
    for j, f in enumerate(ACC[i % 4]):
        mus[n0:n1] += (e * (np.sin(2 * np.pi * f * x + .6 * np.sin(2 * np.pi * .11 * x + j)) + .25 * np.sin(4 * np.pi * f * x)) * .0042).astype(np.float32)
def note(t0, f, d, v):
    n0 = int(t0 * SR); x = np.arange(min(int(d * SR), N - n0)) / SR
    mus[n0:n0 + len(x)] += (v * np.exp(-x * 5 / d) * np.clip(x / .008, 0, 1) * (np.sin(2 * np.pi * f * x) + .3 * np.sin(4 * np.pi * f * x))).astype(np.float32)
for e in ev:
    if e[0] == "chap":
        for i, f in enumerate((293.66, 440, 587.33, 739.99)): note(e[1] + .25 + i * .11, f, 2.2, .045)
    else:
        for i in range(int(e[2])): note(e[1] + i, 880, .25, .05)
        note(e[1] + e[2] - .15, 1174.7, .9, .05)
mix = out + mus; mix[-int(2.5 * SR):] *= np.linspace(1, 0, int(2.5 * SR))
sf.write(B / "audio.wav", np.clip(mix, -1, 1), SR)
for s in tl["scenes"]: print(f"{s['debut']:7.1f} {s['fin']:7.1f}  {s['titre']}")
