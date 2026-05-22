import cv2
import numpy as np
import os

def generate_segmentation_mask(img_path, output_path):
    """
    Generates a simulated tumor mask using thresholding and morphological operations.
    In a real scenario, this would use a U-Net model.
    """
    # Read image
    img = cv2.imread(img_path)
    if img is None:
        raise ValueError("Invalid image path")
        
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Pre-processing
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    
    # Thresholding (tumors are usually brighter in T2 MRI)
    _, thresh = cv2.threshold(blurred, 155, 255, cv2.THRESH_BINARY)
    
    # Noise removal
    kernel = np.ones((5,5), np.uint8)
    opening = cv2.morphologyEx(thresh, cv2.MORPH_OPEN, kernel, iterations=2)
    
    # Finding sure background area
    sure_bg = cv2.dilate(opening, kernel, iterations=3)
    
    # Find contours
    contours, _ = cv2.findContours(sure_bg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    # Create empty mask
    mask = np.zeros_like(gray)
    
    # If contours exist, draw the largest one (assuming it's the tumor)
    if contours:
        largest_contour = max(contours, key=cv2.contourArea)
        # Filter out very small artifacts
        if cv2.contourArea(largest_contour) > 100:
            cv2.drawContours(mask, [largest_contour], -1, (255), thickness=cv2.FILLED)
            
    # Save mask
    cv2.imwrite(output_path, mask)
    
    return output_path
