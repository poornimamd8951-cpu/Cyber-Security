import joblib

model = joblib.load("ML/models/message_model.pkl")


def ml_score(text):
    """Returns scam probability from 0 to 1."""
    return float(model.predict_proba([text])[0][1])


if __name__ == "__main__":
    tests = [
        "URGENT! Your KYC is expired. Click http://bit.ly/kyc to avoid account block",
        "Congratulations! You won a free prize, claim now",
        "Hi, are we meeting at 5 pm for the project work?",
    ]
    for t in tests:
        print(round(ml_score(t) * 100, 1), "% scam ->", t)