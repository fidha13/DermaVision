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
    return {
        "message": "DermaVision Backend Running",
        "model": "Loaded Successfully"
    }

@app.route("/predict", methods=["POST"])
def predict():

    file = request.files["image"]

    img = Image.open(file)
    img = img.convert("RGB")
    img = img.resize((224, 224))

    img_array = np.array(img)
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)

    print("\n===== RAW PREDICTION =====")
    print(prediction)

    for i, cls in enumerate(class_names):
        print(f"{cls}: {prediction[0][i]:.6f}")

    predicted_class = class_names[np.argmax(prediction)]
    confidence = float(np.max(prediction) * 100)

    return jsonify({
        "disease": predicted_class,
        "confidence": round(confidence, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)