import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { MessageSquare, FolderOpen, Database, FileText, AlertTriangle, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const ChatGPTProjectsSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="עבודה בפרויקטים (Projects)" 
      subtitle="למה אסור להסתפק בשיחה רגילה?"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
      logoLink="https://help.openai.com/en/articles/9878707-getting-started-with-projects"
    >
      <div className="flex flex-col h-full mt-6 relative">
        
        {/* Intro */}
        <div className="text-center mb-8 max-w-4xl mx-auto">
          <p className="text-xl text-gray-300 leading-relaxed">
            רוב האנשים עובדים ב-"Chat" בודד ושוכחים שהמודל מאבד הקשר (Context) ככל שהשיחה מתארכת.
            <br />
            <span className="text-white font-bold">הפתרון של המקצוענים:</span> הקמת <span className="text-green-400 font-bold">Project</span> ייעודי לכל משימה גדולה.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch flex-1 min-h-[400px]">
          
          {/* The Amateur Way (Single Chat) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#1e1e2e]/50 border border-gray-700 rounded-2xl p-6 relative overflow-hidden flex flex-col opacity-80 hover:opacity-100 transition-opacity"
          >
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <MessageSquare size={120} />
             </div>
             
             <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
               <div className="p-3 bg-gray-700 rounded-lg text-gray-300">
                 <MessageSquare size={24} />
               </div>
               <div>
                 <h3 className="text-xl font-bold text-gray-300">שיחה בודדת (Chat)</h3>
                 <span className="text-xs text-red-400 uppercase tracking-widest font-bold">הדרך הישנה</span>
               </div>
             </div>

             <ul className="space-y-4 flex-1">
               <li className="flex items-start gap-3 text-gray-400">
                 <AlertTriangle size={18} className="text-red-500 shrink-0 mt-1" />
                 <span><strong className="text-gray-300">שכחה:</strong> אחרי כמות מסוימת של הודעות, המודל "שוכח" את ההתחלה.</span>
               </li>
               <li className="flex items-start gap-3 text-gray-400">
                 <AlertTriangle size={18} className="text-red-500 shrink-0 mt-1" />
                 <span><strong className="text-gray-300">חזרתיות:</strong> צריך להעלות את הלוגו וההנחיות בכל שיחה מחדש.</span>
               </li>
               <li className="flex items-start gap-3 text-gray-400">
                 <AlertTriangle size={18} className="text-red-500 shrink-0 mt-1" />
                 <span><strong className="text-gray-300">בלאגן:</strong> הקבצים של הפרויקט מפוזרים בין עשרות צ'אטים שונים.</span>
               </li>
             </ul>
          </motion.div>

          {/* The Pro Way (Project) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-[#1e1e2e] to-green-900/20 border border-green-500/50 rounded-2xl p-6 relative overflow-hidden flex flex-col shadow-2xl"
          >
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <FolderOpen size={120} />
             </div>

             <div className="flex items-center gap-3 mb-6 border-b border-green-500/30 pb-4">
               <div className="p-3 bg-green-600 rounded-lg text-white shadow-lg shadow-green-500/30">
                 <FolderOpen size={24} />
               </div>
               <div>
                 <h3 className="text-xl font-bold text-white">פרויקט (Project)</h3>
                 <span className="text-xs text-green-400 uppercase tracking-widest font-bold">הסטנדרט החדש</span>
               </div>
             </div>

             <ul className="space-y-4 flex-1">
               <li className="flex items-start gap-3 text-gray-200">
                 <CheckCircle size={18} className="text-green-400 shrink-0 mt-1" />
                 <div>
                   <strong className="text-white block">Project Knowledge (המוח):</strong>
                   <span className="text-sm">מעלים פעם אחת את ה-Brand Book של Fortrade. כל שיחה בפרויקט "יודעת" אוטומטית את הצבעים והטון שלנו.</span>
                 </div>
               </li>
               <li className="flex items-start gap-3 text-gray-200">
                 <CheckCircle size={18} className="text-green-400 shrink-0 mt-1" />
                 <div>
                   <strong className="text-white block">Custom Instructions:</strong>
                   <span className="text-sm">מגדירים ברמת הפרויקט: "תמיד תענה כיועץ השקעות בכיר". לא צריך לבקש את זה כל פעם.</span>
                 </div>
               </li>
               <li className="flex items-start gap-3 text-gray-200">
                 <CheckCircle size={18} className="text-green-400 shrink-0 mt-1" />
                 <div>
                   <strong className="text-white block">שיתוף צוותי:</strong>
                   <span className="text-sm">אפשר לשתף את הפרויקט כולו (כולל הקבצים) עם קולגה בלחיצה אחת.</span>
                 </div>
               </li>
             </ul>

             {/* Visual "File" Badge */}
             <div className="mt-6 bg-black/40 rounded-xl p-3 flex items-center gap-3 border border-white/5">
                <Database className="text-green-400" size={20} />
                <span className="text-sm text-gray-300 font-mono">Fortrade_Brand_Guidelines.pdf</span>
                <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded ml-auto">Active</span>
             </div>
          </motion.div>

        </div>

        {/* Bottom Tip */}
        <div className="mt-8 text-center">
           <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-200 px-6 py-2 rounded-full border border-yellow-500/20 text-sm md:text-base">
             <ArrowLeft size={16} />
             <strong>טיפ לחדר מסחר:</strong> פתחו פרויקט נפרד לכל שוק (למשל: "Project Crypto", "Project Forex") עם הדאטה הרלוונטי אליו.
           </div>
        </div>

      </div>
    </SlideLayout>
  );
};