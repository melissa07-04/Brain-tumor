import os
import uuid
from flask import Flask, request, jsonify
from werkzeug.utils import secure_filename

# Import our ML modules
from predict import predict_tumor
from segmentation import generate_segmentation_mask
from risk_assessment import assess_risk
from gradcam import generate_gradcam

app = Flask(__name__)

# Base directories
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUTS_DIR = os.path.join(BASE_DIR, 'outputs')
MASKS_DIR = os.path.join(OUTPUTS_DIR, 'masks')
HEATMAPS_DIR = os.path.join(OUTPUTS_DIR, 'heatmaps')
UPLOADS_DIR = os.path.join(BASE_DIR, 'backend', 'uploads')

os.makedirs(MASKS_DIR, exist_ok=True)
os.makedirs(HEATMAPS_DIR, exist_ok=True)
os.makedirs(UPLOADS_DIR, exist_ok=True)

@app.route('/predict', methods=['POST'])
def process_mri():
    if 'image' not in request.files:
        return jsonify({"error": "No image part"}), 400
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    if file:
        filename = secure_filename(file.filename)
        # Unique ID to avoid overwriting
        unique_id = str(uuid.uuid4())[:8]
        safe_filename = f"{unique_id}_{filename}"
        
        file_path = os.path.join(UPLOADS_DIR, safe_filename)
        file.save(file_path)
        
        try:
            # 1. Predict
            pred_result = predict_tumor(file_path)
            
            # Paths for outputs
            mask_filename = f"mask_{safe_filename}"
            heatmap_filename = f"heatmap_{safe_filename}"
            
            mask_path = os.path.join(MASKS_DIR, mask_filename)
            heatmap_path = os.path.join(HEATMAPS_DIR, heatmap_filename)
            
            # If tumor detected or mock behavior, generate mask and heatmap
            if pred_result['has_tumor'] or True: # Generate for all for UI demo purposes
                generate_segmentation_mask(file_path, mask_path)
                generate_gradcam(file_path, heatmap_path)
                
                # 3. Risk Assessment
                risk_result = assess_risk(mask_path, file_path)
            else:
                risk_result = {"tumor_area": 0, "risk_level": "No Risk"}
                mask_filename = None
                heatmap_filename = None
                
            # Construct response
            response = {
                "prediction": pred_result['prediction'],
                "confidence": pred_result['confidence'],
                "tumor_area": risk_result['tumor_area'],
                "risk_level": risk_result['risk_level'],
                "segmentation_mask": f"/outputs/masks/{mask_filename}" if mask_filename else None,
                "gradcam_heatmap": f"/outputs/heatmaps/{heatmap_filename}" if heatmap_filename else None
            }
            
            return jsonify(response), 200
            
        except Exception as e:
            return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
