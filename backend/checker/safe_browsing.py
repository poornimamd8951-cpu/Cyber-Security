"""Google Safe Browsing lookup. Returns None when the API is unavailable, so rules still work."""
import os
import requests

API = "https://safebrowsing.googleapis.com/v4/threatMatches:find"


def listed_urls(urls):
    key = os.getenv("SAFE_BROWSING_API_KEY")
    if not key or not urls:
        return None
    body = {
        "client": {"clientId": "cyber-safe-student-project", "clientVersion": "1.0"},
        "threatInfo": {
            "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
            "platformTypes": ["ANY_PLATFORM"],
            "threatEntryTypes": ["URL"],
            "threatEntries": [{"url": u} for u in urls],
        },
    }
    try:
        r = requests.post(API, params={"key": key}, json=body, timeout=5)
        if r.status_code != 200:
            return None
        return {m["threat"]["url"] for m in r.json().get("matches", [])}
    except (requests.RequestException, ValueError):
        return None