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

### 📁 Project Structure
```bash
fake-news-detection/
│
├── app.py                     # Flask main app file
├── model.pkl                  # Trained ML model (Naive Bayes)
├── tfidf_vectorizer.pkl       # Pickled TF-IDF vectorizer
├── dataPreProcessing.py       # Script for cleaning and preprocessing dataset
├── test.py                    # Test file to check predictions
├── static/                    # CSS / JS files
├── templates/                 # HTML frontend (index.html, results.html)
├── screenshots/               # (Optional) App screenshots
├── requirements.txt           # Python dependencies
└── README.md                  # This file
```

### 🧠 How It Works

1.Data Preprocessing – News text is cleaned (lowercasing, removing special characters).

2.Vectorization – Text is converted into numerical features using TF-IDF.

3.Model Training – A Multinomial Naive Bayes classifier is trained on Fake vs Real news dataset.

4.Prediction – User inputs text, the model predicts whether it’s FAKE or REAL, along with probability.

5.Flask Frontend – A simple UI built with HTML, CSS, JS sends text to Flask API (/predict) and displays results.

### 📜 License

This project is licensed under the MIT License.
Feel free to use, modify, and distribute it.

### 🙋‍♂️ Author

Made with 💙 by Divyanshu Giri
