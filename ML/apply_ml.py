from pathlib import Path

def edit(path, old, new):
    s = Path(path).read_text(encoding="utf-8")
    if old not in s:
        print("NOT FOUND in", path, "->", old[:50].strip())
        return
    Path(path).write_text(s.replace(old, new, 1), encoding="utf-8")
    print("updated", path)

# Step 2: new file backend/checker/ml.py
Path("backend/checker/ml.py").write_text('''"""Bridge to the trained models in /ML. If they cannot load, the checker keeps working on rules only."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

try:
    from ML.predict import ml_score, url_ml_score
    AVAILABLE = True
except Exception:  # missing scikit-learn, model files, etc.
    AVAILABLE = False


def message_score(text):
    """0-1 scam probability, or None if ML is unavailable."""
    if not AVAILABLE:
        return None
    try:
        return ml_score(text)
    except Exception:
        return None


def link_score(url):
    """0-1 phishing probability, or None if ML is unavailable."""
    if not AVAILABLE:
        return None
    try:
        return url_ml_score(url)
    except Exception:
        return None
''', encoding="utf-8")
print("created backend/checker/ml.py")

# Step 3: ML/predict.py
edit("ML/predict.py", "import re\nimport joblib\n", "import re\nfrom pathlib import Path\nimport joblib\n")
edit("ML/predict.py",
     'msg_model = joblib.load("ML/models/message_model.pkl")\nurl_model = joblib.load("ML/models/url_model.pkl")',
     'BASE = Path(__file__).resolve().parent\nmsg_model = joblib.load(BASE / "models" / "message_model.pkl")\nurl_model = joblib.load(BASE / "models" / "url_model.pkl")')

# Step 4: backend/checker/analyzer.py
A = "backend/checker/analyzer.py"
edit(A, "from . import advice as A\n", "from . import advice as A\nfrom . import ml as ML\n")
edit(A, "MSG_WEIGHTS =", "ML_THRESHOLD = 0.85  # ML only adds to the score when it is very sure; rules stay in charge\nMSG_WEIGHTS =")
edit(A, '    level = "Harmful"', '''    ml_flags = []
    prose = R.URL_RE.sub(" ", text)  # judge the wording, not the bare link
    msg_p = ML.message_score(text) if len(prose.split()) >= 4 else None
    if msg_p is not None and msg_p >= ML_THRESHOLD:
        score += int(msg_p * 30)
        ml_flags.append("ml_message")
    for _, _, full in per_url:
        url_p = ML.link_score(full)
        if url_p is not None and url_p >= ML_THRESHOLD:
            score += int(url_p * 30)
            ml_flags.append("ml_url")
            break

    level = "Harmful"''')
edit(A, '"checked_with": "rules+safe_browsing" if listed is not None else "rules",',
     '"checked_with": ("rules+safe_browsing" if listed is not None else "rules") + ("+ml" if ML.AVAILABLE else ""),\n        "ml_flags": ml_flags,')

# Step 5: requirements.txt
r = Path("backend/requirements.txt")
txt = r.read_text(encoding="utf-8").rstrip("\n")
if "scikit-learn" not in txt:
    r.write_text(txt + "\nscikit-learn>=1.3\njoblib>=1.3\npandas>=2.0\n", encoding="utf-8")
    print("updated backend/requirements.txt")

# Step 6: tests (keep ML out of the fixed rule-score tests)
T = "backend/tests/test_rules.py"
edit(T, "from checker import analyzer, safe_browsing", "from checker import analyzer, safe_browsing\nfrom checker import ml as ml_bridge")
edit(T, '    monkeypatch.setattr(safe_browsing, "listed_urls", lambda urls: None)\n',
     '    monkeypatch.setattr(safe_browsing, "listed_urls", lambda urls: None)\n    monkeypatch.setattr(ml_bridge, "message_score", lambda t: None)\n    monkeypatch.setattr(ml_bridge, "link_score", lambda u: None)\n')

# fix .gitignore (it was saved in the wrong encoding)
Path(".gitignore").write_text("__pycache__/\n*.pyc\nvenv/\n.venv/\n.env\n", encoding="utf-8")
print("fixed .gitignore")