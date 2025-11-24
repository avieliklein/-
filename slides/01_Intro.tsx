import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SlideProps } from '../types';
import { ArrowLeft, Sparkles, Zap } from 'lucide-react';

export const IntroSlide: React.FC<SlideProps> = ({ isActive, onNext }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) {
      const ctx = gsap.context(() => {
        // Entrance sequence
        const tl = gsap.timeline();

        tl.from(".hero-title-line", {
          y: 120,
          opacity: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out"
        })
        .from(".hero-subtitle", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.5")
        .from(".hero-card", {
          y: 50,
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "back.out(1.7)"
        }, "-=0.3")
        .from(".cta-button", {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.7)"
        }, "-=0.2");

      }, containerRef);
      return () => ctx.revert();
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className="h-full flex flex-col items-center justify-center text-center relative z-10 p-6 overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-600/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse delay-700 pointer-events-none" />

      {/* Main Title Area */}
      <div className="mb-8 md:mb-12 relative w-full max-w-5xl flex flex-col items-center">
        {/* Adjusted background text size for mobile */}
        <div className="absolute -top-10 md:-top-20 left-1/2 -translate-x-1/2 opacity-20 text-[15vw] md:text-[200px] font-black text-white pointer-events-none select-none blur-sm whitespace-nowrap z-0">
          FUTURE
        </div>
        
        {/* Adjusted main title size for mobile */}
        <h1 className="text-5xl md:text-[7rem] font-black leading-[1.1] md:leading-[0.9] tracking-tighter mb-6 relative z-10">
          <span className="block hero-title-line text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-gray-400">
            מסע לעתיד
          </span>
          <span className="block hero-title-line text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 drop-shadow-2xl">
            בניית האתרים
          </span>
        </h1>

        <div className="hero-subtitle flex flex-wrap justify-center gap-3 md:gap-4 text-base md:text-xl text-gray-400 font-light tracking-wide mt-4 md:mt-8 relative z-10">
          <span className="flex items-center gap-2 bg-white/5 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            <Sparkles size={14} className="text-yellow-400" /> Gemini 3 Pro
          </span>
          <span className="flex items-center gap-2 bg-white/5 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            <Zap size={14} className="text-green-400" /> ChatGPT 5
          </span>
          <span className="flex items-center gap-2 bg-white/5 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            <Zap size={14} className="text-orange-400" /> n8n Automation
          </span>
        </div>
      </div>

      {/* Speaker Card */}
      <div className="hero-card mb-10 md:mb-16 p-1 rounded-2xl bg-gradient-to-r from-white/10 to-transparent backdrop-blur-md max-w-sm md:max-w-none relative z-20">
        <div className="bg-[#0f0518]/80 rounded-xl p-4 md:p-6 md:px-10 border border-white/10 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl md:text-2xl font-bold shadow-lg shadow-purple-500/30 shrink-0">
            AK
          </div>
          <div className="text-center md:text-right">
            <h3 className="text-xl md:text-2xl font-bold text-white">אביאלי קליין</h3>
            <p className="text-purple-300 font-mono text-sm md:text-base font-bold uppercase tracking-widest">BizDev @ Mark-it-ing</p>
            <p className="text-gray-400 text-xs mt-1 border-t border-white/10 pt-1">מיוחד עבור חדר המסחר של Fortrade</p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="relative z-50 pb-12">
        <button 
          onClick={onNext}
          className="cta-button group relative px-8 py-4 md:px-12 md:py-6 bg-white text-black hover:bg-purple-50 rounded-full font-black text-lg md:text-xl transition-all shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_70px_-10px_rgba(255,255,255,0.5)] flex items-center gap-4 hover:-translate-y-1 cursor-pointer"
        >
          <span>מתחילים בהמראה</span>
          <div className="w-6 h-6 md:w-8 md:h-8 bg-black text-white rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
            <ArrowLeft size={14} />
          </div>
        </button>
      </div>

    </div>
  );
};