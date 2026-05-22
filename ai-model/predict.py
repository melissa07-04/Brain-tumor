import os
import cv2
import numpy as np
from tensorflow.keras.models import load_model

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'brain_tumor_model.h5')
IMG_SIZE = 224

model = None

def load_ai_model():
    global model
    if os.path.exists(MODEL_PATH):
        try:
            model = load_model(MODEL_PATH)
            print("Model loaded successfully.")
        except Exception as e:
            print(f"Error loading model: {e}")
    else:
        print("Model file not found. Prediction will return mock results for demonstration.")

def predict_tumor(img_path):
    # Load and preprocess image
    img = cv2.imread(img_path)
    if img is None:
        raise ValueError("Invalid image path")
        
    img_resized = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
    img_normalized = img_resized / 255.0
    img_expanded = np.expand_dims(img_normalized, axis=0)
    
    if model is not None:
        prediction = model.predict(img_expanded)[0][0]
        # > 0.5 means tumor (1), else no tumor (0)
        has_tumor = bool(prediction > 0.5)
        confidence = float(prediction * 100) if has_tumor else float((1 - prediction) * 100)
    else:
        # Mock prediction for demonstration if model is not trained yet
        # We will base it on simple thresholding of image brightness for mock
        gray = cv2.cvtColor(img_resized, cv2.COLOR_BGR2GRAY)
        mean_val = np.mean(gray)
        has_tumor = mean_val > 50
        confidence = min(99.0, max(50.0, mean_val + 20))
        
    result_text = "Tumor Detected" if has_tumor else "No Tumor"
    
    return {
        "prediction": result_text,
        "confidence": round(confidence, 2),
        "has_tumor": has_tumor
    }

# Initialize model
load_ai_model()
