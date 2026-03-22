from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
import os

app = Flask(__name__)
CORS(app)   # ✅ enable CORS

# load model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "ecg_classifier.keras")
model = tf.keras.models.load_model(MODEL_PATH, compile=False)

CLASS_NAMES = [
    "Myocardial Infarction",
    "History of MI",
    "Abnormal Heartbeat",
    "Normal"
]

@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    img_path = "temp.png"
    file.save(img_path)

    try:
        img = tf.keras.preprocessing.image.load_img(
            img_path, target_size=(128,128)
        )
        img = tf.keras.preprocessing.image.img_to_array(img) / 255.0
        img = np.expand_dims(img, axis=0)

        preds = model.predict(img)
        idx = int(np.argmax(preds))
        

        return jsonify({
            "prediction": CLASS_NAMES[idx],
            "confidence": float(np.max(preds))
        })

    finally:
        if os.path.exists(img_path):
            os.remove(img_path)

if __name__ == "__main__":
    app.run(debug=True)
