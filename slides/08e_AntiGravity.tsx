
import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { BookOpen, Headphones, Zap, ExternalLink, FileText, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export const AntiGravitySlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="Google NotebookLM" 
      subtitle="בונוס: ה-Anti-Gravity של המידע 🪶"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg" // NotebookLM is part of Gemini family
      logoLink="https://notebooklm.google.com/"
    >
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-4">
        
        {/* Left Side: The Video (The Evidence) */}
        <div className="lg:w-7/12 flex flex-col justify-center">
           <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-20 group-hover:opacity-30 transition-opacity z-0" />
              <iframe 
                 width="100%" 
                 height="100%" 
                 src="https://www.youtube-nocookie.com/embed/SVCBA-pBgt0?rel=0&modestbranding=1&playsinline=1" 
                 title="Google NotebookLM Demo" 
                 frameBorder="0" 
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                 allowFullScreen
                 className="relative z-10"
              ></iframe>
           </div>
           
           <div className="mt-4 flex justify-center">
              <a 
                href="https://notebooklm.google.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <ExternalLink size={14} />
                נסו בעצמכם (חינם) ב-NotebookLM
              </a>
           </div>
        </div>

        {/* Right Side: The Explanation */}
        <div className="lg:w-5/12 flex flex-col justify-center gap-6">
          <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Headphones size={100} />
             </div>
             
             <h3 className="text-2xl font-bold text-white mb-3">למה קוראים לזה Anti-Gravity?</h3>
             <p className="text-gray-300 text-lg leading-relaxed">
               כי זה לוקח מידע "כבד" (מסמכי PDF של 100 עמודים, דוחות כספיים, מחקרים) 
               והופך אותם לשיחת אודיו <span className="text-white font-bold">קלילה ומרחפת</span> תוך שניות.
             </p>
          </div>

          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4 bg-[#1e1e2e] p-4 rounded-xl border border-white/5"
            >
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 mt-1">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="font-bold text-white">Source Grounding</h4>
                <p className="text-sm text-gray-400">המודל עונה אך ורק על בסיס המסמכים שהעליתם. אפס המצאות (Hallucinations).</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4 bg-[#1e1e2e] p-4 rounded-xl border border-white/5"
            >
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 mt-1">
                <Mic size={20} />
              </div>
              <div>
                <h4 className="font-bold text-white">Audio Overview (הקסם)</h4>
                <p className="text-sm text-gray-400">שני מנחי פודקאסט (AI) שמדברים ביניהם, מתווכחים ומסכמים את החומר שלך בצורה אנושית מפחידה.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-4 bg-[#1e1e2e] p-4 rounded-xl border border-white/5"
            >
              <div className="p-2 bg-green-500/20 rounded-lg text-green-400 mt-1">
                <Zap size={20} />
              </div>
              <div>
                <h4 className="font-bold text-white">שימוש בחדר מסחר</h4>
                <p className="text-sm text-gray-400">תעלו דוחות שנתיים של המתחרים -> קבלו פודקאסט של 5 דקות לדרך לעבודה שמסכם את האסטרטגיה שלהם.</p>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </SlideLayout>
  );
};
