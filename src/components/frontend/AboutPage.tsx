import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Award, Shield, Target, Compass, Users, CheckCircle, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, team, setActiveTab, setQuoteModalOpen } = useApp();

  return (
    <div className="py-12 sm:py-16 space-y-24">
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14244B] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Our Story & Craft</span>
        </div>
        <h1 
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          Fourteen Years of Transforming Spaces Into Living Legends
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {settings.history}
        </p>
      </section>

      {/* 2. Visual Storytelling & Heritage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden border border-[#1D3168] shadow-2xl relative">
              <img
                src="/src/assets/images/hero_luxury_concert_1793463368876.jpg"
                alt="Festive Luxe Concert & Symphony Production"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0A1128]/90 backdrop-blur-sm border border-[#1D3168]">
                <span className="font-serif font-bold text-white text-sm block">A Heritage of Flawless Delivery</span>
                <span className="text-xs text-[#D4AF37]">From royal marquees to international philharmonic stagecraft</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              The Architecture of High Occasion
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Founded in 2012 by Julian Montgomery-Hayes, Festive Luxe was established upon a singular thesis: extraordinary events require both uncompromising architectural discipline and theatrical wonder.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Over the last fourteen years, our teams have produced celebrations in English country estates, historic Parisian salons, desert pavilions in Dubai, and iconic Manhattan rooftops. Regardless of geography, our standard of production remains sovereign.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1D3168]">
              <div>
                <span className="font-mono text-2xl font-bold text-[#D4AF37]">520+</span>
                <p className="text-xs text-slate-300 font-medium">Productions Executed</p>
              </div>
              <div>
                <span className="font-mono text-2xl font-bold text-[#D4AF37]">100%</span>
                <p className="text-xs text-slate-300 font-medium">On-Time Execution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#14244B] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Our Mission
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {settings.mission}
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2 border-t border-[#1D3168]">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Zero template replication: each plan is drawn anew</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Transparent investment governance and fee schedules</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Unwavering commitment to acoustic and floral excellence</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-[#0E1B38] border border-[#1D3168] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#14244B] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Our Vision
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {settings.vision}
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2 border-t border-[#1D3168]">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Pioneering zero-waste sustainable luxury event practices</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Global footprint with localized artisanal craftsmanship</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Cultivating the next generation of spatial designers</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Leadership & Production Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
            <Users className="w-3.5 h-3.5" />
            <span>The Curators</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Meet Our Executive Production Directors
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our multidisciplinary leaders bring decades of expertise in architecture, floral artistry, lighting engineering, and royal protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl overflow-hidden bg-[#0E1B38] border border-[#1D3168] hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B38] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#D4AF37] block">
                    {member.yearsExp} Years Experience
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white">
                    {member.name}
                  </h4>
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-amber-300 mb-2">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1D3168] flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate">{member.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Company Achievements & Accolades */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0E1B38] border border-[#1D3168] rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>Industry Honors</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Company Accolades & Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-[#0A1128] border border-[#1D3168] space-y-2">
              <span className="font-mono text-xs text-[#D4AF37] font-bold">2025</span>
              <h5 className="font-serif font-bold text-white text-base">Global Event Producer of the Year</h5>
              <p className="text-xs text-slate-400">Conferred by the International Luxury Event Guild for the Kensington Royal Marquee execution.</p>
            </div>

            <div className="p-5 rounded-xl bg-[#0A1128] border border-[#1D3168] space-y-2">
              <span className="font-mono text-xs text-[#D4AF37] font-bold">2024</span>
              <h5 className="font-serif font-bold text-white text-base">Excellence in Corporate Stagecraft</h5>
              <p className="text-xs text-slate-400">Recognized for innovative geometric LED integration and acoustic calibration at the Geneva Summit.</p>
            </div>

            <div className="p-5 rounded-xl bg-[#0A1128] border border-[#1D3168] space-y-2">
              <span className="font-mono text-xs text-[#D4AF37] font-bold">2022</span>
              <h5 className="font-serif font-bold text-white text-base">Master of Floral Architecture</h5>
              <p className="text-xs text-slate-400">Awarded to Elena Rostova by the European Floral Guild for suspended ceiling botanical designs.</p>
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] to-[#D4AF37] rounded-xl shadow-lg hover:brightness-105 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Work With Our Curators</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
