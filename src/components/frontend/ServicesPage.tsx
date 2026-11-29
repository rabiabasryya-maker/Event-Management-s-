import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Check, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  Crown, 
  Building2, 
  Cake, 
  Music, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services, setQuoteModalOpen, setPrefillEventType } = useApp();
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const activeServices = services.filter(s => s.isActive);

  const handleBookService = (title: string) => {
    setPrefillEventType(title);
    setQuoteModalOpen(true);
  };

  const toggleExpand = (id: string) => {
    setExpandedServiceId(prev => prev === id ? null : id);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14244B] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Atelier Capabilities</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Bespoke Event Management Services
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Each offering encompasses comprehensive creative direction, architectural stagecraft, technical AV engineering, and white-glove guest hospitality.
        </p>
      </div>

      {/* Services List / Cards */}
      <div className="space-y-8">
        {activeServices.map((service, index) => {
          const isExpanded = expandedServiceId === service.id;
          return (
            <div
              key={service.id}
              className="bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-xl transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8">
                
                {/* Visual Thumbnail */}
                <div className="lg:col-span-4 relative rounded-xl overflow-hidden h-60 lg:h-72 border border-[#1D3168]">
                  <img
                    src={service.coverImage}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent opacity-60" />
                  <div className="absolute top-3 left-3 bg-[#0A1128]/85 backdrop-blur-sm px-2.5 py-1 rounded border border-[#1D3168] text-[10px] font-mono text-[#D4AF37]">
                    Capability 0{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Investment Starting At</span>
                      <span className="font-mono text-sm sm:text-base font-bold text-amber-200">{service.priceRange}</span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="flex items-center gap-6 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Planning Runway: <strong className="text-slate-200">{service.timelineWeeks}</strong></span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Turnkey Director Oversight</span>
                    </span>
                  </div>

                  {/* Key inclusions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#1D3168]">
                    {service.inclusions.slice(0, 4).map((inc, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Expanded Full Details */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-[#1D3168] space-y-3 animate-in fade-in duration-200">
                      <h4 className="font-serif text-sm font-semibold text-white">Full Service Scope</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">All Deliverables Included:</span>
                        {service.inclusions.map((inc, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action row */}
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <button
                      onClick={() => toggleExpand(service.id)}
                      className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Show Less' : 'View Full Details & Scope'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={() => handleBookService(service.title)}
                      className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow hover:brightness-105 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>Inquire for This Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Production Guarantee Box */}
      <div className="rounded-2xl p-8 bg-gradient-to-r from-[#0E1B38] to-[#14244B] border border-[#1D3168] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="font-serif text-xl font-bold text-white">
            Custom Hybrid Production Requirements?
          </h3>
          <p className="text-xs text-slate-300 max-w-xl">
            If your event synthesizes multi-day festivals, corporate symposiums, and private concerts, we will assemble a bespoke production council.
          </p>
        </div>
        <button
          onClick={() => setQuoteModalOpen(true)}
          className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-lg shadow hover:brightness-105 whitespace-nowrap cursor-pointer"
        >
          Request Custom Package
        </button>
      </div>
    </div>
  );
};
