"""Tous les nombres affichés dans la vidéo viennent d'ici (NLTK + formules du cours, log base 10)."""
import json, math, pathlib
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import RegexpTokenizer
from nltk.stem import SnowballStemmer, PorterStemmer
R = pathlib.Path(__file__).resolve().parent.parent
try: stopwords.words("french")
except LookupError: nltk.download("stopwords")
SW, ST = set(stopwords.words("french")), SnowballStemmer("french")
DOCS = ["Le moteur consulte un index du web.", "Le robot visite le web, page par page.",
        "Un robot indexe les pages du web.", "Le moteur classe les pages du web."]
REQ = "indexation des pages"
tok = lambda s: RegexpTokenizer(r"\w+").tokenize(s.lower())  # exactement le code montré à l'écran
prep = lambda s: [ST.stem(w) for w in tok(s) if w not in SW]
D, Q = [prep(d) for d in DOCS], prep(REQ)
V, N = sorted({t for d in D for t in d}), len(D)
df = {t: sum(t in d for d in D) for t in V}
idf = {t: math.log10(N / df[t]) for t in V}
tf = lambda n: 1 + math.log10(n) if n else 0.0
vec = lambda d: [tf(d.count(t)) * idf[t] for t in V]
dot = lambda a, b: sum(x * y for x, y in zip(a, b))
norm = lambda a: math.sqrt(dot(a, a))
W, q = [vec(d) for d in D], vec(Q)
cos = [dot(w, q) / norm(w) / norm(q) for w in W]
AND = lambda a, b, p: 1 - (((1 - a) ** p + (1 - b) ** p) / 2) ** (1 / p)
OR = lambda a, b, p: ((a ** p + b ** p) / 2) ** (1 / p)
out = dict(docs=DOCS, req=REQ, prep=D, qprep=Q, vocab=V, df=df, idf=idf, W=W, q=q,
  norms=[norm(w) for w in W], nq=norm(q), dots=[dot(w, q) for w in W], cos=cos,
  postings={t: [i + 1 for i, d in enumerate(D) if t in d] for t in V},
  etendu={k: dict(ET=AND(*v, 2), OU=OR(*v, 2)) for k, v in dict(X=(.4, .4), Y=(.9, .39)).items()},
  stems={w: ST.stem(w) for w in "indexe indexer indexation pages page moteur consulte recherche rechercher".split()},
  porter={w: PorterStemmer().stem(w) for w in "indexation pages indexe recherche".split()},
  sf=[ST.stem(w) for w in ("indexaient","recherchées")], pf=[PorterStemmer().stem(w) for w in ("indexaient","recherchées")],
  stop={w: w in SW for w in "un les du des le par être ou ne pas".split()})
(R / "data").mkdir(exist_ok=True)
(R / "data/calculs.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print(json.dumps(out, ensure_ascii=False))
