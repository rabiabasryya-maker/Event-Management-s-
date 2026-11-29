import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Pause, Play } from 'lucide-react';

export const HeroSlider: React.FC = () => {
  const { sliders, setActiveTab, setQuoteModalOpen } = useApp();
  const activeSlides = sliders.filter(s => s.isActive).sort((a, b) => a.order - b.order);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (activeSlides.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [activeSlides.length, isPaused]);

  if (activeSlides.length === 0) return null;

  const currentSlide = activeSlides[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <section 
      className="relative w-full min-h-[640px] lg:h-[780px] flex items-center overflow-hidden bg-[#0A1128]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Carousel"
    >
      {/* Background Slides */}
      {activeSlides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with Fallback */}
            <img
              src={slide.imageUrl}
              alt={slide.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transform transition-transform duration-10000 ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
            {/* Measured Scrim for WCAG AA text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128]/95 via-[#0A1128]/75 to-[#0A1128]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-[#0A1128]/30" />
          </div>
        );
      })}

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl space-y-6">
          
          {/* Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14244B]/80 border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{currentSlide.kicker || 'Luxury Event Atelier'}</span>
          </div>

          {/* Headline */}
          <h1 
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            {currentSlide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            {currentSlide.subtitle}
          </p>

          {/* Call-to-action actions */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                if (currentSlide.ctaPrimaryLink.startsWith('#')) {
                  const targetTab = currentSlide.ctaPrimaryLink.replace('#', '') as any;
                  if (['portfolio', 'services', 'contact', 'about'].includes(targetTab)) {
                    setActiveTab(targetTab);
                  } else {
                    setActiveTab('portfolio');
                  }
                } else {
                  setActiveTab('portfolio');
                }
              }}
              className="px-7 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0A1128] bg-gradient-to-r from-[#F6D67A] via-[#D4AF37] to-[#B89326] rounded-lg shadow-lg hover:shadow-xl hover:brightness-105 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>{currentSlide.ctaPrimaryText || 'Explore Works'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-7 py-3.5 text-xs uppercase tracking-widest font-semibold text-white bg-[#0E1B38]/90 border border-[#D4AF37]/50 rounded-lg hover:bg-[#14244B] hover:border-[#D4AF37] active:scale-98 transition-all backdrop-blur-sm cursor-pointer"
            >
              <span>{currentSlide.ctaSecondaryText || 'Request VIP Quote'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slider Controls & Progress (Bottom right on desktop) */}
      <div className="absolute bottom-8 right-4 sm:right-8 lg:right-12 z-30 flex items-center gap-4 bg-[#0A1128]/80 backdrop-blur-md px-5 py-3 rounded-xl border border-[#1D3168]">
        {/* Slide Counter */}
        <div className="text-xs font-mono text-slate-300">
          <span className="text-[#D4AF37] font-bold text-sm">
            0{currentIndex + 1}
          </span>
          <span className="mx-1.5 text-slate-500">/</span>
          <span className="text-slate-400">0{activeSlides.length}</span>
        </div>

        {/* Separator */}
        <div className="h-4 w-px bg-[#1D3168]" />

        {/* Dot Indicators */}
        <div className="flex items-center gap-1.5">
          {activeSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex ? 'w-6 bg-[#D4AF37]' : 'w-2 bg-slate-600 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* Play/Pause toggle */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
          className="text-slate-400 hover:text-white p-1"
          title={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        {/* Prev / Next arrows */}
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="p-1.5 rounded-md hover:bg-[#1D3168] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="p-1.5 rounded-md hover:bg-[#1D3168] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
