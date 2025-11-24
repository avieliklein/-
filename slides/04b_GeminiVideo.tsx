import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { ExternalLink } from 'lucide-react';

export const GeminiVideoSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="Gemini In Action" 
      subtitle="צפו בקסם קורה: חלון קונטקסט ענק בפעולה"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg"
      logoLink="https://deepmind.google/models/gemini/"
    >
      <div className="flex flex-col items-center justify-center h-full pb-8">
        
        {/* Video Container with Glow Effect */}
        <div className="relative w-full max-w-5xl aspect-video rounded-2xl group">
          
          {/* Animated Glow Background */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          
          {/* Main Video Wrapper */}
          <div className="relative w-full h-full bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
             <iframe 
               width="100%" 
               height="100%" 
               src="https://www.youtube-nocookie.com/embed/98DcoXwGX6I?start=116&rel=0&modestbranding=1&playsinline=1" 
               title="Gemini 1.5 Pro Demo" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
               allowFullScreen
               className="w-full h-full"
             ></iframe>
          </div>
        </div>

        {/* Fallback / Context */}
        <div className="mt-6 text-center max-w-2xl mx-auto flex flex-col items-center gap-4">
          <p className="text-gray-400 text-lg">
            הדגמה חיה של Gemini 1.5 Pro מנתח כמויות אדירות של מידע (וידאו וקוד) בזמן אמת.
          </p>
          
          <a 
            href="https://www.youtube.com/watch?v=98DcoXwGX6I&t=116s" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm text-gray-300 hover:text-white transition-colors border border-white/5"
          >
            <ExternalLink size={16} />
            במידה והסרטון לא מתנגן, לחצו לצפייה ישירה
          </a>
        </div>

      </div>
    </SlideLayout>
  );
};