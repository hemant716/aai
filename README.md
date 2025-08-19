# 📰 Fake News Detection Web App

A simple **Fake News Detection system** built with **Flask (backend, ML model)** and **HTML/CSS/JavaScript (frontend)**.  
This project allows users to paste a news article or statement and instantly check whether it is **REAL** or **FAKE**, along with a probability score.

---

## ✨ Features
- 🔍 Detects whether news text is **FAKE** or **REAL** using a **Machine Learning model (Multinomial Naive Bayes)**.
- 📊 Shows probability/confidence score of prediction.
- ⚡ Real-time response via REST API (`/predict`).
- 🎨 Simple web interface with text input and **Analyze** button.
- 🔗 Frontend communicates with Flask backend using **fetch API**.

---

## 🛠 Tech Stack
- **Backend**: Flask (Python), scikit-learn, pandas, pickle  
- **Model**: TF-IDF Vectorizer + MultinomialNB  
- **Frontend**: HTML, CSS, JavaScript  
- **Other**: JSON API communication  

---

## 🚀 Getting Started

### 1️⃣ Clone this repository
```bash
git clone https://github.com/your-username/fake-news-detection.git
cd fake-news-detection
```

### 2️⃣ Create and activate a virtual environment
```bash
python -m venv myenv
source myenv/bin/activate   # Linux / Mac
myenv\Scripts\activate      # Windows
```

### 3️⃣ Install dependencies
```bash
pip install -r requirements.txt
```

### 4️⃣ Run the Flask backend
```bash
python app.py
```

The backend will run at http://127.0.0.1:5000/

### 5️⃣ Open the frontend

1.Open index.html in your browser.
2.Type/paste news text and click Analyze.
3.The frontend will call the /predict API and display results.

### 📡 API Endpoint

/predict (POST)
Request body (JSON):
```bash
{
  "text": "Breaking: Aliens have landed in New York..."
}
```

Response (JSON):
```bash
{
  "label": "FAKE",
  "probability": 0.92
}
```
### 📷 Screenshots

![Home Page](screenshots/home.png)

