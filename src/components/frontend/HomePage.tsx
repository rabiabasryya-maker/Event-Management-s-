import React from 'react';
import { useApp } from '../../context/AppContext';
import { HeroSlider } from './HeroSlider';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Users, 
  MapPin, 
  Award, 
  ShieldCheck, 
  Compass, 
  Clock, 
  Star, 
  Check, 
  Layers,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { 
    events, 
    services, 
    testimonials, 
    settings, 
    setActiveTab, 
    setSelectedEventId, 
    setQuoteModalOpen,
    setPrefillEventType
  } = useApp();

  const featuredEvents = events.filter(e => e.featured).slice(0, 4);

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Modern Hero Slider */}
      <HeroSlider />

      {/* 2. Key Metrics Bar (4-column strip with tabular numerals §1.D) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl bg-[#0E1B38] border border-[#1D3168] shadow-2xl backdrop-blur-md">
          <div className="space-y-1">
            <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#D4AF37]">
              {settings.stats.eventsProduced}+
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white">
              Bespoke Events Produced
            </p>
            <p className="text-[11px] text-slate-400">
              Across Europe, Americas & Middle East
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#D4AF37]">
              {settings.stats.happyClientsPercent}%
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white">
              Client Satisfaction
            </p>
            <p className="text-[11px] text-slate-400">
              Verified private host evaluations
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#D4AF37]">
              {settings.stats.yearsExperience}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white">
              Years Heritage
            </p>
            <p className="text-[11px] text-slate-400">
              Continuous luxury event innovation
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#D4AF37]">
              {settings.stats.industryAwards}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white">
              International Awards
            </p>
            <p className="text-[11px] text-slate-400">
              Stagecraft, wedding design & gala excellence
            </p>
          </div>
        </div>
      </div>

      {/* 3. Company Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architects of High-Occasion</span>
            </div>

            <h2 
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Where Sublime Artistry Meets Flawless Precision
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              At Festive Luxe, we believe true luxury is invisible discipline. From the initial concept watercolor sketches to the moment your guests step into an illuminated glass marquee, our production directors manage every micro-detail with discretion and rigor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#0E1B38] border border-[#1D3168]">
                <h4 className="font-serif font-semibold text-white text-base mb-1">
                  Bespoke Architectural Vision
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  3D spatial mapping, custom lighting cues, and floral canopies designed exclusively for your venue.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0E1B38] border border-[#1D3168]">
                <h4 className="font-serif font-semibold text-white text-base mb-1">
                  Discreet VIP Logistics
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  End-to-end security protocols, protocol management, and white-glove guest concierge services.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => setActiveTab('about')}
                className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Read Our Heritage</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('contact')}
                className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-transparent border border-[#1D3168] hover:border-[#D4AF37] rounded-lg transition-colors cursor-pointer"
              >
                <span>Meet With Our Directors</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#1D3168] shadow-2xl">
              <img
                src="/src/assets/images/hero_grand_wedding_1793463494127.jpg"
                alt="Festive Luxe Wedding Production"
                referrerPolicy="no-referrer"
                className="w-full h-[460px] object-cover hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0A1128]/90 backdrop-blur-md border border-[#1D3168]">
                <div className="flex items-center justify-between text-xs text-amber-200">
                  <span className="font-serif font-semibold text-white">The Kensington Royal Marquee</span>
                  <span className="font-mono">450 Guests</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Complete custom glasshouse build with 12,000 garden roses and synchronized DMX candlelight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Events Portfolio Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Showcases</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Events Portfolio
            </h2>
            <p className="text-slate-300 text-sm max-w-xl">
              Each production is an original magnum opus designed specifically for the host, venue, and cultural moment.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('portfolio')}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#D4AF37] hover:text-amber-200 transition-colors cursor-pointer"
          >
            <span>View Full Portfolio ({events.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEventId(event.id)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/50 transition-all shadow-xl hover:shadow-2xl flex flex-col"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B38] via-transparent to-black/20" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0A1128]/80 text-[#D4AF37] border border-[#D4AF37]/40 backdrop-blur-sm">
                    {event.categoryName}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="truncate max-w-[200px]">{event.venue}</span>
                  </span>
                  <span className="font-mono text-amber-200">
                    {event.guestCount.toLocaleString()} Guests
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#1D3168] flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">Date: {event.eventDate}</span>
                  <span className="text-[#D4AF37] font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Gallery & Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Production Services Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>End-to-End Capabilities</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Comprehensive Event Production Services
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From intimate VIP banquets to stadium-scale concert engineering, we deliver flawless event production with singular accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, index) => (
            <div
              key={srv.id}
              className="rounded-2xl p-6 bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#D4AF37] font-semibold">
                    0{index + 1}. Capability
                  </span>
                  {srv.popular && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-[#1D3168] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                      Signature
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                  {srv.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {srv.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#1D3168]">
                  {srv.inclusions.slice(0, 3).map((inc, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Investment</span>
                  <span className="text-xs font-mono font-semibold text-white">{srv.priceRange}</span>
                </div>

                <button
                  onClick={() => {
                    setPrefillEventType(srv.title);
                    setQuoteModalOpen(true);
                  }}
                  className="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  Book Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Why Choose Festive Luxe Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0E1B38] border border-[#1D3168] rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>The Festive Luxe Standard</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Why Prestigious Hosts & Global Brands Entrust Us
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We operate not as mere coordinators, but as master builders and creative directors of unforgettable moments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-[#0A1128] border border-[#1D3168] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#14244B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-white text-base">
                Bespoke Artistry
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Zero cookie-cutter templates. Every layout, floral installation, and lighting trajectory is conceived specifically for your aesthetic narrative.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1128] border border-[#1D3168] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#14244B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-white text-base">
                Turnkey Execution
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Single point of contact managing everything from permits, rigging, and staging to celebrity talent riders and midnight tear-down.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1128] border border-[#1D3168] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#14244B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-white text-base">
                Premier Global Network
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Priority access to private heritage châteaux, Michelin-starred culinary teams, and international symphonic performers.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1128] border border-[#1D3168] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#14244B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-white text-base">
                Ironclad Discretion
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Strict NDAs, private security sweeps, confidential guest manifest management, and discrete media management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
            <span>Host Endorsements</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Words From Our Distinguished Patrons
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Real evaluations from high-profile couples, corporate executives, and private hosts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="rounded-2xl p-6 sm:p-8 bg-[#0E1B38] border border-[#1D3168] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                  "{test.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#1D3168] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#14244B] border border-[#D4AF37]/40 flex items-center justify-center font-serif font-bold text-amber-200">
                  {test.clientName[0]}
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm">
                    {test.clientName}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {test.clientRole} · {test.location}
                  </p>
                  <p className="text-[10px] text-[#D4AF37]">
                    {test.eventType}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0E1B38] via-[#14244B] to-[#0E1B38] border border-[#D4AF37]/50 p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold block">
              Begin Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Ready to Orchestrate Your Next Iconic Event?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Schedule a confidential discovery meeting with Julian Montgomery-Hayes and our senior creative board.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-xl shadow-lg hover:brightness-105 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Request Private Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-white bg-[#0A1128] border border-[#1D3168] hover:border-[#D4AF37] rounded-xl transition-all cursor-pointer"
            >
              <span>Use Budget Estimator</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
