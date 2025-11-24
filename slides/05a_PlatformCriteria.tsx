import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { CheckCircle2, Shield, Zap, Globe, Database, Layout, DollarSign, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const criteriaList = [
  { label: "גב חזק: עומד מאחוריו גוף גדול ויציב", icon: Shield },
  { label: "ורסטיליות: מתאים למגוון סוגי אתרים", icon: Layout },
  { label: "ממשק: יצירה ועריכה נוח, קל ומהיר", icon: Zap },
  { label: "תקשורת: הבנה עמוקה של פרומפטים", icon: Globe }, // Globe as abstract for communication
  { label: "פונקציונליות: רמת מורכבות גבוהה", icon: Server },
  { label: "עיצוב: תוצרים ברמה גבוהה (UI/UX)", icon: Layout },
  { label: "אינטגרציות: חיבור קל לאוטומציות", icon: Zap },
  { label: "Data: דאטה בייס יציב ונוח לניהול", icon: Database },
  { label: "יציבות: קוד נקי ושרתים חזקים", icon: Server },
  { label: "אבטחה: סטנדרט גבוה (Security)", icon: Shield },
  { label: "ביצועים: מהירות טעינה גבוהה", icon: Zap },
  { label: "לוקליזציה: תמיכה מלאה ב-RTL ועברית", icon: Globe },
  { label: "SEO: מבנה קוד תקין לגוגל", icon: Globe },
  { label: "עלות: מחיר סביר ומשתלם (ROI)", icon: DollarSign },
];

export const PlatformCriteriaSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="איך בוחרים כלי Web-Coding?" 
      subtitle="הצ'ק-ליסט הקריטי לפני שמתחילים לעבוד"
    >
      <div className="flex flex-col h-full mt-4 relative">
        
        {/* Intro text */}
        <div className="mb-6 bg-white/5 p-4 rounded-xl border border-white/10 max-w-4xl">
          <p className="text-gray-300 text-lg">
            השוק מוצף בכלי AI שמבטיחים "אתר ב-30 שניות". אבל כשמדובר במוצר עסקי אמיתי לטווח ארוך,
            אסור להתפשר. אלו הפרמטרים שחייבים לבדוק:
          </p>
        </div>

        {/* The List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 overflow-y-auto custom-scrollbar pr-2 pb-4">
          {criteriaList.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border-b border-white/5 border-dashed"
            >
              <div className="shrink-0 bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-full shadow-lg shadow-purple-500/20">
                <CheckCircle2 size={16} className="text-white" />
              </div>
              
              <span className="text-lg md:text-xl font-medium text-gray-200">
                {item.label.split(":")[0]}:
                <span className="text-gray-400 font-light text-base mr-2">
                   {item.label.split(":")[1]}
                </span>
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Insight */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex items-center justify-center gap-3 text-center"
          >
             <span className="text-2xl">🤔</span>
             <p className="text-xl text-purple-300 font-bold">
               האם קיים כלי שעונה על <span className="underline decoration-pink-500">כל</span> הדרישות האלו?
             </p>
          </motion.div>
        </div>

      </div>
    </SlideLayout>
  );
};