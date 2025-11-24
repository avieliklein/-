import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Mail, Brain, Send, Play, RefreshCw, Facebook, Database, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Story Steps: Marketing Use Case ---
const steps = [
  {
    id: 1,
    title: "Lead Capture",
    subtitle: "מודעת פייסבוק",
    icon: Facebook,
    color: "bg-blue-600",
    shadow: "shadow-blue-600/50"
  },
  {
    id: 2,
    title: "AI Qualifier",
    subtitle: "סינון וניקוד ליד",
    icon: Brain,
    color: "bg-purple-500",
    shadow: "shadow-purple-500/50"
  },
  {
    id: 3,
    title: "Action",
    subtitle: "CRM + WhatsApp",
    icon: MessageCircle,
    color: "bg-green-500",
    shadow: "shadow-green-500/50"
  }
];

// --- Business Logs ---
const logs = [
  { step: 1, text: "📥 נכנס ליד חדש מקמפיין 'חורף 2025'..." },
  { step: 1, text: "👤 שם: דניאל כהן | טלפון: 050-XXX..." },
  { step: 2, text: "🤖 ה-AI מנתח את תשובות הליד..." },
  { step: 2, text: "⭐ ציון איכות: 9/10 (לקוח חם!)" },
  { step: 3, text: "💾 נשמר אוטומטית ב-Salesforce." },
  { step: 3, text: "💬 נשלחה הודעת וואטסאפ אישית לדניאל." },
  { step: 3, text: "✨ איש המכירות קיבל התראה לטיפול." }
];

