"""Turns pasted text (or text read from a photo) into a rating, reasons and advice for that problem."""
import re
from . import advice as A
from . import ml as ML
from . import safe_browsing as SB
from . import url_rules as R

ML_THRESHOLD = 0.85  # ML only adds to the score when it is very sure; rules stay in charge
MSG_WEIGHTS = {"kw": 15, "otp": 30, "arrest": 40, "apk": 25, "pay": 20}
KW_RE = re.compile(r"\b(kyc|otp|refund|urgent|urgently|lottery|prize|winner|blocked|suspended|expire[sd]?|verify|claim|work from home|part[- ]time job|parcel|customs)\b", re.I)
OTP_RE = re.compile(r"(share|send|give|enter|tell|provide|submit).{0,25}\b(otp|pin|password|cvv)\b|\b(otp|pin|cvv)\b.{0,20}\b(share|send)", re.I)
ARREST_RE = re.compile(r"digital arrest|arrest warrant|under arrest|money laundering|narcotics|illegal items|\bcbi\b", re.I)
APK_RE = re.compile(r"\.apk\b|\bapk\b|install (the |this )?app|download (the |this )?app", re.I)
PAY_RE = re.compile(r"\b(pay|transfer|deposit)\b.{0,30}(₹|rs\.?|rupees|fee|amount|charges)|(registration|processing|customs|redelivery) fee", re.I)
BANK_RE = re.compile(r"\b(kyc|bank|account|upi|debit card|credit card|atm)\b", re.I)
JOB_RE = re.compile(r"\b(job|work from home|part[- ]time|earn \S+ (per|a) day|hiring|task)\b", re.I)
LOTTERY_RE = re.compile(r"\b(lottery|prize|winner|you won|lucky draw|gift|reward)\b", re.I)
PARCEL_RE = re.compile(r"\b(parcel|courier|delivery|customs|fedex|dhl|india post)\b", re.I)


def detect_category(flags, text, has_links):
    """Pick the problem type so the advice fits what the person is facing."""
    if "arrest" in flags:
        return "digital_arrest"
    if "otp" in flags or BANK_RE.search(text):
        return "bank_otp"
    if "apk" in flags:
        return "app"
    if JOB_RE.search(text):
        return "job"
    if LOTTERY_RE.search(text):
        return "lottery"
    if PARCEL_RE.search(text):
        return "parcel"
    return "link"


def analyze(text, lang="en"):
    lang = lang if lang in A.LANGS else "en"
    text = (text or "").strip()[:5000]

    urls = R.find_urls(text)
    per_url = [R.score_url(u) for u in urls]
    listed = SB.listed_urls([p[2] for p in per_url])  # None when API unavailable
    best_score, best_flags = 0, []
    for score, flags, full in per_url:
        flags = list(flags)
        if listed and full in listed:
            score += R.WEIGHTS["safe_browsing"]
            flags.append("safe_browsing")
        if score > best_score:
            best_score, best_flags = score, flags

    flags, score = list(best_flags), best_score
    for key, rx in (("kw", KW_RE), ("otp", OTP_RE), ("arrest", ARREST_RE), ("apk", APK_RE), ("pay", PAY_RE)):
        if rx.search(text):
            flags.append(key)
            score += MSG_WEIGHTS[key]

    ml_flags = []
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

    level = "Harmful" if score >= 60 else "Suspicious" if score >= 30 else "Safe"
    reasons = [A.pick(A.REASONS, f, lang) for f in flags] or [A.pick(A.REASONS, "none", lang)]
    category = detect_category(flags, text, bool(urls))
    tips = [A.SAFE_TIP[lang]] if level == "Safe" else A.ADVICE[category][lang]
    return {
        "level": level, "score": score, "reasons": reasons, "tips": tips,
        "category": category, "links_found": len(urls),
        "checked_with": ("rules+safe_browsing" if listed is not None else "rules") + ("+ml" if ML.AVAILABLE else ""),
        "ml_flags": ml_flags,
    }