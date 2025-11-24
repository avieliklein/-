import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SlideProps } from '../types';

interface SlideLayoutProps extends SlideProps {
  title: string;
  children: React.ReactNode;
  subtitle?: string;
  logoUrl?: string;
  logoLink?: string;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({ 
  isActive, 
  title, 
  subtitle, 
  children,
  logoUrl,
  logoLink
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) {
      const ctx = gsap.context(() => {
        gsap.fromTo(containerRef.current, 
          { opacity: 0, scale: 0.98 }, 
          { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
        );
        gsap.fromTo(titleRef.current,
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: "back.out(1.7)" }
        );
        gsap.fromTo(contentRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.4, ease: "power2.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    }
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col p-6 md:p-16 overflow-y-auto custom-scrollbar">
      <header className="mb-8 flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
        <div>
          <h1 ref={titleRef} className="text-3xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-pink-300 drop-shadow-lg leading-tight">
            {title}
          </h1>
          {subtitle && <p className="text-base md:text-xl text-gray-300 mt-2">{subtitle}</p>}
        </div>
        {logoUrl && (
          <a 
            href={logoLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="ml-4 p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/20 transition-all hover:scale-105"
          >
            <img src={logoUrl} alt="Tool Logo" className="h-8 md:h-12 w-auto object-contain" />
          </a>
        )}
      </header>
      {/* Added pb-24 to ensure content isn't hidden by the fixed footer navigation */}
      <div ref={contentRef} className="flex-1 relative pb-24">
        {children}
      </div>
    </div>
  );
};