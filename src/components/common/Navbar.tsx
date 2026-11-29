import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Phone, Mail, MapPin, Sparkles, User, LogOut, LayoutDashboard, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, currentUser, quickAdminLogin, logout, messages, setQuoteModalOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = messages.filter(m => !m.isRead).length;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'calculator', label: 'Cost Estimator' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0A1128]/95 backdrop-blur-md border-b border-[#1D3168] shadow-xl' 
        : 'bg-[#0A1128]/85 backdrop-blur-sm border-b border-[#1D3168]/50'
    }`}>
      {/* Top Bar Contract: 3 zones separated by gap-8 (Brand, Nav links, Primary action) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single text element wordmark */}
        <button 
          onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#937318] flex items-center justify-center text-[#0A1128] font-serif font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
              F
            </span>
            <span className="font-serif text-2xl font-bold tracking-tight text-white whitespace-nowrap group-hover:text-[#D4AF37] transition-colors">
              Festive Luxe
            </span>
          </div>
        </button>

        {/* Zone 2: 4-6 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`whitespace-nowrap transition-colors py-1 cursor-pointer relative ${
                  isActive 
                    ? 'text-[#D4AF37] font-semibold' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + Admin Entry */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Admin CMS Access */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'admin'
                ? 'bg-[#1D3168] text-[#D4AF37] border-[#D4AF37]'
                : 'bg-[#0E1B38] text-slate-300 border-[#1D3168] hover:border-[#D4AF37]/50 hover:text-white'
            }`}
            title="Admin Management Dashboard"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Admin CMS</span>
            {unreadCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-[#D4AF37] text-[#0A1128] rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            onClick={() => setQuoteModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow-md hover:shadow-lg hover:brightness-105 active:scale-98 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Request VIP Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setActiveTab('admin')}
            className="p-2 rounded-lg bg-[#0E1B38] border border-[#1D3168] text-slate-300"
            title="Admin CMS"
          >
            <LayoutDashboard className="w-4 h-4 text-[#D4AF37]" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#0E1B38] text-slate-200 border border-[#1D3168] hover:text-[#D4AF37] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A1128] border-b border-[#1D3168] px-4 pt-2 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === link.id
                    ? 'bg-[#1D3168] text-[#D4AF37]'
                    : 'text-slate-300 hover:bg-[#0E1B38] hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setQuoteModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow"
            >
              Request VIP Quote
            </button>
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs font-medium text-slate-200 bg-[#0E1B38] border border-[#1D3168] rounded-lg flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4 text-[#D4AF37]" />
              <span>Admin CMS Panel</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] font-bold bg-[#D4AF37] text-[#0A1128] rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
