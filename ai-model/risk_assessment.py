import cv2
import numpy as np

def assess_risk(mask_path, original_img_path):
    """
    Calculates tumor area percentage and assigns risk level.
    """
    mask = cv2.imread(mask_path, cv2.IMREAD_GRAYSCALE)
    img = cv2.imread(original_img_path, cv2.IMREAD_GRAYSCALE)
    
    if mask is None or img is None:
        return {"tumor_area": 0.0, "risk_level": "Unknown"}
        
    # Calculate brain area (all non-black pixels in original image)
    _, brain_mask = cv2.threshold(img, 10, 255, cv2.THRESH_BINARY)
    brain_area = np.count_nonzero(brain_mask)
    
    # Calculate tumor area
    tumor_area = np.count_nonzero(mask)
    
    if brain_area == 0:
        percentage = 0.0
    else:
        percentage = (tumor_area / brain_area) * 100
        
    percentage = round(percentage, 2)
    
    # Risk Assignment
    if percentage == 0:
        risk_level = "No Risk"
    elif percentage < 5:
        risk_level = "Low Risk"
    elif percentage <= 15:
        risk_level = "Moderate Risk"
    else:
        risk_level = "High Risk"
        
    return {
        "tumor_area": percentage,
        "risk_level": risk_level
    }
