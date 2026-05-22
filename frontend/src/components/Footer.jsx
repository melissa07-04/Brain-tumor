import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
        <p className="mb-2">Explainable AI-Based Brain Tumor Detection & Risk Assessment</p>
        <p className="text-sm">College Project &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
