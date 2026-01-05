
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

interface NavigationProps {
  userRole: UserRole | null;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ userRole, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">+</span>
            </div>
            <span className="text-xl font-bold text-slate-900">MaRIS+</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition">Home</Link>
            <Link to="/about" className="text-slate-600 hover:text-blue-600 font-medium transition">Impact</Link>
            <Link to="/architecture" className="text-slate-600 hover:text-blue-600 font-medium transition">Technology</Link>
            
            {userRole ? (
              <>
                <Link to="/dashboard" className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-semibold hover:bg-blue-100 transition">Dashboard</Link>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-medium hover:bg-slate-50 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Login</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2">
          <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Impact</Link>
          <Link to="/architecture" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Technology</Link>
          {userRole ? (
            <>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-blue-600 font-semibold">Dashboard</Link>
              <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-red-500 font-medium">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 bg-blue-600 text-white rounded-lg text-center font-semibold">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
