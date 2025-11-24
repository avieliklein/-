import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Map, Baby, BrainCircuit, Hammer, GraduationCap, Copy, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const learningSteps = [
  {
    id: 1,
    title: "מיפוי הטריטוריה (Syllabus)",
    icon: Map,
    desc: "לפני שצוללים, מבינים את המפה. מבקשים מה-AI לבנות תוכנית לימודים מסודרת.",
    prompt: "אני רוצה ללמוד את נושא [הנושא, למשל: ניתוח טכני / React]. בנה לי סילבוס לימודים מדורג ל-4 שבועות, שייקח אותי מרמת מתחיל לרמת מומחה, כולל נושאי חובה וטעויות נפוצות."
  },
  {
    id: 2,
    title: "הפשטה קיצונית (ELI5)",
    icon: Baby,
    desc: "לומדים את המושגים המורכבים ביותר בשפה פשוטה כדי לבנות בסיס חזק.",
    prompt: "הסבר לי את המושג [מושג מתוך הסילבוס] כאילו אני בן 10. השתמש באנלוגיות מעולם ה-[תחום אהוב עליך, למשל: כדורגל / בישול] כדי שאבין את העקרון הלוגי."
  },
  {
    id: 3,
    title: "המודל הסוקרטי (Interrogation)",
    icon: BrainCircuit,
    desc: "לא רק קוראים, אלא נבחנים. נותנים ל-AI לאתגר את ההבנה שלנו.",
    prompt: "עכשיו אני רוצה שתבחן אותי. שאל אותי 5 שאלות קשות על החומר שלמדנו. אל תגלה לי את התשובות, אלא תן לי לענות ותקן אותי אם טעיתי."
  },
  {
    id: 4,
    title: "יישום פרקטי (Project Based)",
    icon: Hammer,
    desc: "ידע ללא עשייה לא שווה כלום. מבקשים תרגיל מעשי.",
    prompt: "תן לי רעיון לפרויקט מעשי או תרגיל שאני יכול לבצע עכשיו כדי ליישם את מה שלמדתי. תן לי הוראות צעד-אחר-צעד לביצוע."
  },
  {
    id: 5,
    title: "טכניקת פיינמן (Teach Back)",
    icon: GraduationCap,
    desc: "המבחן האולטימטיבי: מלמדים את ה-AI חזרה.",
    prompt: "אני אכתוב לך עכשיו סיכום של מה שהבנתי על הנושא. אני רוצה שתנתח את ההסבר שלי, תצביע על אי דיוקים, ותגיד לי איזה חלקים בהסבר שלי היו חסרים."
  }
];

export const LearningMethodSlide: React.FC<SlideProps> = (props) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <SlideLayout 
      {...props} 
      title="שיטת המאסטר: ללמוד הכל עם AI" 
      subtitle="הפכו למקצוענים בכל תחום ב-5 שלבים פשוטים"
    >
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-4">
        
        {/* Left Side: The Steps Navigation */}
        <div className="lg:w-1/3 flex flex-col gap-3 relative">
          {/* Connecting Line */}
          <div className="absolute top-8 bottom-8 right-8 w-1 bg-white/10 hidden lg:block rounded-full" />
          
          {learningSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`group relative p-4 rounded-xl text-right transition-all duration-300 flex items-center justify-between border ${
                activeStep === idx 
                  ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-500 shadow-lg translate-x-0' 
                  : 'bg-white/5 border-transparent hover:bg-white/10 hover:translate-x-1'
              }`}
            >
              <div className="flex items-center gap-4 z-10">
                <div className={`p-3 rounded-lg ${activeStep === idx ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-400'}`}>
                  <step.icon size={20} />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block mb-0.5">שלב {idx + 1}</span>
                  <span className={`font-bold ${activeStep === idx ? 'text-white' : 'text-gray-300'}`}>{step.title}</span>
                </div>
              </div>
              
              {activeStep === idx && (
                <ChevronLeft className="text-purple-400 animate-pulse hidden lg:block bg-[#0f0518]" />
              )}
            </button>
          ))}
        </div>

        {/* Right Side: The Dynamic Content & Prompt */}
        <div className="lg:w-2/3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full bg-[#1e1e2e] border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden flex flex-col"
            >
              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500" />
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />

              <div className="mb-8 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                   <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-bold border border-purple-500/20">
                     שלב {activeStep + 1} / 5
                   </span>
                   <h2 className="text-3xl font-bold text-white">{learningSteps[activeStep].title}</h2>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed font-light">
                  {learningSteps[activeStep].desc}
                </p>
              </div>

              {/* The Prompt Box */}
              <div className="mt-auto relative group z-10">
                <div className="absolute -top-3 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  הפרומפט להעתקה
                </div>
                <div className="bg-black/50 border border-white/10 rounded-xl p-6 font-mono text-sm md:text-base text-blue-200 leading-loose relative shadow-inner">
                  <p>
                    {learningSteps[activeStep].prompt}
                  </p>
                  
                  {/* Fake Copy Button */}
                  <button className="absolute bottom-4 left-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg text-gray-400 hover:text-white transition-colors" title="העתק פרומפט">
                    <Copy size={18} />
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </SlideLayout>
  );
};