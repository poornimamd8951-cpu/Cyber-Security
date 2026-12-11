"""Bridge to the trained models in /ML. If they cannot load, the checker keeps working on rules only."""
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
