
import pickle
import re
import pandas as pd

with open("model.pkl", "rb") as f:
    model = pickle.load(f)

with open("tfidf_vectorizer.pkl", "rb") as f:
    tfidf_vectorizer = pickle.load(f)

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text


text="A celebrity claims drinking bleach cures coronavirus."

processed_text  = preprocess_text(text)

vectorized_text  = tfidf_vectorizer.transform([processed_text ])

prediction = model.predict(vectorized_text)[0] 
print("Prediction:", prediction)

probabilities = model.predict_proba(vectorized_text)[0]
print("Probabilities:", probabilities)

prob = max(probabilities)
print("Max Probability:", prob)
