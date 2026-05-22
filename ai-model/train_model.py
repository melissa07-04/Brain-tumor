import os
import cv2
import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.utils import to_categorical

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, 'dataset')
YES_DIR = os.path.join(DATASET_DIR, 'yes')
NO_DIR = os.path.join(DATASET_DIR, 'no')
MODEL_PATH = os.path.join(BASE_DIR, 'brain_tumor_model.h5')

IMG_SIZE = 224

def load_data():
    data = []
    labels = []
    
    # Load tumor images (class 1)
    if os.path.exists(YES_DIR):
        for img_name in os.listdir(YES_DIR):
            img_path = os.path.join(YES_DIR, img_name)
            img = cv2.imread(img_path)
            if img is not None:
                img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
                data.append(img)
                labels.append(1)
                
    # Load non-tumor images (class 0)
    if os.path.exists(NO_DIR):
        for img_name in os.listdir(NO_DIR):
            img_path = os.path.join(NO_DIR, img_name)
            img = cv2.imread(img_path)
            if img is not None:
                img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
                data.append(img)
                labels.append(0)
                
    if len(data) == 0:
        print("No images found in dataset/yes or dataset/no. Please add images and try again.")
        return None, None
        
    data = np.array(data) / 255.0  # Normalize
    labels = np.array(labels)
    return data, labels

def build_model():
    model = Sequential([
        Conv2D(32, (3,3), activation='relu', input_shape=(IMG_SIZE, IMG_SIZE, 3)),
        MaxPooling2D(2,2),
        Conv2D(64, (3,3), activation='relu'),
        MaxPooling2D(2,2),
        Conv2D(128, (3,3), activation='relu'),
        MaxPooling2D(2,2),
        Flatten(),
        Dense(128, activation='relu'),
        Dropout(0.5),
        Dense(1, activation='sigmoid') # Binary classification
    ])
    model.compile(optimizer=Adam(learning_rate=0.001), loss='binary_crossentropy', metrics=['accuracy'])
    return model

if __name__ == "__main__":
    print("Loading dataset...")
    X, y = load_data()
    
    if X is not None:
        print(f"Loaded {len(X)} images.")
        X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)
        
        model = build_model()
        model.summary()
        
        print("Training model...")
        history = model.fit(X_train, y_train, epochs=10, validation_data=(X_val, y_val), batch_size=16)
        
        model.save(MODEL_PATH)
        print(f"Model saved to {MODEL_PATH}")
        
        # Plot training history
        plt.figure(figsize=(12, 4))
        plt.subplot(1, 2, 1)
        plt.plot(history.history['accuracy'], label='train_acc')
        plt.plot(history.history['val_accuracy'], label='val_acc')
        plt.title('Accuracy')
        plt.legend()
        
        plt.subplot(1, 2, 2)
        plt.plot(history.history['loss'], label='train_loss')
        plt.plot(history.history['val_loss'], label='val_loss')
        plt.title('Loss')
        plt.legend()
        
        plt.savefig(os.path.join(BASE_DIR, 'training_plot.png'))
        print("Training plot saved.")
    else:
        print("Please prepare the dataset before running this script.")
