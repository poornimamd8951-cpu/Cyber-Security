import re
import pandas as pd
import joblib
from urllib.parse import urlparse
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

KEYWORDS = ["kyc", "otp", "refund", "login", "verify", "update",
            "secure", "account", "bank", "free", "lucky", "bonus"]
SHORTENERS = ["bit.ly", "tinyurl", "t.co", "goo.gl", "is.gd", "cutt.ly"]


def extract_features(url):
    url = str(url).lower()
    full = url if url.startswith(("http://", "https://")) else "http://" + url
    parsed = urlparse(full)
    host = parsed.hostname or ""
    return [
        len(url),
        url.count("."),
        url.count("-"),
        sum(c.isdigit() for c in url),
        url.count("/"),
        url.count("?"),
        url.count("="),
        1 if "@" in url else 0,
        1 if url.startswith("https") else 0,
        1 if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host) else 0,
        1 if any(s in host for s in SHORTENERS) else 0,
        host.count("."),
        sum(k in url for k in KEYWORDS),
    ]


def extract_features(url):
    url = str(url).lower()
    full = url if url.startswith(("http://", "https://")) else "http://" + url
    try:
        host = urlparse(full).hostname or ""
    except ValueError:
        host = ""
    return [
        len(url),
        url.count("."),
        url.count("-"),
        sum(c.isdigit() for c in url),
        url.count("/"),
        url.count("?"),
        url.count("="),
        1 if "@" in url else 0,
        1 if url.startswith("https") else 0,
        1 if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host) else 0,
        1 if any(s in host for s in SHORTENERS) else 0,
        host.count("."),
        sum(k in url for k in KEYWORDS),
    ]

df = pd.read_csv("ML/data/urls.csv")	
df.columns = ["URL", "Label"]
df = df.dropna().drop_duplicates()

# Use a 100,000 sample so training is fast on a laptop
df = df.sample(n=min(100000, len(df)), random_state=42)
df["y"] = df["Label"].map({"good": 0, "bad": 1})
print("Rows:", len(df))
print(df["y"].value_counts())

X = [extract_features(u) for u in df["URL"]]
y = df["y"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

model = RandomForestClassifier(n_estimators=50, max_depth=20, min_samples_leaf=5,
                               n_jobs=-1, class_weight="balanced", random_state=42)
model.fit(X_train, y_train)

pred = model.predict(X_test)
print(classification_report(y_test, pred, target_names=["safe", "phishing"]))
print("Confusion matrix:")
print(confusion_matrix(y_test, pred))

joblib.dump(model, "ML/models/url_model.pkl", compress=3)
print("Model saved to ML/models/url_model.pkl")
