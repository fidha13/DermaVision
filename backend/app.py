from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np

from symptom_matcher import predict_from_symptoms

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

    symptoms = request.form.get("symptoms", "").strip()

    image_prediction = None
    top_predictions = []

    # -------------------------
    # IMAGE PREDICTION
    # -------------------------
    if "image" in request.files:

        file = request.files["image"]

        if file.filename != "":

            img = Image.open(file)
            img = img.convert("RGB")
            img = img.resize((224, 224))

            img_array = np.array(img)
            img_array = np.expand_dims(img_array, axis=0)

            prediction = model.predict(img_array)

            scores = prediction[0] * 100

            top3_idx = np.argsort(scores)[::-1][:3]

            for idx in top3_idx:
                top_predictions.append({
                    "disease": class_names[idx],
                    "confidence": round(float(scores[idx]), 2)
                })

            image_prediction = top_predictions[0]

    # -------------------------
    # SYMPTOM PREDICTION
    # -------------------------
    symptom_prediction = None

    if symptoms:
        symptom_prediction = predict_from_symptoms(symptoms)

    # -------------------------
    # VALIDATION
    # -------------------------
    if image_prediction is None and symptom_prediction is None:
        return jsonify({
            "error": "Please upload an image or enter symptoms."
        }), 400

    # -------------------------
    # RESPONSE
    # -------------------------
    return jsonify({
        "prediction": image_prediction,
        "top_predictions": top_predictions,
        "symptom_prediction": symptom_prediction
    })


if __name__ == "__main__":
    app.run(debug=True)