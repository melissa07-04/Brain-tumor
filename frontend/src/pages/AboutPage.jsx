import React from 'react';
import { BookOpen, Code, Database, Cpu } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About the Project</h1>
        <p className="text-lg text-gray-600">Explainable AI-Based Brain Tumor Detection, Segmentation and Risk Assessment</p>
      </div>

      <div className="space-y-12">
        <section className="card">
          <h2 className="text-2xl font-bold flex items-center mb-4 text-primary"><BookOpen className="mr-3" /> Project Overview</h2>
          <p className="text-gray-700 leading-relaxed">
            This project is a comprehensive full-stack application designed for medical image analysis. It leverages deep learning (Convolutional Neural Networks) to detect brain tumors from MRI scans. In addition to binary classification, it employs Explainable AI (XAI) techniques like Grad-CAM to visualize the decision-making process of the model, ensuring transparency and trust in automated diagnostics.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <section className="card">
            <h2 className="text-xl font-bold flex items-center mb-4 text-blue-600"><Cpu className="mr-2" /> Artificial Intelligence</h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Custom CNN architecture for feature extraction</li>
              <li>Grad-CAM for spatial attention mapping</li>
              <li>Simulated U-Net style segmentation</li>
              <li>Automated risk calculation based on affected area</li>
            </ul>
          </section>
          <section className="card">
            <h2 className="text-xl font-bold flex items-center mb-4 text-green-600"><Code className="mr-2" /> Technology Stack</h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li><strong>Frontend:</strong> React.js, Tailwind CSS, Recharts</li>
              <li><strong>Backend API:</strong> Node.js, Express.js</li>
              <li><strong>AI Engine:</strong> Python, Flask, TensorFlow/Keras</li>
              <li><strong>Image Processing:</strong> OpenCV, NumPy</li>
            </ul>
          </section>
        </div>

        <section className="card">
          <h2 className="text-2xl font-bold flex items-center mb-4 text-purple-600"><Database className="mr-3" /> Dataset & Training</h2>
          <p className="text-gray-700 leading-relaxed">
            The underlying model is designed to be trained on labeled brain MRI datasets (e.g., from Kaggle). The training pipeline resizes images to 224x224, normalizes pixel values, and trains using the Adam optimizer with binary crossentropy loss. The architecture includes multiple Conv2D layers, MaxPooling, and Dropout to prevent overfitting.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
