from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np

app = Flask(__name__)
CORS(app)

# Load trained model
model = load_model("../models/skin_disease_model.keras")

# Disease classes
class_names = [
    'Actinic keratosis',
    'Atopic Dermatitis',
    'Benign keratosis',
    'Dermatofibroma',
    'Melanocytic nevus',
    'Melanoma',
    'Squamous cell carcinoma',
    'Tinea Ringworm Candidiasis',
    'Vascular lesion'
]

@app.route("/")
def home():
    return jsonify({
        "message": "DermaVision Backend Running",
        "model": "Loaded Successfully"
    })

@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        }), 400

    file = request.files["image"]

    # Process image
    img = Image.open(file)
    img = img.convert("RGB")
    img = img.resize((224, 224))

    img_array = np.array(img)
    img_array = np.expand_dims(img_array, axis=0)

    # Predict
    prediction = model.predict(img_array)

    print("\n===== RAW PREDICTION =====")

    for i, cls in enumerate(class_names):
        print(f"{cls}: {prediction[0][i]:.6f}")

    scores = prediction[0] * 100

    # Top 3 predictions
    top3_idx = np.argsort(scores)[::-1][:3]

    top_predictions = []

    for idx in top3_idx:
        top_predictions.append({
            "disease": class_names[idx],
            "confidence": round(float(scores[idx]), 2)
        })

    return jsonify({
        "prediction": top_predictions[0],
        "top_predictions": top_predictions
    })

if __name__ == "__main__":
    app.run(debug=True)