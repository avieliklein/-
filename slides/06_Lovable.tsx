import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps, DemoSite } from '../types';
import { ExternalLink, ShoppingCart, User, Gift, Youtube, Mic, Lock } from 'lucide-react';

const demos: DemoSite[] = [
  { name: "Life Vibeliner", url: "https://life.vibeliner.com/", description: "אתר תדמית גנרטיבי", tech: "React + Tailwind", icon: User },
  { name: "Comforta Shop", url: "https://comforta.vibeliner.com/", description: "eCommerce חכם", tech: "Smart Recs", icon: ShoppingCart },
  { name: "POP Product", url: "https://pop.vibeliner.com/", description: "התאמה אישית", tech: "GenAI Images", icon: Gift },
  { name: "Tube Summarizer", url: "https://youtube.vibeliner.com/", description: "SaaS לסיכום וידאו", tech: "Gemini Pro", icon: Youtube },
  { name: "Podcast Studio", url: "https://pod.vibeliner.com/", description: "אולפן דיגיטלי", tech: "Audio Processing", icon: Mic },
];

export const LovableSlide: React.FC<SlideProps> = (props) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <SlideLayout {...props} title="Lovable Examples" subtitle="תוצרים אמיתיים שנבנו בפלטפורמה">
      
      {/* Intro Box - Simplified since we have a dedicated intro slide now */}
      <div className="mb-8 text-center max-w-4xl mx-auto">
        <p className="text-xl text-gray-300">
          כל האתרים למטה נבנו <span className="text-white font-bold">ללא כתיבת שורת קוד אחת ידנית</span>, 
          אלא באמצעות שיחה עם Lovable ושימוש בקומפוננטות React מוכנות.
        </p>
      </div>

      {/* Browser Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demos.map((demo, idx) => (
          <div 
            key={idx}
            className="group relative bg-[#1e1e2e] rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10 border border-white/5 hover:border-purple-500/30"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Realistic Browser Header */}
            <div className="bg-[#111116] px-4 py-3 flex items-center gap-3 border-b border-white/5">
              <div className="flex gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              
              {/* Address Bar */}
              <div className="flex-1 bg-[#000000] rounded-md px-3 py-1 text-[11px] font-mono text-gray-500 truncate flex items-center justify-center gap-2 border border-white/5 group-hover:border-white/10 transition-colors">
                <Lock size={8} className="text-green-500" />
                <span className="opacity-70">{demo.url.replace('https://', '')}</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-8 relative min-h-[220px] flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl transition-all duration-300 ${hoveredIndex === idx ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 scale-110' : 'bg-white/5 text-purple-300'}`}>
                    <demo.icon className="w-8 h-8" />
                  </div>
               </div>
               
               <h3 className="text-2xl font-bold mb-2 text-white">{demo.name}</h3>
               <p className="text-sm text-gray-400 mb-6 leading-relaxed">{demo.description}</p>
               
               <div className="mt-auto flex items-center justify-between">
                 <span className="px-2 py-1 rounded bg-white/5 text-[10px] text-gray-400 border border-white/5 uppercase tracking-wider font-bold">
                    {demo.tech}
                  </span>
                 <a 
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all duration-300"
                 >
                   <ExternalLink size={16} />
                 </a>
               </div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};