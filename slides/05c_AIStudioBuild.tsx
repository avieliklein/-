
import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Terminal, Copy, Check, Cpu, Sparkles, Zap, BrainCircuit, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

// פרומפט משודרג: מערכת סידור עבודה ומשמרות לצוות
const fortradePrompt = `**Role:** Senior React Developer & UX Architect.
**Task:** Build "Fortrade Roster" - A Shift Management App for the Trading Floor.
**Tech:** React 19, Tailwind CSS, Lucide Icons.
**Language:** HEBREW (RTL) Only.

**Core Features (Logic):**
1. **Weekly Schedule Grid:**
   - Columns: Sunday (ראשון) to Friday (שישי).
   - Rows: Morning Shift (07:00-15:00), US Session (14:00-23:00).
   
2. **Interactive Assignment:**
   - Sidebar with Trader List (Mock names: "עידן", "נועה", "עמית", "רון").
   - Click a slot in the grid to cycle through available traders.
   - "Admin Mode" toggle to lock/unlock editing.

3. **Visual Indicators:**
   - "US Session" slots should have a Gold Glow (#F59E0B).
   - "Missing Staff" alert if a slot is empty.
   - Current Day highlight.

**UI/UX Design (Dark & Clean):**
- Background: Deep Dark Blue (#0f172a).
- Cards: Glassmorphic styling for shift blocks.
- Typography: Clean Heebo font, easy to read.

**Output:** A single, executable 'ShiftScheduler.tsx' file. Fully functional state with 'useState'.`;

export const AIStudioBuildSlide: React.FC<SlideProps> = (props) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(fortradePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SlideLayout 
      {...props} 
      title="AI Studio: Build Mode" 
      subtitle="בונים כלי ניהול: סידור עבודה חכם לצוות"
      logoUrl="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg"
      logoLink="https://aistudio.google.com/"
    >
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-4 relative z-10">
        
        {/* Background Decor */}
        <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        {/* Left Side: The "Secret Sauce" Cards */}
        <div className="lg:w-4/12 flex flex-col gap-5 justify-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-500/30 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-400/50 transition-colors"
          >
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
              <BrainCircuit size={80} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Cpu className="text-blue-400" /> תכנון לוגי (Logic)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              במקום להתעסק בפיקסלים, אנחנו מבקשים מה-AI להבין את הלוגיקה: 
              "משמרת ארה"ב חייבת להיות מאוישת", "אסור שסוחר יעבוד כפול". ה-Gemini 3 מבין את החוקים ובונים את הממשק סביבם.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-400/50 transition-colors"
          >
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
              <Sparkles size={80} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Zap className="text-purple-400" /> חווית משתמש (UX)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              אנחנו דורשים ממשק נקי וברור (Clean UI). הלו"ז צריך להיות קריא בשנייה אחת, 
              עם צבעים ברורים שמבדילים בין משמרת בוקר למשמרת ערב, ותמיכה מלאה בעברית.
            </p>
          </motion.div>
        </div>

        {/* Right Side: The Master Prompt Editor */}
        <div className="lg:w-8/12 relative group">
          
          {/* Glowing Border Animation */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>

          <div className="relative h-full bg-[#0d1117] rounded-xl border border-white/10 flex flex-col shadow-2xl overflow-hidden">
            
            {/* Editor Header */}
            <div className="bg-[#161b22] px-4 py-3 border-b border-white/5 flex justify-between items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 bg-black/30 px-3 py-1 rounded-full border border-white/5">
                <Code2 size={12} className="text-blue-400" />
                <span>shift_scheduler_prompt.md</span>
              </div>
              <div className="text-xs text-blue-400 font-bold uppercase tracking-wider animate-pulse">
                Gemini 3 Optimized
              </div>
            </div>

            {/* Code Content */}
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar font-mono text-sm leading-loose relative">
              {/* Line Numbers Background */}
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-white/5 border-r border-white/5 flex flex-col items-end pr-3 pt-6 text-gray-600 select-none text-xs leading-loose font-mono">
                {Array.from({length: 20}).map((_, i) => <div key={i}>{i + 1}</div>)}
              </div>

              <div className="pl-10 text-gray-300">
                {fortradePrompt.split('\n').map((line, i) => (
                  <div key={i} className={`${line.startsWith('**') ? 'text-blue-300 font-bold mt-4' : line.startsWith('-') ? 'text-green-300' : 'text-gray-300'}`}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="p-4 bg-[#161b22] border-t border-white/10 flex justify-between items-center z-10">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Terminal size={12} />
                <span>Tokens: ~450</span>
                <span className="text-gray-700">|</span>
                <span>Context: RTL Grid</span>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-lg ${
                  copied 
                    ? 'bg-green-500 text-white shadow-green-500/30' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-blue-500/30'
                }`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'הפרומפט הועתק!' : 'העתק פרומפט'}
              </motion.button>
            </div>
            
          </div>
        </div>

      </div>
    </SlideLayout>
  );
};
