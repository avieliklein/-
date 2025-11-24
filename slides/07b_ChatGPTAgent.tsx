import React, { useState, useEffect } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Bot, Globe, Terminal, FileText, CheckCircle2, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const agentSteps = [
  { 
    status: 'done', 
    text: "הבנת המשימה: 'חקור את אסטרטגיית התמחור של המתחרה X והשווה ל-Fortrade'", 
    icon: Bot,
    color: "text-green-400"
  },
  { 
    status: 'done', 
    text: "גלישה לאתר המתחרה (Browsing)...", 
    icon: Globe,
    color: "text-blue-400"
  },
  { 
    status: 'error', 
    text: "שגיאה: חוסם פרסומות מנע גישה. מנסה מקור חלופי (Google Cache)...", 
    icon: AlertCircle,
    color: "text-yellow-400"
  },
  { 
    status: 'done', 
    text: "חילוץ נתונים: נמצאה טבלת מחירים (Spread, Leverage, Fees)", 
    icon: FileText,
    color: "text-purple-400"
  },
  { 
    status: 'active', 
    text: "ניתוח Python: השוואת עמלות מול הדאטה-בייס שלנו...", 
    icon: Terminal,
    color: "text-orange-400"
  },
  { 
    status: 'pending', 
    text: "יצירת דוח PDF מסכם למייל", 
    icon: CheckCircle2,
    color: "text-gray-500"
  }
];

export const ChatGPTAgentSlide: React.FC<SlideProps> = (props) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Simulation loop effect
  useEffect(() => {
    if (props.isActive) {
      const interval = setInterval(() => {
        setActiveStepIndex((prev) => (prev < 5 ? prev + 1 : 0));
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [props.isActive]);

  return (
    <SlideLayout 
      {...props} 
      title="ChatGPT Agent Mode" 
      subtitle="מצ'אטבוט לקולגה אוטונומי"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
      logoLink="https://openai.com/index/introducing-chatgpt-agent/"
    >
      <div className="flex flex-col lg:flex-row gap-8 mt-6 h-full">
        
        {/* Left Side: The "What" & Capabilities */}
        <div className="lg:w-1/2 space-y-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4 text-green-400 flex items-center gap-2">
              <Bot className="animate-pulse" /> מה זה בעצם?
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              עד היום היינו צריכים "להחזיק את היד" של הצ'אט: תעשה X, עכשיו תעשה Y.
              <br/><br/>
              <span className="font-bold text-white">Agent Mode</span> הוא <span className="text-green-300 font-bold">אוטונומי</span>. 
              אתם נותנים לו יעד ("תשיג לי לידים מכנס X"), והוא לבד מפרק את המשימה, משתמש בכלים (דפדפן, קוד), מתקן שגיאות ומגיש תוצר מוגמר.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-900/20 p-4 rounded-xl border border-blue-500/20">
              <Globe className="text-blue-400 mb-2" />
              <h4 className="font-bold text-white">גלישה עמוקה</h4>
              <p className="text-sm text-gray-400">לא רק קריאה, אלא יכולת ללחוץ על כפתורים ולמלא טפסים.</p>
            </div>
            <div className="bg-orange-900/20 p-4 rounded-xl border border-orange-500/20">
              <Terminal className="text-orange-400 mb-2" />
              <h4 className="font-bold text-white">הרצת קוד</h4>
              <p className="text-sm text-gray-400">ניתוח אקסלים, יצירת גרפים ועיבוד נתונים בזמן אמת.</p>
            </div>
          </div>
        </div>

        {/* Right Side: The "Brain" Simulation */}
        <div className="lg:w-1/2 bg-[#1e1e2e] rounded-2xl p-6 border border-green-500/30 shadow-2xl relative overflow-hidden flex flex-col">
          <div className="absolute top-0 left-0 right-0 bg-[#111] p-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs font-mono text-gray-400">Agent Thought Process (v5.1)</span>
          </div>

          <div className="mt-8 space-y-4 overflow-y-auto custom-scrollbar flex-1 p-2">
            {agentSteps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              const isPast = idx < activeStepIndex;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0.5, x: -10 }}
                  animate={{ 
                    opacity: isPast || isActive ? 1 : 0.3, 
                    x: 0,
                    scale: isActive ? 1.02 : 1
                  }}
                  className={`flex items-start gap-4 p-3 rounded-lg border transition-all ${
                    isActive 
                      ? 'bg-white/10 border-green-500/50 shadow-lg' 
                      : 'border-transparent'
                  }`}
                >
                  <div className={`mt-1 ${step.color}`}>
                    {isActive ? <Loader2 className="animate-spin w-5 h-5" /> : <step.icon size={20} />}
                  </div>
                  <div className="flex-1">
                    <p className={`font-mono text-sm ${isActive ? 'text-white font-bold' : 'text-gray-400'}`}>
                      {step.text}
                    </p>
                    {isActive && (
                      <span className="text-[10px] text-green-400 uppercase tracking-widest mt-1 block animate-pulse">
                        Processing...
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
             <div className="bg-green-600 w-8 h-8 rounded-full flex items-center justify-center animate-bounce">
               <ArrowLeft size={16} className="text-white rotate-180" />
             </div>
             <p className="text-sm text-gray-300">
               <span className="font-bold">הערך העסקי:</span> מחליף שעתיים של עבודת ג'וניור ב-2 דקות.
             </p>
          </div>
        </div>

      </div>
    </SlideLayout>
  );
};