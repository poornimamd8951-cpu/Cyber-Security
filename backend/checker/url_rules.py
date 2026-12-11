"""Rule-based link checks. Weights follow the project report (section 7.1)."""
import re
from urllib.parse import urlparse

URL_RE = re.compile(
    r'(?:https?://|www\.)[^\s<>"\')]+'
    r'|\b(?:\d{1,3}\.){3}\d{1,3}(?:[:/][^\s]*)?'
    r'|\b(?:[a-z0-9-]+\.)+(?:com|in|net|org|info|xyz|top|co|me|ly|app|link|site|online|click|live)\b(?:/[^\s]*)?',
    re.I,
)
SHORT = {"bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "cutt.ly", "rb.gy", "shorturl.at", "ow.ly", "tiny.cc"}
BRANDS = {
    "sbi": ["sbi.co.in", "onlinesbi.sbi"], "hdfc": ["hdfcbank.com"], "icici": ["icicibank.com"],
    "axis": ["axisbank.com"], "paytm": ["paytm.com"], "phonepe": ["phonepe.com"],
    "amazon": ["amazon.in", "amazon.com"], "flipkart": ["flipkart.com"], "irctc": ["irctc.co.in"],
    "uidai": ["uidai.gov.in"], "aadhaar": ["uidai.gov.in"], "incometax": ["incometax.gov.in"],
    "indiapost": ["indiapost.gov.in"], "whatsapp": ["whatsapp.com"], "google": ["google.com"],
}
LOOK_WORDS = ("bank", "login", "secure", "verify", "kyc", "update", "account")
WEIGHTS = {"ip": 25, "lookalike": 25, "http": 15, "short": 15, "safe_browsing": 50}


def find_urls(text):
    found = [u.rstrip(".,;:!?)") for u in URL_RE.findall(text)]
    return list(dict.fromkeys(found))[:20]


def has_scheme(raw):
    return bool(re.match(r"^[a-z]+://", raw, re.I))


def full_url(raw):
    return raw if has_scheme(raw) else "http://" + raw


def score_url(raw):
    """Return (score, flags, full_url) for one link."""
    try:
        host = (urlparse(full_url(raw)).hostname or "").lower()
    except ValueError:
        return 0, [], full_url(raw)
    host = host.removeprefix("www.")
    flags = []
    if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host):
        flags.append("ip")
    for brand, official in BRANDS.items():
        if brand in host and not any(host == o or host.endswith("." + o) for o in official):
            flags.append("lookalike")
            break
    else:
        if "-" in host and any(w in host for w in LOOK_WORDS):
            flags.append("lookalike")
    if raw.lower().startswith("http://"):
        flags.append("http")
    if host in SHORT:
        flags.append("short")
    return sum(WEIGHTS[f] for f in flags), flags, full_url(raw)