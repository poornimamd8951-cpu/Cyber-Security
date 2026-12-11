import pytest
from checker import analyzer, safe_browsing
from checker import ml as ml_bridge


@pytest.fixture(autouse=True)
def no_api(monkeypatch):
    monkeypatch.setattr(safe_browsing, "listed_urls", lambda urls: None)
    monkeypatch.setattr(ml_bridge, "message_score", lambda t: None)
    monkeypatch.setattr(ml_bridge, "link_score", lambda u: None)


# test cases from the project report (section 7.2)
def test_google_is_safe():
    r = analyzer.analyze("https://www.google.com")
    assert (r["level"], r["score"]) == ("Safe", 0)


def test_ip_kyc_is_suspicious():
    r = analyzer.analyze("http://192.168.1.10/kyc-update")
    assert (r["level"], r["score"]) == ("Suspicious", 55)


def test_short_link_is_suspicious():
    r = analyzer.analyze("http://bit.ly/refund-otp")
    assert (r["level"], r["score"]) == ("Suspicious", 45)


def test_safe_browsing_match_is_harmful(monkeypatch):
    monkeypatch.setattr(safe_browsing, "listed_urls", lambda urls: set(urls))
    r = analyzer.analyze("http://secure-bank-login.example/kyc")
    assert (r["level"], r["score"]) == ("Harmful", 105)


# advice follows the user's problem
def test_digital_arrest_advice():
    r = analyzer.analyze("This is CBI. You are under digital arrest. Stay on video call and pay Rs 50000", "en")
    assert r["category"] == "digital_arrest" and r["level"] == "Harmful"
    assert "Hang up" in r["tips"][0]


def test_bank_otp_in_hindi():
    r = analyzer.analyze("Your SBI KYC is pending. Share OTP urgently at http://sbi-kyc.xyz", "hi")
    assert r["category"] == "bank_otp" and r["level"] == "Harmful"
    assert "ओटीपी" in r["tips"][0]


def test_job_scam_category():
    r = analyzer.analyze("Part time job, earn 5000 per day. Pay registration fee Rs 500 to start", "kn")
    assert r["category"] == "job" and r["level"] != "Safe"


def test_unknown_language_falls_back_to_english():
    assert analyzer.analyze("hello", "xx")["tips"][0].startswith("Still")


def test_api_empty_and_ok():
    from app import app
    c = app.test_client()
    assert c.post("/api/check", json={"input": ""}).status_code == 400
    r = c.post("/api/check", json={"input": "http://bit.ly/refund-otp", "lang": "en"})
    assert r.status_code == 200 and r.get_json()["level"] == "Suspicious"