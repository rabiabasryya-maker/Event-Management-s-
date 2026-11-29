import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Filter, Calendar, Users, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export const PortfolioPage: React.FC = () => {
  const { events, categories, setSelectedEventId, setQuoteModalOpen, setPrefillEventType } = useApp();
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'guests_desc'>('date_desc');

  const filteredEvents = useMemo(() => {
    return events.filter(evt => {
      // Category filter
      const matchesCategory = selectedCategory === 'all' || evt.categoryId === selectedCategory;
      // Search filter
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        evt.title.toLowerCase().includes(query) ||
        evt.venue.toLowerCase().includes(query) ||
        evt.description.toLowerCase().includes(query) ||
        evt.categoryName.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'date_desc') {
        return new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime();
      }
      if (sortBy === 'date_asc') {
        return new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime();
      }
      if (sortBy === 'guests_desc') {
        return b.guestCount - a.guestCount;
      }
      return 0;
    });
  }, [events, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14244B] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Atelier Showcase</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Curated Events Portfolio
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Explore our dynamic archive of royal weddings, black-tie galas, private milestone soirees, and acoustic performances.
        </p>
      </div>

      {/* Filter and Search Bar Controls (Functional Buttons §1.A) */}
      <div className="bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-4 sm:p-6 space-y-4 shadow-xl">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] text-[#0A1128] shadow'
                : 'bg-[#0A1128] text-slate-300 hover:text-white border border-[#1D3168]'
            }`}
          >
            All Events ({events.length})
          </button>

          {categories.map((cat) => {
            const count = events.filter(e => e.categoryId === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] text-[#0A1128] shadow'
                    : 'bg-[#0A1128] text-slate-300 hover:text-white border border-[#1D3168]'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Search & Sort Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-[#1D3168]">
          <div className="sm:col-span-8 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event title, venue, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="sm:col-span-4 flex items-center gap-2">
            <span className="text-xs text-slate-400 whitespace-nowrap">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2.5 bg-[#0A1128] border border-[#1D3168] rounded-lg text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="date_desc">Latest Date First</option>
              <option value="date_asc">Earliest Date First</option>
              <option value="guests_desc">Guest Attendance (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-3">
          <p className="text-slate-300 text-sm">No events found matching your filter criteria.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="text-xs font-medium text-[#D4AF37] hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEventId(event.id)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/50 transition-all shadow-xl hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B38] via-transparent to-black/20" />

                  {/* Clean unboxed metadata §1.A */}
                  <div className="absolute top-3 left-3 bg-[#0A1128]/85 backdrop-blur-sm px-2.5 py-1 rounded border border-[#1D3168] text-[11px] font-medium text-[#D4AF37]">
                    {event.categoryName}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-1 truncate max-w-[170px]">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </span>
                    <span className="font-mono text-amber-200 shrink-0">
                      {event.guestCount.toLocaleString()} Guests
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-[#1D3168] flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">{event.eventDate}</span>
                <span className="text-[#D4AF37] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Details & Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom CTA */}
      <div className="text-center p-8 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
        <h3 className="font-serif text-2xl font-bold text-white">
          Desiring a Bespoke Production for Your Venue?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Our senior directors will review your spatial drawings and curate an exclusive concept tailored to your aesthetic vision.
        </p>
        <button
          onClick={() => setQuoteModalOpen(true)}
          className="px-7 py-3 text-xs uppercase tracking-widest font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 transition-all cursor-pointer"
        >
          Request Atelier Availability
        </button>
      </div>
    </div>
  );
};
