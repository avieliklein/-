import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Monitor, ArrowLeft, Brain, Hammer, MessageSquare, Code2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const DualScreenSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="נוסחת המסך הכפול" 
      subtitle="הסוד של המקצוענים: הפרדת כוחות"
    >
      <div className="flex flex-col h-full mt-4 relative">
        
        {/* Intro */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <p className="text-xl text-gray-300">
            כדי לבנות "כל מה שאתם יכולים לדמיין", אי אפשר להסתמך על מודל אחד.
            <br />
            <span className="text-white font-bold">השיטה המנצחת:</span> עבודה במקביל עם שני מודלים על שני מסכים.
          </p>
        </div>

        {/* The Dual Setup Visualization */}
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-4 md:gap-12 flex-1 min-h-[400px]">
          
          {/* Screen 1: The Architect */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 bg-[#1e1e2e] border border-green-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(34,197,94,0.1)] relative flex flex-col"
          >
            <div className="absolute -top-4 -right-4 bg-green-600 text-white px-4 py-1 rounded-full font-bold shadow-lg flex items-center gap-2">
              <Monitor size={18} /> מסך 1
            </div>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3 text-green-400">
                <Brain size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">הארכיטקט</h3>
              <p className="text-sm text-gray-400">ChatGPT / Claude</p>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex-1 font-mono text-sm text-gray-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 left-0 bg-white/5 p-2 text-xs text-gray-500 flex items-center gap-2">
                 <MessageSquare size={12} /> Prompt Editor
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-green-400">User:</p>
                <p>"אני רוצה לבנות מערכת CRM. תכין לי <span className="text-yellow-400 font-bold">פרומפט טכני מדויק</span> עבור Lovable שכולל דרישות ל-Tailwind, React וניהול State..."</p>
                <div className="h-px bg-white/10 my-4" />
                <p className="text-green-400">AI:</p>
                <p>"אין בעיה. הנה הפרומפט המושלם להעתיק..."</p>
              </div>
            </div>
          </motion.div>

          {/* The Flow Animation */}
          <div className="flex flex-col justify-center items-center gap-2 text-gray-500">
            <motion.div 
              animate={{ x: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowLeft size={48} className="text-purple-400 hidden md:block" />
              <ArrowLeft size={32} className="text-purple-400 md:hidden rotate-[-90deg]" />
            </motion.div>
            <span className="text-xs font-bold uppercase tracking-widest text-purple-300 bg-purple-900/30 px-2 py-1 rounded">Copy & Paste</span>
          </div>

          {/* Screen 2: The Builder */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 bg-[#1e1e2e] border border-orange-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(249,115,22,0.1)] relative flex flex-col"
          >
             <div className="absolute -top-4 -left-4 bg-orange-600 text-white px-4 py-1 rounded-full font-bold shadow-lg flex items-center gap-2">
              <Monitor size={18} /> מסך 2
            </div>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-3 text-orange-400">
                <Hammer size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">הקבלן</h3>
              <p className="text-sm text-gray-400">Lovable / Gemini</p>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex-1 relative overflow-hidden">
               <div className="absolute top-0 right-0 left-0 bg-white/5 p-2 text-xs text-gray-500 flex items-center gap-2">
                 <Code2 size={12} /> Live Preview
              </div>
              <div className="mt-8 flex items-center justify-center h-full">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                  className="bg-white text-black p-4 rounded-lg shadow-xl w-3/4 text-center"
                >
                  <div className="flex justify-between items-center mb-2 border-b pb-2">
                    <span className="font-bold">CRM Dashboard</span>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Insight */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 bg-gradient-to-r from-purple-900/40 to-blue-900/40 p-4 rounded-xl border border-white/10 flex items-center justify-center gap-4 text-center md:text-right"
        >
          <Sparkles className="text-yellow-400 shrink-0" />
          <p className="text-lg text-gray-200">
            <span className="font-bold text-white">למה זה עובד?</span> מודל אחד (הארכיטקט) יודע לדבר "שפת מכונה" טוב יותר מאיתנו. 
            הוא מתרגם את החלום שלנו להוראות טכניות שהמודל השני (הקבלן) מבין בצורה מושלמת.
          </p>
        </motion.div>

      </div>
    </SlideLayout>
  );
};