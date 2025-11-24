import React, { useState, useEffect } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Search, FileText, Layers, Clock, Globe, BookOpen, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const useCases = [
  {
    title: "מודיעין עסקי (Competitive Intelligence)",
    desc: "אל תשאל 'מי המתחרים?'. בקש: 'תכין טבלת השוואה של עמלות, מינוף ובונוסים של 5 המתחרים הגדולים של Fortrade באירופה, מבוסס על מסמכי תנאי שימוש עדכניים'.",
    icon: Globe
  },
  {
    title: "רגולציה וציות (Compliance)",
    desc: "בקש: 'סכם את השינויים הרגולטוריים במסחר בקריפטו בבריטניה ב-6 החודשים האחרונים, וצטט את הסעיפים הרלוונטיים מתוך פרסומי ה-FCA'.",
    icon: BookOpen
  },
  {
    title: "סקירת מאקרו (Market Research)",
    desc: "בקש: 'נתח את מגמות האינפלציה בארה'ב ב-2024, כולל תחזיות של 3 הבנקים הגדולים, והצג את ההשפעה הצפויה על שוק המט'ח'.",
    icon: Layers
  }
];

export const DeepResearchSlide: React.FC<SlideProps> = (props) => {
  const [scanProgress, setScanProgress] = useState(0);
  const [sourcesFound, setSourcesFound] = useState(0);
  const [activeStage, setActiveStage] = useState(0); // 0: Idle, 1: Scanning, 2: Reading, 3: Writing

  // Animation Loop
  useEffect(() => {
    if (props.isActive) {
      const interval = setInterval(() => {
        setActiveStage(prev => {
          if (prev === 0) return 1;
          if (prev === 1) return 2;
          if (prev === 2) return 3;
          return 0;
        });
      }, 3000);

      // Fast counter for sources
      const sourceInterval = setInterval(() => {
        setSourcesFound(prev => (prev < 45 ? prev + 1 : 0));
        setScanProgress(prev => (prev < 100 ? prev + 2 : 0));
      }, 100);

      return () => {
        clearInterval(interval);
        clearInterval(sourceInterval);
      };
    }
  }, [props.isActive]);

  return (
    <SlideLayout 
      {...props} 
      title="Deep Research" 
      subtitle="החוקר הפרטי שלכם: מעמקים, לא רוחב"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
      logoLink="https://openai.com/index/introducing-chatgpt-deep-research/"
    >
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-6">
        
        {/* Left: The Concept & Use Cases */}
        <div className="lg:w-5/12 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-blue-900/20 to-green-900/20 p-6 rounded-2xl border border-blue-500/30">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <Search className="text-blue-400" /> ההבדל הגדול
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              חיפוש רגיל נותן לכם 10 קישורים ומשאיר אתכם לעבוד.
              <br/>
              <span className="text-white font-bold">Deep Research</span> מבצע את העבודה בשבילכם: הוא גולש, קורא, מצליב מידע, מסנן רעשים וכותב דו"ח מקיף עם מקורות.
            </p>
          </div>

          <div className="flex-1 space-y-4">
            <h4 className="text-gray-400 text-sm font-bold uppercase tracking-widest">מתי להשתמש? (Use Cases)</h4>
            {useCases.map((useCase, idx) => (
              <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-blue-500/20 rounded-lg text-blue-300 group-hover:scale-110 transition-transform">
                    <useCase.icon size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-base">{useCase.title}</h5>
                    <p className="text-xs md:text-sm text-gray-400 mt-1 leading-relaxed">
                      "{useCase.desc}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: The Simulation Console */}
        <div className="lg:w-7/12 bg-[#0d1117] rounded-2xl border border-white/10 relative overflow-hidden flex flex-col shadow-2xl">
          
          {/* Header Bar */}
          <div className="bg-[#161b22] px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono text-green-400">Deep Research Active</span>
            </div>
            <div className="text-xs text-gray-500 font-mono">Session ID: #DR-2025-X9</div>
          </div>

          {/* Main Visualization Area */}
          <div className="flex-1 p-8 relative flex items-center justify-center">
            
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />

            {/* Central Node (The Brain) */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 bg-green-600/20 rounded-full border-2 border-green-500 flex items-center justify-center relative z-20 shadow-[0_0_50px_rgba(34,197,94,0.3)]"
            >
              <FileText size={40} className="text-green-400" />
            </motion.div>

            {/* Orbiting Sources */}
            <AnimatePresence>
              {activeStage >= 1 && (
                <>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        rotate: 360,
                        x: Math.cos(i * 60 * (Math.PI / 180)) * 120,
                        y: Math.sin(i * 60 * (Math.PI / 180)) * 120
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="absolute w-12 h-12 bg-blue-500/10 border border-blue-400/50 rounded-lg flex items-center justify-center backdrop-blur-sm z-10"
                    >
                      <Globe size={20} className="text-blue-300" />
                      
                      {/* Scanning Beam */}
                      <motion.div 
                        className="absolute inset-0 bg-blue-400/20"
                        animate={{ height: ["0%", "100%"] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      />
                    </motion.div>
                  ))}
                  
                  {/* Connecting Lines */}
                  {[...Array(6)].map((_, i) => (
                     <motion.div
                        key={`line-${i}`}
                        className="absolute top-1/2 left-1/2 w-[120px] h-[1px] bg-gradient-to-r from-green-500 to-transparent origin-left z-0"
                        style={{ rotate: `${i * 60}deg` }}
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 0.5, width: 120 }}
                     />
                  ))}
                </>
              )}
            </AnimatePresence>

          </div>

          {/* Status Panel */}
          <div className="bg-[#161b22] border-t border-white/10 p-6">
             <div className="flex justify-between items-end mb-4">
                <div>
                   <h5 className="text-gray-300 text-sm font-bold mb-1">
                     {activeStage === 0 && "ממתין לפרומפט..."}
                     {activeStage === 1 && "סורק מקורות מידע (Browsing)..."}
                     {activeStage === 2 && "קורא ומחלץ נתונים (Reading)..."}
                     {activeStage === 3 && "כותב דו\"ח מסכם (Synthesizing)..."}
                   </h5>
                   <p className="text-xs text-gray-500 font-mono">
                     {activeStage > 0 && `Sources Analyzed: ${sourcesFound} | Threads: 8`}
                   </p>
                </div>
                <div className="text-right">
                   <span className="text-2xl font-bold text-white">{activeStage === 0 ? "0%" : `${scanProgress}%`}</span>
                </div>
             </div>

             {/* Progress Bar */}
             <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                  animate={{ width: activeStage === 0 ? "0%" : `${scanProgress}%` }}
                />
             </div>
             
             {/* Dynamic Log */}
             <div className="mt-4 h-24 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] to-transparent z-10 pointer-events-none" />
                <div className="space-y-2 font-mono text-xs text-gray-400">
                   <div className="flex items-center gap-2"><CheckCircle2 size={10} className="text-green-500"/> נמצא דוח רבעוני Fortrade Q4 2024</div>
                   <div className="flex items-center gap-2"><CheckCircle2 size={10} className="text-green-500"/> אותר מסמך מדיניות פרטיות מעודכן</div>
                   <div className="flex items-center gap-2"><CheckCircle2 size={10} className="text-green-500"/> הצלבת נתונים מול בלומברג...</div>
                   <div className="flex items-center gap-2"><CheckCircle2 size={10} className="text-green-500"/> זוהתה אי-התאמה בעמלות, מבצע בדיקה חוזרת...</div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </SlideLayout>
  );
};