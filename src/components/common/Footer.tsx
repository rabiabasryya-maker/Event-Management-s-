import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Check, Sparkles, Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, setActiveTab } = useApp();
  const [emailSub, setEmailSub] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.trim()) {
      setSubSuccess(true);
      setTimeout(() => {
        setSubSuccess(false);
        setEmailSub('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-[#060B18] text-slate-300 border-t border-[#1D3168]/60 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#937318] flex items-center justify-center text-[#0A1128] font-serif font-bold text-lg shadow-md">
                F
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Festive Luxe
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings.tagline}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Premier event production atelier designing royal weddings, private summits, milestone galas, and concert experiences worldwide.
            </p>

            <div className="pt-2">
              <button
                onClick={() => setActiveTab('laravel-blueprint')}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#D4AF37] hover:text-amber-300 transition-colors bg-[#0E1B38] px-3 py-1.5 rounded border border-[#1D3168]"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Laravel Project Architecture</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Explore Atelier
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  About & Leadership Team
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('portfolio')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  Curated Events Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  Production Services
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculator')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  Event Cost Estimator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-[#D4AF37] transition-colors text-slate-400">
                  Private Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Concierge */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Concierge & Studio
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{settings.address}, {settings.cityStateZip}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs">{settings.businessHours}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Confidentiality */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4">
              Private Journal
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Subscribe to our private seasonal curation of premier venues, floral trends, and architectural stagecraft.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  placeholder="Enter your VIP email"
                  required
                  className="w-full px-3.5 py-2.5 text-xs bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg hover:brightness-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {subSuccess && (
              <p className="mt-2 text-xs text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>Welcome to the Festive Luxe Private Journal.</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#1D3168]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved. Bespoke Event Management & Production.
          </p>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveTab('admin')} className="hover:text-[#D4AF37] transition-colors">
              Admin Login
            </button>
            <span>·</span>
            <button onClick={() => setActiveTab('laravel-blueprint')} className="hover:text-[#D4AF37] transition-colors">
              Laravel Architecture & Docs
            </button>
            <span>·</span>
            <span className="text-slate-600">Strict Client Privacy Enforced</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
