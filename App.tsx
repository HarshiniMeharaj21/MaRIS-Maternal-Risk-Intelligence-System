
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import DashboardHW from './pages/DashboardHW';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardHospital from './pages/DashboardHospital';
import DashboardMother from './pages/DashboardMother';
import DashboardNGO from './pages/DashboardNGO';
import Login from './pages/Login';
import About from './pages/About';
import Architecture from './pages/Architecture';
import { UserRole } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<{ role: UserRole | null }>({ role: null });

  const handleLogin = (role: UserRole) => {
    setUser({ role });
  };

  const handleLogout = () => {
    setUser({ role: null });
  };

  const renderDashboard = () => {
    switch (user.role) {
      case UserRole.HEALTH_WORKER:
        return <DashboardHW />;
      case UserRole.ADMIN:
        return <DashboardAdmin />;
      case UserRole.HOSPITAL:
        return <DashboardHospital />;
      case UserRole.MOTHER:
        return <DashboardMother />;
      case UserRole.NGO:
        return <DashboardNGO />;
      default:
        return <Navigate to="/login" />;
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navigation userRole={user.role} onLogout={handleLogout} />
        
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/dashboard" element={renderDashboard()} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-white py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">MaRIS+</h3>
              <p className="text-slate-400 text-sm">
                Maternal Risk Intelligence & Referral Orchestration System. 
                Dedicated to improving maternal healthcare outcomes through technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">System</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>AI Risk Engine</li>
                <li>Referral Manager</li>
                <li>Health Worker App</li>
                <li>Offline Sync</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Privacy Policy</li>
                <li>Data Security</li>
                <li>Terms of Service</li>
                <li>Audit Logs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Contact</h4>
              <p className="text-sm text-slate-400">
                support@marisplus.org<br />
                Global Health Initiative
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} MaRIS+ System. All rights reserved.
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
