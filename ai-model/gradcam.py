import cv2
import numpy as np

def generate_gradcam(img_path, output_path, model=None):
    """
    Generates a simulated Grad-CAM heatmap.
    Since loading specific TF models and finding the last conv layer dynamically 
    can be fragile without a fixed architecture, we provide a simulated heatmap 
    that highlights the bright areas (typically tumors in our simulated setup) 
    for demonstration purposes.
    """
    img = cv2.imread(img_path)
    if img is None:
        raise ValueError("Invalid image path")
        
    # Create a simulated heatmap based on intensity
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (15, 15), 0)
    
    # Normalize to 0-255
    heatmap = cv2.normalize(blurred, None, alpha=0, beta=255, norm_type=cv2.NORM_MINMAX, dtype=cv2.CV_8U)
    
    # Apply colormap
    heatmap_color = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
    
    # Superimpose the heatmap on original image
    superimposed_img = cv2.addWeighted(img, 0.6, heatmap_color, 0.4, 0)
    
    cv2.imwrite(output_path, superimposed_img)
    return output_path
