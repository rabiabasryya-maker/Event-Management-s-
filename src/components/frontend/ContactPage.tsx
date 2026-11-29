import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings, categories, submitContactForm } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Weddings',
    eventDate: '',
    guestCount: 150,
    budget: '$50,000 - $100,000',
    subject: '',
    message: ''
  });

  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    try {
      const newId = submitContactForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        guestCount: Number(formData.guestCount),
        budget: formData.budget,
        subject: formData.subject || `Inquiry from ${formData.name}`,
        message: formData.message
      });

      setSubmittedId(newId);
      setErrorMsg('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: 'Weddings',
        eventDate: '',
        guestCount: 150,
        budget: '$50,000 - $100,000',
        subject: '',
        message: ''
      });
    } catch {
      setErrorMsg('An error occurred while saving your message. Please try again.');
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14244B] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
          <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Concierge Inquiries</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Initiate a Confidential Conversation
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Contact our production directors to discuss your prospective date, venue curation, or full-service turnkey event design.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left 7 Cols: Contact Form */}
        <div className="lg:col-span-7 bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-[#1D3168] pb-4">
            <h3 className="font-serif text-2xl font-bold text-white mb-1">
              Event Inquiry & Quote Form
            </h3>
            <p className="text-xs text-slate-400">
              Submitted inquiries are stored securely in our CRM database and assigned to an Executive Event Director.
            </p>
          </div>

          {submittedId && (
            <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/50 flex items-start gap-3 text-emerald-200 text-xs animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white text-sm">Inquiry Successfully Stored & Logged!</strong>
                Your message has been assigned reference ID <code className="font-mono text-emerald-300">{submittedId}</code>. Our senior concierge has received your brief and will respond within 24 hours.
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-950/70 border border-red-500/50 text-red-200 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Lord Harrington"
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="harrington@estate.co.uk"
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 019-2831"
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Event Category</label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name} className="bg-[#0A1128]">
                      {c.name}
                    </option>
                  ))}
                  <option value="Bespoke Private Soirée" className="bg-[#0A1128]">Bespoke Private Soirée</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Target Date</label>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Guest Capacity</label>
                <input
                  type="number"
                  min="1"
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Budget Range</label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="$25,000 - $50,000" className="bg-[#0A1128]">$25,000 - $50,000</option>
                  <option value="$50,000 - $100,000" className="bg-[#0A1128]">$50,000 - $100,000</option>
                  <option value="$100,000 - $250,000" className="bg-[#0A1128]">$100,000 - $250,000</option>
                  <option value="$250,000+" className="bg-[#0A1128]">$250,000+ (High Occasion)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-medium">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Wedding Reception at Kensington Manor"
                className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-medium">Message & Event Details *</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about the desired mood, venue thoughts, lighting requirements, or private requests..."
                className="w-full px-3.5 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 text-xs font-semibold uppercase tracking-widest text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-xl shadow-lg hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Confidential Inquiry</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right 5 Cols: Office Details & Google Maps */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="font-serif text-xl font-bold text-white">
              Studio & Production Headquarters
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Physical Atelier</strong>
                  <span>{settings.address}</span>
                  <span className="block">{settings.cityStateZip}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Direct Concierge Telephony</strong>
                  <span>Primary: {settings.phone}</span>
                  <span className="block">Secondary: {settings.secondaryPhone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Confidential Correspondence</strong>
                  <span>{settings.email}</span>
                  <span className="block">{settings.supportEmail}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Production Hours</strong>
                  <span>{settings.businessHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="rounded-2xl overflow-hidden border border-[#1D3168] shadow-xl bg-[#0A1128]">
            <div className="p-3 bg-[#0E1B38] border-b border-[#1D3168] flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Park Avenue Atelier Location</span>
              </span>
              <span className="text-[10px] text-amber-300">Google Maps Verified</span>
            </div>
            <div className="h-64 w-full bg-slate-900">
              <iframe
                title="Festive Luxe Atelier Location"
                src={settings.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
