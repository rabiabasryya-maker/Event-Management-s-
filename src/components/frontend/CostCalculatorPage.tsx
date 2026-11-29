import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Calculator, Sparkles, Check, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const CostCalculatorPage: React.FC = () => {
  const { setQuoteModalOpen, setPrefillEventType } = useApp();

  const [eventType, setEventType] = useState('Weddings');
  const [guests, setGuests] = useState(150);
  const [tier, setTier] = useState<'classic' | 'luxe' | 'royal'>('luxe');

  // Add-ons
  const [includeCatering, setIncludeCatering] = useState(true);
  const [includeAV, setIncludeAV] = useState(true);
  const [includeFloral, setIncludeFloral] = useState(true);
  const [includeEntertainment, setIncludeEntertainment] = useState(false);
  const [includeFilm, setIncludeFilm] = useState(true);

  // Dynamic calculation logic
  const estimation = useMemo(() => {
    // Base production fee by tier
    const baseProduction = {
      classic: 8000,
      luxe: 16000,
      royal: 32000
    }[tier];

    // Per guest costs
    const guestMultiplier = {
      classic: 120,
      luxe: 210,
      royal: 380
    }[tier];

    const guestCost = guests * guestMultiplier;

    // Catering
    const cateringPerGuest = {
      classic: 95,
      luxe: 165,
      royal: 280
    }[tier];
    const cateringCost = includeCatering ? guests * cateringPerGuest : 0;

    // AV & Lighting
    const avCost = includeAV ? ({ classic: 4500, luxe: 9500, royal: 18500 }[tier]) : 0;

    // Floral & Styling
    const floralCost = includeFloral ? ({ classic: 5000, luxe: 12500, royal: 26000 }[tier]) : 0;

    // Entertainment
    const entertainmentCost = includeEntertainment ? ({ classic: 3500, luxe: 8000, royal: 17500 }[tier]) : 0;

    // Film & Media
    const filmCost = includeFilm ? ({ classic: 3000, luxe: 6500, royal: 12000 }[tier]) : 0;

    const subtotal = baseProduction + guestCost + cateringCost + avCost + floralCost + entertainmentCost + filmCost;
    
    // Low and high range
    const minEstimate = Math.round(subtotal * 0.92);
    const maxEstimate = Math.round(subtotal * 1.15);

    return {
      minEstimate,
      maxEstimate,
      breakdown: {
        production: baseProduction,
        hospitality: guestCost + cateringCost,
        stagingAV: avCost,
        floralStyling: floralCost,
        entertainment: entertainmentCost,
        media: filmCost
      }
    };
  }, [guests, tier, includeCatering, includeAV, includeFloral, includeEntertainment, includeFilm]);

  const handleApplyEstimate = () => {
    setPrefillEventType(`${eventType} (~${guests} guests, ${tier.toUpperCase()} tier)`);
    setQuoteModalOpen(true);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14244B] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
          <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Interactive Investment Estimator</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Event Budget & Cost Calculator
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Configure guest capacity, design complexity tier, and bespoke production modules to receive a realistic investment range for your upcoming celebration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Cols: Interactive Controls */}
        <div className="lg:col-span-7 space-y-8 bg-[#0E1B38] border border-[#1D3168] rounded-2xl p-6 sm:p-8 shadow-xl">
          
          {/* 1. Event Type Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              01. Select Event Classification
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                'Weddings',
                'Corporate Events',
                'Birthday Parties',
                'Concerts',
                'Private Dinners'
              ].map((type) => (
                <button
                  key={type}
                  onClick={() => setEventType(type)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-medium text-left transition-all border cursor-pointer ${
                    eventType === type
                      ? 'bg-[#1D3168] text-[#D4AF37] border-[#D4AF37] shadow-sm'
                      : 'bg-[#0A1128] text-slate-300 border-[#1D3168] hover:border-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Guest Count Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                02. Estimated Guest Attendance
              </label>
              <span className="font-mono text-base font-bold text-[#D4AF37] bg-[#0A1128] px-3 py-1 rounded-lg border border-[#1D3168]">
                {guests} Guests
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="800"
              step="10"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full h-2 bg-[#0A1128] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>20 (Intimate)</span>
              <span>250 (Mid-Size Gala)</span>
              <span>500</span>
              <span>800+ (Grand Estate)</span>
            </div>
          </div>

          {/* 3. Styling & Ambience Tier */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              03. Design & Styling Tier
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'classic',
                  name: 'Classic Elegance',
                  badge: 'Standard Luxury',
                  desc: 'Refined linens, ambient warm lighting, curated table scapes.'
                },
                {
                  id: 'luxe',
                  name: 'Luxe Signature',
                  badge: 'Most Popular',
                  desc: 'Custom glass marquee styling, floral canopy, moving light arrays.'
                },
                {
                  id: 'royal',
                  name: 'Royal Imperial',
                  badge: 'Bespoke Haute',
                  desc: 'Architectural structural transformations, Michelin chef service, crystal installations.'
                }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id as any)}
                  className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                    tier === t.id
                      ? 'bg-[#1D3168] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]'
                      : 'bg-[#0A1128] border-[#1D3168] hover:border-slate-600'
                  }`}
                >
                  <div className="text-[10px] font-semibold text-amber-300 uppercase tracking-wider mb-1">
                    {t.badge}
                  </div>
                  <div className="font-serif font-bold text-white text-sm mb-1">
                    {t.name}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {t.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Production Modules / Add-ons */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              04. Turnkey Production Add-Ons
            </label>
            <div className="space-y-2">
              {[
                {
                  label: 'Michelin-Inspired Banquet & Sommelier Pairings',
                  checked: includeCatering,
                  onChange: setIncludeCatering
                },
                {
                  label: 'Architectural Stagecraft, DMX Lighting & Line Array Sound',
                  checked: includeAV,
                  onChange: setIncludeAV
                },
                {
                  label: '360° Floral Canopy & Hanging Crystal Chandeliers',
                  checked: includeFloral,
                  onChange: setIncludeFloral
                },
                {
                  label: 'Headline Symphony Quartet / Live Showband Booking',
                  checked: includeEntertainment,
                  onChange: setIncludeEntertainment
                },
                {
                  label: 'Cinematic 4K Aftermovie & Licensed Drone Filming',
                  checked: includeFilm,
                  onChange: setIncludeFilm
                }
              ].map((addon, i) => (
                <label
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#0A1128] border border-[#1D3168] hover:border-slate-600 transition-colors cursor-pointer text-xs"
                >
                  <span className="text-slate-200">{addon.label}</span>
                  <input
                    type="checkbox"
                    checked={addon.checked}
                    onChange={(e) => addon.onChange(e.target.checked)}
                    className="w-4 h-4 rounded text-[#D4AF37] accent-[#D4AF37] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Dynamic Budget Summary */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <div className="bg-gradient-to-b from-[#0E1B38] to-[#0A1128] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="border-b border-[#1D3168] pb-4">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                Estimated Investment Range
              </span>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight flex items-baseline gap-2">
                <span className="text-amber-200">
                  ${estimation.minEstimate.toLocaleString()}
                </span>
                <span className="text-slate-500 text-xl font-sans font-normal">–</span>
                <span className="text-white">
                  ${estimation.maxEstimate.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Calculated for {guests} guests with {tier.toUpperCase()} styling tier.
              </p>
            </div>

            {/* Sub-breakdown */}
            <div className="space-y-2.5 text-xs">
              <span className="text-slate-400 uppercase tracking-wider font-semibold block text-[11px]">
                Estimated Allocation
              </span>

              <div className="flex justify-between text-slate-300">
                <span>Core Direction & Production</span>
                <span className="font-mono text-white">${estimation.breakdown.production.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>Guest Hospitality & Banquet</span>
                <span className="font-mono text-white">${estimation.breakdown.hospitality.toLocaleString()}</span>
              </div>

              {includeAV && (
                <div className="flex justify-between text-slate-300">
                  <span>AV, Rigging & Lighting</span>
                  <span className="font-mono text-white">${estimation.breakdown.stagingAV.toLocaleString()}</span>
                </div>
              )}

              {includeFloral && (
                <div className="flex justify-between text-slate-300">
                  <span>Botanical & Scenic Installations</span>
                  <span className="font-mono text-white">${estimation.breakdown.floralStyling.toLocaleString()}</span>
                </div>
              )}

              {includeEntertainment && (
                <div className="flex justify-between text-slate-300">
                  <span>Live Talent & Performers</span>
                  <span className="font-mono text-white">${estimation.breakdown.entertainment.toLocaleString()}</span>
                </div>
              )}

              {includeFilm && (
                <div className="flex justify-between text-slate-300">
                  <span>Drone & 4K Cinematography</span>
                  <span className="font-mono text-white">${estimation.breakdown.media.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Conversion CTA */}
            <div className="pt-2">
              <button
                onClick={handleApplyEstimate}
                className="w-full py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-xl shadow-lg hover:brightness-105 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Lock In Estimate & Inquire</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Guarantee note */}
            <div className="flex items-start gap-2.5 text-[11px] text-slate-400 pt-2 border-t border-[#1D3168]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                All estimates include dedicated day-of event directors, vendor insurance verification, and discreet VIP coordination.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
