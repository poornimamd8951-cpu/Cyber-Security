import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline


# File has no header: label <TAB> message.
df = pd.read_csv(
	"ML/data/messages.tsv",
	sep="\t",
	names=["label", "text"],
	encoding="latin-1",
)
df = df.dropna().drop_duplicates()
df["label"] = df["label"].map({"ham": 0, "spam": 1})
df = df.dropna(subset=["label"])

print("Rows:", len(df))
print(df["label"].value_counts())

X_train, X_test, y_train, y_test = train_test_split(
	df["text"],
	df["label"],
	test_size=0.2,
	stratify=df["label"],
	random_state=42,
)

model = Pipeline(
	[
		(
			"tfidf",
			TfidfVectorizer(
				ngram_range=(1, 2), stop_words="english", lowercase=True
			),
		),
		("clf", LogisticRegression(max_iter=1000, class_weight="balanced")),
	]
)

model.fit(X_train, y_train)

pred = model.predict(X_test)
print(classification_report(y_test, pred, target_names=["safe", "scam"]))
print("Confusion matrix:")
print(confusion_matrix(y_test, pred))

joblib.dump(model, "ML/models/message_model.pkl")
print("Model saved to ML/models/message_model.pkl")
