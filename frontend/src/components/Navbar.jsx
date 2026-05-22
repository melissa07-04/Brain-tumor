import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
            NeuroAI Diagnostics
          </span>
        </Link>
        <div className="hidden md:flex space-x-8 text-gray-600 font-medium">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/dashboard" className="hover:text-primary transition">Dashboard</Link>
          <Link to="/about" className="hover:text-primary transition">About</Link>
        </div>
        <div>
          <Link to="/dashboard" className="btn-primary">
            Upload MRI
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
