
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    onLogin(role);
    navigate('/dashboard');
  };

  const roles = [
    { id: UserRole.HEALTH_WORKER, label: 'ANM / ASHA / Midwife', icon: '👩‍⚕️', color: 'bg-blue-600' },
    { id: UserRole.ADMIN, label: 'District Admin / Govt', icon: '🏛️', color: 'bg-slate-800' },
    { id: UserRole.HOSPITAL, label: 'Hospital Admin', icon: '🏥', color: 'bg-emerald-600' },
    { id: UserRole.MOTHER, label: 'Mother / Patient', icon: '🤱', color: 'bg-rose-500' },
    { id: UserRole.NGO, label: 'NGO / Research', icon: '🔍', color: 'bg-amber-600' },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to MaRIS+</h1>
          <p className="text-slate-500 font-medium">Please select your portal role to continue</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => handleRoleSelect(role.id)}
              className="flex items-center p-4 bg-white border border-slate-200 rounded-2xl hover:border-blue-400 hover:shadow-md transition text-left group"
            >
              <div className={`w-12 h-12 ${role.color} rounded-xl flex items-center justify-center text-2xl mr-4 group-hover:scale-110 transition`}>
                {role.icon}
              </div>
              <div className="flex-grow">
                <div className="font-bold text-slate-900">{role.label}</div>
                <div className="text-sm text-slate-400">Access role-specific features</div>
              </div>
              <div className="text-slate-300 group-hover:text-blue-500 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          MaRIS+ uses secure biometric and OTP-based authentication for verified personnel.
        </p>
      </div>
    </div>
  );
};

export default Login;