export const AdvancedSlide: React.FC<SlideProps> = (props) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0); 
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);

  const startSimulation = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setActiveStep(0);
    setVisibleLogs([]);

    let delay = 0;

    // Step 1
    setTimeout(() => setActiveStep(1), delay += 500);
    setTimeout(() => addLog(0), delay += 800);
    setTimeout(() => addLog(1), delay += 1200);

    // Travel
    setTimeout(() => {}, delay += 1000); 

    // Step 2
    setTimeout(() => setActiveStep(2), delay += 500);
    setTimeout(() => addLog(2), delay += 800);
    setTimeout(() => addLog(3), delay += 1500);

    // Travel
    setTimeout(() => {}, delay += 1000);

    // Step 3
    setTimeout(() => setActiveStep(3), delay += 500);
    setTimeout(() => addLog(4), delay += 800);
    setTimeout(() => addLog(5), delay += 1200);
    setTimeout(() => addLog(6), delay += 1200);

    setTimeout(() => setIsPlaying(false), delay += 2000);
  };

  const addLog = (index: number) => {
    setVisibleLogs(prev => [...prev, logs[index].text]);
  };

  return (
    <SlideLayout 
      {...props} 
      title="אוטומציות חכמות עם n8n" 
      subtitle="דוגמה חיה: הופכים ליד למכירה באוטומט"
      // שימוש בלוגו הרשמי מ-GitHub (ריבוע כתום) שנראה מעולה וברור על רקע כהה
      logoUrl="https://avatars.githubusercontent.com/u/45480453?s=200&v=4"
      logoLink="https://n8n.io/"
    >
      <div className="flex flex-col h-full mt-4 md:mt-8 relative">
        
        {/* Scenario Description */}
        <div className="text-center mb-6 md:mb-8 max-w-3xl mx-auto bg-white/5 p-3 md:p-4 rounded-2xl border border-white/10">
          <p className="text-sm md:text-lg text-gray-300 font-light">
             <span className="font-bold text-orange-400">התרחיש:</span> ליד משאיר פרטים בפייסבוק ב-2 בלילה. 
             במקום לחכות לבוקר, n8n מזהה שהוא "לקוח חם", שומר אותו ב-CRM ושולח לו וואטסאפ אישי מיד.
          </p>
        </div>

        {/* Visual Storyline - Responsive: Vertical on Mobile, Horizontal on Desktop */}
        <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-20 relative py-4 md:py-8 flex-1 gap-8 md:gap-0">
          
          {/* Connecting Line Base - Desktop (Horizontal) */}
          <div className="hidden md:block absolute top-1/2 left-10 right-10 h-3 bg-[#2a2a3e] rounded-full -translate-y-1/2 z-0 shadow-inner" />
          
          {/* Connecting Line Base - Mobile (Vertical) */}
          <div className="md:hidden absolute left-1/2 top-4 bottom-4 w-3 bg-[#2a2a3e] rounded-full -translate-x-1/2 z-0 shadow-inner" />
          
          {/* Animated Beam - Desktop */}
          <motion.div 
             className="hidden md:block absolute top-1/2 left-10 h-3 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 rounded-full -translate-y-1/2 z-0 shadow-[0_0_20px_#f97316]"
             initial={{ width: "0%" }}
             animate={{ width: activeStep === 0 ? "0%" : activeStep === 1 ? "15%" : activeStep === 2 ? "50%" : "100%" }}
             transition={{ duration: 1, ease: "easeInOut" }}
          />

           {/* Animated Beam - Mobile */}
           <motion.div 
             className="md:hidden absolute left-1/2 top-4 w-3 bg-gradient-to-b from-orange-500 via-yellow-400 to-orange-500 rounded-full -translate-x-1/2 z-0 shadow-[0_0_20px_#f97316]"
             initial={{ height: "0%" }}
             animate={{ height: activeStep === 0 ? "0%" : activeStep === 1 ? "15%" : activeStep === 2 ? "50%" : "100%" }}
             transition={{ duration: 1, ease: "easeInOut" }}
          />

          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-row md:flex-col items-center gap-4 md:gap-0 w-full md:w-auto bg-[#0f0518] md:bg-transparent p-2 md:p-0 rounded-xl border md:border-none border-white/5 md:justify-center">
              <motion.div 
                className={`w-16 h-16 md:w-28 md:h-28 rounded-2xl flex items-center justify-center border-4 transition-all duration-500 relative shrink-0 ${
                  activeStep >= step.id 
                    ? `${step.color} border-white shadow-[0_0_50px_rgba(255,255,255,0.4)] md:scale-110` 
                    : 'bg-[#1a1a2e] border-white/10 text-gray-600'
                }`}
              >
                <step.icon size={24} className={`md:w-9 md:h-9 ${activeStep >= step.id ? 'text-white' : 'text-gray-600'}`} />
                
                {/* Badge for active step */}
                {activeStep === step.id && (
                  <motion.div 
                    layoutId="active-badge"
                    className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-4 h-4 md:w-6 md:h-6 bg-white rounded-full flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full animate-ping" />
                  </motion.div>
                )}
              </motion.div>
              
              <div className={`text-left md:text-center transition-opacity duration-500 ${activeStep >= step.id ? 'opacity-100' : 'opacity-40'}`}>
                 <h3 className="text-base md:text-lg font-bold text-white mb-0 md:mb-1">{step.title}</h3>
                 <p className="text-xs text-orange-300 uppercase tracking-widest font-bold">{step.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls & Logs Area */}
        <div className="mt-6 md:mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-end">
           
           {/* Control Button */}
           <div className="flex justify-center md:justify-start order-2 md:order-1">
             <button 
               onClick={startSimulation}
               disabled={isPlaying}
               className={`group relative px-6 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-lg md:text-xl flex items-center gap-4 transition-all w-full md:w-auto justify-center ${
                 isPlaying ? 'bg-gray-700 cursor-not-allowed opacity-50' : 'bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:scale-105 shadow-[0_0_40px_rgba(249,115,22,0.4)]'
               }`}
             >
                {isPlaying ? <RefreshCw className="animate-spin" /> : <Play fill="currentColor" />}
                {isPlaying ? "מעבד נתונים..." : "הפעל תרחיש ליד"}
             </button>
           </div>

           {/* Live Business Log */}
           <div className="order-1 md:order-2 bg-[#111] rounded-2xl border border-white/10 p-4 md:p-6 min-h-[180px] md:min-h-[220px] relative overflow-hidden shadow-2xl flex flex-col">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-3">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                 <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Live Automation Logs</span>
                 <Database size={14} className="ml-auto text-gray-600" />
              </div>
              
              <div className="space-y-3 font-mono text-xs md:text-sm overflow-y-auto custom-scrollbar flex-1 flex flex-col-reverse">
                 <AnimatePresence>
                   {visibleLogs.map((log, i) => (
                     <motion.div 
                       key={i}
                       initial={{ opacity: 0, x: -20, height: 0 }}
                       animate={{ opacity: 1, x: 0, height: "auto" }}
                       className="flex items-start gap-3 text-gray-300 border-l-2 border-white/10 pl-3 py-1"
                     >
                        <span className="text-orange-500/50 text-[10px] mt-1 shrink-0">{(new Date()).toLocaleTimeString().slice(0,5)}</span>
                        <span>{log}</span>
                     </motion.div>
                   ))}
                   {visibleLogs.length === 0 && !isPlaying && (
                     <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-2 opacity-50">
                       <Play size={30} />
                       <span className="italic text-center">המערכת בהמתנה לטריגר...</span>
                     </div>
                   )}
                 </AnimatePresence>
              </div>
           </div>

        </div>

      </div>
    </SlideLayout>
  );
};