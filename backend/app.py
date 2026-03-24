from flask import Flask, request, jsonify
import joblib
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("model.pkl")

# Feature extraction function
def extract_features(url):
    return [
        len(url),
        url.count('.'),
        1 if 'https' in url else 0,
        1 if '@' in url else 0,
        1 if '-' in url else 0
    ]

@app.route('/')
def home():
    return "Phishing Detection API is running!"

@app.route('/predict', methods=['POST'])
def predict():
    url = request.json['url']

    features = [0]*31

    result = model.predict([features])[0]

    return jsonify({
        "url": url,
        "result": int(result)
    })

if __name__ == "__main__":
    import os
app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
    