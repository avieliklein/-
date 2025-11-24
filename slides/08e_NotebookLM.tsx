
import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { FileText, Mic, Play, Headphones, BrainCircuit, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotebookLMSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="Google NotebookLM" 
      subtitle="הפכו דוחות משעממים לפודקאסט מרתק"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg"
      logoLink="https://notebooklm.google.com/"
    >
      <div className="flex flex-col lg:flex-row gap-12 h-full mt-6 items-center">
        
        {/* Left: The Visual Metaphor (Document -> Audio) */}
        <div className="lg:w-1/2 w-full relative">
           {/* The Document */}
           <motion.div 
             initial={{ x: -50, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             transition={{ duration: 0.8 }}
             className="bg-white text-black p-6 rounded-xl w-64 h-80 absolute top-0 left-10 shadow-2xl rotate-[-6deg] z-10 border border-gray-300"
           >
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 text-red-500">
                <FileText size={24} />
              </div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="space-y-2">
                <div className="h-2 bg-gray-100 rounded w-full" />
                <div className="h-2 bg-gray-100 rounded w-full" />
                <div className="h-2 bg-gray-100 rounded w-5/6" />
                <div className="h-2 bg-gray-100 rounded w-full" />
              </div>
              <div className="mt-8 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 font-mono">Fortrade_Annual_Report.pdf</p>
                <p className="text-xs text-gray-400 font-mono">150 Pages</p>
              </div>
           </motion.div>

           {/* The Transformation Arrow */}
           <div className="absolute top-32 left-1/2 -translate-x-1/2 z-20">
             <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse">
               <BrainCircuit size={32} className="text-white" />
             </div>
           </div>

           {/* The Audio Player */}
           <motion.div 
             initial={{ x: 50, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="bg-[#1e1e2e] text-white p-6 rounded-2xl w-80 h-48 absolute top-20 right-0 shadow-2xl rotate-[3deg] z-0 border border-purple-500/30 flex flex-col justify-between"
           >
              <div className="flex justify-between items-start">
                 <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                      <Mic size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Deep Dive Podcast</h4>
                      <p className="text-xs text-gray-400">AI Hosts: Sarah & Mike</p>
                    </div>
                 </div>
                 <Headphones size={20} className="text-gray-500" />
              </div>

              {/* Waveform Animation */}
              <div className="flex items-center gap-1 h-12 justify-center my-2">
                 {[...Array(12)].map((_, i) => (
                   <motion.div 
                     key={i}
                     animate={{ height: [10, 30, 15, 40, 10] }}
                     transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                     className="w-1.5 bg-gradient-to-t from-purple-500 to-blue-500 rounded-full"
                   />
                 ))}
              </div>

              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                    <Play size={14} fill="currentColor" />
                 </div>
                 <div className="h-1 bg-gray-700 rounded-full flex-1 overflow-hidden">
                   <div className="h-full w-1/3 bg-purple-500" />
                 </div>
                 <span className="text-xs font-mono text-gray-400">04:20</span>
              </div>
           </motion.div>
           
           {/* Spacer for layout */}
           <div className="h-96 w-full" />
        </div>

        {/* Right: Content */}
        <div className="lg:w-1/2 space-y-8">
           <div className="space-y-4">
             <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
               לקרוא זה "פאסה". להקשיב זה העתיד.
             </h3>
             <p className="text-xl text-gray-300 leading-relaxed">
               NotebookLM הוא לא סתם צ'אט עם מסמכים. הפיצ'ר החדש <span className="text-white font-bold">Audio Overview</span> הופך כל מסמך יבש (דוח כספי, ספר נהלים, מחקר) לשיחת פודקאסט קולחת ומרתקת בין שני מנחי AI.
             </p>
           </div>

           <div className="grid grid-cols-1 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-4">
                 <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                   <BrainCircuit size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-white">Source Grounding</h4>
                   <p className="text-sm text-gray-400">ה-AI מסתמך אך ורק על המקורות שהעליתם. אפס המצאות.</p>
                 </div>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-4">
                 <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                   <Headphones size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-white">למידה תוך כדי תנועה</h4>
                   <p className="text-sm text-gray-400">שמעו את סיכום הישיבה או הדוח הרבעוני בפקק בדרך לעבודה.</p>
                 </div>
              </div>
           </div>

           {/* CTA Button */}
           <div className="mt-4 flex justify-start">
              <a 
                href="https://notebooklm.google.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all transform hover:-translate-y-1"
              >
                <ExternalLink size={18} />
                נסו את NotebookLM
              </a>
           </div>
        </div>

      </div>
    </SlideLayout>
  );
};
