import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, Mail, Key, Shield, ArrowRight, Sparkles, Check } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login, quickAdminLogin, setActiveTab } = useApp();
  const [email, setEmail] = useState('admin@festiveevents.com');
  const [password, setPassword] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
      setErrorMsg('Invalid administrative credentials. Use the demo credentials provided below.');
    } else {
      setErrorMsg('');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-8 shadow-2xl space-y-6 text-slate-100">
        
        {/* Brand Lockup */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#937318] flex items-center justify-center text-[#0A1128] font-serif font-bold text-2xl mx-auto shadow-md">
            F
          </div>
          <h2 className="font-serif text-2xl font-bold text-white tracking-tight">
            Festive Luxe CMS Portal
          </h2>
          <p className="text-xs text-slate-400">
            Secure Administrator Authentication & Content Management System
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-lg bg-red-950/70 border border-red-500/50 text-red-200 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="text-slate-300 font-medium">Administrator Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@festiveevents.com"
                className="w-full pl-9 pr-3 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-medium">Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Authenticate to Dashboard</span>
            </button>
          </div>
        </form>

        {/* Demo Fast Login Preset */}
        <div className="pt-4 border-t border-[#1D3168] space-y-3">
          <div className="p-3 rounded-lg bg-[#0A1128] border border-[#1D3168] text-xs space-y-1">
            <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider block">Default Credentials:</span>
            <div className="flex justify-between text-slate-300 font-mono text-[11px]">
              <span>Email: admin@festiveevents.com</span>
              <span>Pass: admin123</span>
            </div>
          </div>

          <button
            onClick={quickAdminLogin}
            className="w-full py-2.5 text-xs font-semibold text-slate-200 bg-[#14244B] hover:bg-[#1D3168] border border-[#D4AF37]/40 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>One-Click Super Admin Sign-In</span>
          </button>

          <div className="text-center">
            <button
              onClick={() => setActiveTab('home')}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              &larr; Return to Public Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
