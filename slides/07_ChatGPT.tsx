
import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Zap, Brain, Rocket, Briefcase, Search, Terminal, Mic, Image as ImageIcon, Bot, Coffee, Sun, Sunset, TrendingUp, BarChart2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// דוגמאות לשימוש יומי - מותאם לסוחר (Trader)
const dailyWorkflow = [
  {
    time: "08:00",
    label: "תדרוך בוקר (Macro)",
    icon: Coffee,
    mode: "ChatGPT Auto",
    action: "סריקת שווקים ויומן כלכלי",
    desc: "אני מבקש: 'סכם לי את הלילה באסיה, וציין את 3 אירועי המאקרו הקריטיים להיום (החלטות ריבית, NFP) והשפעתם הצפויה על ה-USD'."
  },
  {
    time: "10:30",
    label: "ניתוח טכני (Technical)",
    icon: TrendingUp,
    mode: "Vision Mode (Image)",
    action: "זיהוי תבניות בגרף",
    desc: "מעלה צילום מסך של גרף EUR/USD ומבקש: 'זהה תבניות היפוך פוטנציאליות, סמן רמות תמיכה והתנגדות, והעריך את הסבירות לפריצה'."
  },
  {
    time: "14:00",
    label: "ניהול סיכונים (Risk)",
    icon: ShieldAlert,
    mode: "Data Analysis (Excel)",
    action: "ניתוח תיק ו-P&L",
    desc: "מעלה אקסל של העסקאות השבועיות ומבקש: 'נתח את יחס הסיכון/סיכוי שלי. באילו שעות ביום אני מפסיד הכי הרבה כסף?'"
  },
  {
    time: "16:00",
    label: "פתיחת ארה\"ב (US Session)",
    icon: BarChart2,
    mode: "Deep Research (Agent)",
    action: "מודיעין מניות",
    desc: "מבקש: 'אסוף את כל התחזיות של 5 הבנקים הגדולים (GS, JPM) לגבי דוחות Nvidia שמתפרסמים היום, כולל מחירי יעד'."
  }
];

export const ChatGPTSlide: React.FC<SlideProps> = (props) => {
  const [activeSection, setActiveSection] = useState<'daily' | 'tools'>('daily');
  const [selectedTime, setSelectedTime] = useState(0);

  return (
    <SlideLayout 
      {...props} 
      title="ChatGPT 5 & 5.1" 
      subtitle="האנליסט הצמוד החדש שלכם"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
      logoLink="https://openai.com/chatgpt"
    >
      <div className="flex justify-center mb-8 gap-4 mt-4">
        <button 
          onClick={() => setActiveSection('daily')}
          className={`px-4 md:px-6 py-2 rounded-full font-bold transition-all text-sm md:text-base ${activeSection === 'daily' ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
        >
          יום בחיי סוחר 📈
        </button>
        <button 
          onClick={() => setActiveSection('tools')}
          className={`px-4 md:px-6 py-2 rounded-full font-bold transition-all text-sm md:text-base ${activeSection === 'tools' ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
        >
          ארגז הכלים (Features) 🛠️
        </button>
      </div>

      <AnimatePresence mode="wait">
        
        {/* Section 1: Daily Workflow */}
        {activeSection === 'daily' && (
          <motion.div
             key="daily"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             className="h-full"
          >
             <div className="flex flex-col md:flex-row gap-8 items-start">
               {/* Timeline Navigation - Mobile Grid / Desktop Column */}
               <div className="grid grid-cols-2 md:flex md:flex-col gap-4 w-full md:w-1/4">
                 {dailyWorkflow.map((item, idx) => (
                   <button
                     key={idx}
                     onClick={() => setSelectedTime(idx)}
                     className={`flex-1 p-4 rounded-xl border transition-all text-right flex items-center gap-3 ${
                       selectedTime === idx 
                         ? 'bg-green-500/20 border-green-500 text-white scale-105 shadow-md' 
                         : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                     }`}
                   >
                     <div className={`p-2 rounded-full shrink-0 ${selectedTime === idx ? 'bg-green-500 text-black' : 'bg-white/10'}`}>
                        <item.icon size={18} />
                     </div>
                     <div className="min-w-0">
                       <span className="block text-xs opacity-70 font-mono truncate">{item.time}</span>
                       <span className="font-bold text-sm truncate block">{item.label}</span>
                     </div>
                   </button>
                 ))}
               </div>

               {/* Detail Card */}
               <div className="w-full md:w-3/4">
                 <div className="bg-[#1e1e2e] border border-green-500/30 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl min-h-[300px] md:h-[350px] flex flex-col justify-center">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-transparent" />
                    
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest border border-green-500/20">
                        {dailyWorkflow[selectedTime].mode}
                      </span>
                      <span className="text-gray-500 text-sm hidden md:inline">|</span>
                      <span className="text-gray-300 font-bold text-sm md:text-base">{dailyWorkflow[selectedTime].action}</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-black text-white mb-6 leading-tight">
                      "{dailyWorkflow[selectedTime].desc}"
                    </h3>

                    <div className="mt-auto flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span>חיסכון משוער בזמן: 30 דקות</span>
                    </div>
                 </div>
               </div>
             </div>
          </motion.div>
        )}

        {/* Section 2: Tools Grid */}
        {activeSection === 'tools' && (
          <motion.div
             key="tools"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-8"
          >
             {[
            { title: "Agent Mode", icon: Rocket, desc: "המהפכה הגדולה. גלישה, קוד וניתוח בתהליך אחד רציף מקצה לקצה." },
            { title: "Deep Research", icon: Search, desc: "הפקת דוחות מחקר מעמיקים עם מקורות, טבלאות וציטוטים." },
            { title: "Image Gen", icon: ImageIcon, desc: "יצירת הדמיות מוצר וויז'ואל שיווקי (DALL-E 3)." },
            { title: "Data Analysis", icon: Terminal, desc: "הרצת Python לניתוח קבצי אקסל, P&L ונתוני מסחר." },
            { title: "Voice Mode", icon: Mic, desc: "ניתוח וסינתזה של אודיו - מעולה לסיכום שיחות ועידה." },
            { title: "Canvas", icon: Briefcase, desc: "ממשק עבודה משותף לכתיבת אסטרטגיות וקוד לצד הצ'אט." },
          ].map((tool, idx) => (
            <div key={idx} className="flex gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl items-start hover:bg-white/10 hover:border-green-500/40 transition-all cursor-pointer group hover:-translate-y-1">
              <div className="bg-black/40 p-3 rounded-xl group-hover:text-green-400 transition-colors shrink-0">
                <tool.icon size={22} />
              </div>
              <div>
                <h4 className="font-bold text-base mb-2 text-white">{tool.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{tool.desc}</p>
              </div>
            </div>
          ))}
          </motion.div>
        )}

      </AnimatePresence>
    </SlideLayout>
  );
};
