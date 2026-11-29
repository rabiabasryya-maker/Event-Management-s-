import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle2, Sparkles, Send, Calendar, Users, DollarSign } from 'lucide-react';

export const QuoteRequestModal: React.FC = () => {
  const { quoteModalOpen, setQuoteModalOpen, prefillEventType, submitContactForm, categories } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: prefillEventType || 'Weddings',
    eventDate: '',
    guestCount: 150,
    budget: '$50,000 - $100,000',
    subject: 'VIP Event Quote Request',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefillEventType) {
      setFormData(prev => ({ ...prev, eventType: prefillEventType }));
    }
  }, [prefillEventType]);

  if (!quoteModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please provide your name and contact email.');
      return;
    }

    try {
      submitContactForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        guestCount: Number(formData.guestCount),
        budget: formData.budget,
        subject: formData.subject || `Inquiry for ${formData.eventType}`,
        message: formData.message || `Requesting formal availability and VIP proposal for ${formData.eventType} with ~${formData.guestCount} guests.`
      });

      setIsSubmitted(true);
      setErrorMsg('');
    } catch {
      setErrorMsg('Failed to submit inquiry. Please try again.');
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setQuoteModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl p-6 sm:p-8 text-slate-100"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#0E1B38] hover:bg-[#1D3168] text-slate-400 hover:text-white transition-colors border border-[#1D3168] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Inquiry Dispatched to Concierge
            </h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{formData.name}</strong>. Your private event brief for{' '}
              <strong className="text-amber-300">{formData.eventType}</strong> has been stored in our system. A Senior Production Director will reach out within 24 hours.
            </p>
            <div className="pt-4">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow cursor-pointer"
              >
                Return to Exploration
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="space-y-1 mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private Consultation</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Request a Bespoke Proposal
              </h3>
              <p className="text-xs text-slate-400">
                Share your event vision and our production directors will prepare an initial concept and budget range.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-red-950/60 border border-red-500/50 text-red-200 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="eleanor@domain.com"
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Event Category</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name} className="bg-[#0A1128]">
                        {c.name}
                      </option>
                    ))}
                    <option value="Custom Bespoke Gala" className="bg-[#0A1128]">Custom Bespoke Gala</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Proposed Date</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Estimated Guests</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Target Budget</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="$25,000 - $50,000" className="bg-[#0A1128]">$25,000 - $50,000</option>
                    <option value="$50,000 - $100,000" className="bg-[#0A1128]">$50,000 - $100,000</option>
                    <option value="$100,000 - $250,000" className="bg-[#0A1128]">$100,000 - $250,000</option>
                    <option value="$250,000+" className="bg-[#0A1128]">$250,000+ (Ultra-Luxury)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Event Vision & Special Requirements</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe desired venue, theme, catering preferences, or floral requirements..."
                  className="w-full px-3 py-2 bg-[#0E1B38] border border-[#1D3168] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow-md hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Confidential Inquiry</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
