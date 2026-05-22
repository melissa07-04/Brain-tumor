import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Microscope } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757175-5700dde675bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 text-center md:text-left md:flex items-center">
          <div className="md:w-1/2">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              AI-Powered <br /> <span className="text-blue-400">Brain Tumor</span> Detection
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-lg mx-auto md:mx-0">
              Upload MRI scans to receive instant AI-driven analysis, segmentation, and risk assessment powered by deep learning and Explainable AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/dashboard" className="px-8 py-4 bg-white text-blue-900 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition duration-300">
                Go to Dashboard
              </Link>
              <Link to="/about" className="px-8 py-4 bg-transparent border border-blue-400 text-white font-bold rounded-lg hover:bg-blue-800 transition duration-300">
                Learn More
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 mt-16 md:mt-0 hidden md:block">
            {/* Abstract visual */}
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Medical tech" 
                className="relative z-10 rounded-2xl shadow-2xl object-cover h-full w-full border-4 border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Advanced Diagnostic Features</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Our platform combines cutting-edge CNNs with Explainable AI to provide transparent and accurate results.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Microscope className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Tumor Segmentation</h3>
              <p className="text-gray-600">Automatically identifies and highlights the tumor region using advanced computer vision techniques.</p>
            </div>
            <div className="card text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Activity className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Explainable AI</h3>
              <p className="text-gray-600">Grad-CAM heatmaps show exactly which areas of the MRI the AI focused on to make its prediction.</p>
            </div>
            <div className="card text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Risk Assessment</h3>
              <p className="text-gray-600">Calculates the affected area percentage and assigns a clinical risk level instantly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
