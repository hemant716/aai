from flask import Flask,render_template,request, jsonify
import pickle
import re


with open("model.pkl", "rb") as f:
    model = pickle.load(f)

with open("tfidf_vectorizer.pkl", "rb") as f:
    tfidf_vectorizer = pickle.load(f)

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text

app=Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict',methods=['POST'])
def predict():
    try:
        data = request.get_json()   # Expecting JSON from frontend
        text = data.get("text", "")

        if not text:
            return jsonify({"error": "No text provided"}), 400

        # Run your ML model prediction
        processed_text  = preprocess_text(text)
        vectorized_text  = tfidf_vectorizer.transform([processed_text ])
        prediction = model.predict(vectorized_text )[0]
        
        if prediction == 1:
            label = "FAKE"
        else:
            label = "REAL"


        probabilities = model.predict_proba(vectorized_text)[0]
        probability = float(max(probabilities))

        return jsonify({
            "label": label,
            "probability": round(probability, 2)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__=="__main__":
    app.run(debug=True)