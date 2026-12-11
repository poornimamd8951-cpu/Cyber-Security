import re
from pathlib import Path
import joblib
from urllib.parse import urlparse

BASE = Path(__file__).resolve().parent
msg_model = joblib.load(BASE / "models" / "message_model.pkl")
url_model = joblib.load(BASE / "models" / "url_model.pkl")

KEYWORDS = ["kyc", "otp", "refund", "login", "verify", "update",
            "secure", "account", "bank", "free", "lucky", "bonus"]
SHORTENERS = ["bit.ly", "tinyurl", "t.co", "goo.gl", "is.gd", "cutt.ly"]


def url_features(url):
    url = str(url).lower()
    full = url if url.startswith(("http://", "https://")) else "http://" + url
    try:
        host = urlparse(full).hostname or ""
    except ValueError:
        host = ""
    return [
        len(url), url.count("."), url.count("-"),
        sum(c.isdigit() for c in url), url.count("/"),
        url.count("?"), url.count("="),
        1 if "@" in url else 0,
        1 if url.startswith("https") else 0,
        1 if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host) else 0,
        1 if any(s in host for s in SHORTENERS) else 0,
        host.count("."),
        sum(k in url for k in KEYWORDS),
    ]


def ml_score(text):
    """Scam probability (0 to 1) for a message."""
    return float(msg_model.predict_proba([text])[0][1])


def url_ml_score(url):
    """Phishing probability (0 to 1) for a link."""
    return float(url_model.predict_proba([url_features(url)])[0][1])


if __name__ == "__main__":
    print("Message:", round(ml_score("URGENT! Your KYC is expired. Click now") * 100, 1), "%")
    for u in ["https://www.google.com", "http://192.168.1.10/kyc-update-login"]:
        print("URL:", round(url_ml_score(u) * 100, 1), "%", u)