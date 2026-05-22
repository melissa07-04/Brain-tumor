import React, { useState } from 'react';
import axios from 'axios';
import { UploadCloud, FileImage, Download, AlertTriangle, CheckCircle, Info, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('mri_image', file);

    try {
      // Assuming Node backend runs on port 4000
      const response = await axios.post('http://localhost:4000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to process image. Make sure both Node and Flask servers are running.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'High Risk': return 'text-red-600 bg-red-100';
      case 'Moderate Risk': return 'text-yellow-600 bg-yellow-100';
      case 'Low Risk': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const reportData = {
      timestamp: new Date().toISOString(),
      prediction: result.prediction,
      confidence: result.confidence,
      tumor_area_percentage: result.tumor_area,
      risk_level: result.risk_level
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diagnostic_report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const pieData = result ? [
    { name: 'Tumor Area', value: result.tumor_area },
    { name: 'Healthy Area', value: 100 - result.tumor_area }
  ] : [];

  const pieColors = ['#ef4444', '#10b981'];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Diagnostic Dashboard</h1>
        <p className="text-gray-500 mt-2">Upload a Brain MRI image for automated AI analysis.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold mb-4 flex items-center"><FileImage className="mr-2" /> Upload Image</h2>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition cursor-pointer relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Click or drag MRI image here</p>
              <p className="text-sm text-gray-400 mt-2">Supports JPG, PNG</p>
            </div>

            {preview && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-600 mb-2">Image Preview:</p>
                <img src={preview} alt="MRI Preview" className="w-full rounded-lg shadow-sm border border-gray-200" />
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className={`w-full mt-6 py-3 rounded-lg font-bold text-white transition ${!file || loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-primary hover:bg-blue-700'
                }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing AI Model...
                </span>
              ) : 'Run Analysis'}
            </button>
            {error && <p className="text-red-500 text-sm mt-3 text-center">{error}</p>}
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2">
          {!result ? (
            <div className="card h-full flex flex-col items-center justify-center text-gray-400 p-12">
              <Activity className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">Upload an image and run analysis to see results here.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="card !p-4 border-l-4 border-l-primary">
                  <p className="text-sm text-gray-500 font-semibold mb-1">Prediction</p>
                  <p className="text-lg font-bold text-gray-900 flex items-center">
                    {result.prediction === "Tumor Detected" ? <AlertTriangle className="w-5 h-5 text-red-500 mr-2" /> : <CheckCircle className="w-5 h-5 text-green-500 mr-2" />}
                    {result.prediction}
                  </p>
                </div>
                <div className="card !p-4 border-l-4 border-l-blue-400">
                  <p className="text-sm text-gray-500 font-semibold mb-1">Confidence</p>
                  <p className="text-xl font-bold text-gray-900">{result.confidence}%</p>
                </div>
                <div className="card !p-4 border-l-4 border-l-purple-500">
                  <p className="text-sm text-gray-500 font-semibold mb-1">Tumor Area</p>
                  <p className="text-xl font-bold text-gray-900">{result.tumor_area}%</p>
                </div>
                <div className="card !p-4">
                  <p className="text-sm text-gray-500 font-semibold mb-1">Risk Level</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${getRiskColor(result.risk_level)}`}>
                    {result.risk_level}
                  </span>
                </div>
              </div>

              {/* Visualizations */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Visualizations Card */}
                <div className="card">
                  <h3 className="text-lg font-bold mb-4 flex items-center"><Info className="w-5 h-5 mr-2 text-blue-500" /> Explainable AI & Segmentation</h3>
                  <div className="space-y-4">
                    {result.segmentation_mask ? (
                      <div>
                        <p className="text-sm text-gray-500 mb-2 font-medium">Segmentation Mask</p>
                        <img src={`http://localhost:4000${result.segmentation_mask}`} alt="Mask" className="w-full rounded border border-gray-200" />
                      </div>
                    ) : <p className="text-gray-400 text-sm italic">No mask available</p>}

                    {result.gradcam_heatmap ? (
                      <div>
                        <p className="text-sm text-gray-500 mb-2 font-medium mt-4">Grad-CAM Heatmap</p>
                        <img src={`http://localhost:4000${result.gradcam_heatmap}`} alt="Heatmap" className="w-full rounded border border-gray-200" />
                      </div>
                    ) : <p className="text-gray-400 text-sm italic">No heatmap available</p>}
                  </div>
                </div>

                {/* Risk Distribution Card */}
                <div className="card flex flex-col">
                  <h3 className="text-lg font-bold mb-4">Risk Distribution</h3>
                  <div className="flex-grow flex items-center justify-center min-h-[250px]">
                    {result.tumor_area > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip formatter={(value) => `${value}%`} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center">
                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-2" />
                        <p className="text-gray-500">Brain appears healthy. No tumor area detected.</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-end">
                    <button onClick={downloadReport} className="flex items-center text-primary font-semibold hover:text-blue-800 transition">
                      <Download className="w-4 h-4 mr-2" />
                      Download Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
