import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, Users, MapPin, DollarSign, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export const EventDetailModal: React.FC = () => {
  const { events, selectedEventId, setSelectedEventId, setQuoteModalOpen, setPrefillEventType } = useApp();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!selectedEventId) return null;

  const event = events.find(e => e.id === selectedEventId);
  if (!event) return null;

  const images = event.galleryImages && event.galleryImages.length > 0 
    ? event.galleryImages 
    : [event.coverImage];

  const handleBookSimilar = () => {
    setPrefillEventType(event.categoryName);
    setSelectedEventId(null);
    setQuoteModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-[#0A1128] border border-[#1D3168] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-8 text-slate-100"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedEventId(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#0E1B38]/80 hover:bg-[#1D3168] text-slate-300 hover:text-white transition-colors border border-[#1D3168] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Hero Viewer */}
        <div className="relative h-72 sm:h-96 w-full bg-slate-950 overflow-hidden">
          <img
            src={images[activeImageIdx] || event.coverImage}
            alt={event.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-black/30" />

          {/* Category Tag (unboxed metadata text) */}
          <div className="absolute bottom-4 left-6 flex items-center gap-2 text-xs font-medium text-amber-300">
            <span>{event.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{event.eventDate}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{event.budgetTier} Tier</span>
          </div>
        </div>

        {/* Thumbnail Selector if multi-image */}
        {images.length > 1 && (
          <div className="bg-[#060B18] px-6 py-3 border-b border-[#1D3168] flex items-center gap-3 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border transition-all cursor-pointer ${
                  activeImageIdx === idx 
                    ? 'border-[#D4AF37] scale-105 shadow-md' 
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
              {event.title}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Quick Specifications Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#0E1B38] border border-[#1D3168]">
            <div className="space-y-1">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Venue</span>
              <span className="text-xs sm:text-sm font-medium text-slate-100 flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{event.venue}</span>
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Attendance</span>
              <span className="text-xs sm:text-sm font-medium text-slate-100 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="font-mono tabular-nums">{event.guestCount.toLocaleString()} Guests</span>
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Host</span>
              <span className="text-xs sm:text-sm font-medium text-slate-100 flex items-center gap-1.5 truncate">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="truncate">{event.clientName}</span>
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Execution Date</span>
              <span className="text-xs sm:text-sm font-medium text-slate-100 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="font-mono">{event.eventDate}</span>
              </span>
            </div>
          </div>

          {/* Editorial Case Story */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-white">
              Production Narrative & Execution
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {event.fullStory}
            </p>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-[#1D3168] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Full turnkey execution managed by Festive Luxe Senior Directors</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setSelectedEventId(null)}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-medium text-slate-300 hover:text-white bg-[#0E1B38] border border-[#1D3168] rounded-lg cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={handleBookSimilar}
                className="w-full sm:w-auto px-6 py-2.5 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow-md hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Plan Similar Event</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
