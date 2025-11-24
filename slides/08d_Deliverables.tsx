
import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { FileCode, FileImage, FileSpreadsheet, FileText, Package, Code, Palette, BarChart3, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  {
    title: "פיתוח וקוד",
    subtitle: "Development",
    icon: Code,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    files: [
      { type: "React Components", ext: ".tsx", desc: "קומפוננטות UI מוכנות לשימוש" },
      { type: "Full Websites", ext: "Deploy", desc: "אתרים חיים (כמו Lovable)" },
      { type: "API Response", ext: ".json", desc: "מבני נתונים ותשובות שרת" },
      { type: "Database Queries", ext: ".sql", desc: "שאילתות מורכבות לדאטה" }
    ]
  },
  {
    title: "קריאייטיב ומדיה",
    subtitle: "Creative",
    icon: Palette,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
    files: [
      { type: "Marketing Visuals", ext: ".png", desc: "באנרים ותמונות אווירה" },
      { type: "Vector Logos", ext: ".svg", desc: "לוגואים ואייקונים וקטוריים" },
      { type: "Social Copy", ext: ".txt", desc: "פוסטים וקפשנים לרשתות" },
      { type: "Video Scripts", ext: ".pdf", desc: "תסריטים מלאים לוידאו" }
    ]
  },
  {
    title: "אסטרטגיה ודאטה",
    subtitle: "Intelligence",
    icon: BarChart3,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    files: [
      { type: "Research Reports", ext: ".pdf", desc: "דוחות מחקר שוק ומתחרים" },
      { type: "Data Analysis", ext: ".csv", desc: "קבצי אקסל מעובדים ונקיים" },
      { type: "Meeting Summary", ext: ".docx", desc: "סיכומי פגישות ותובנות" },
      { type: "Forecasts", ext: "Chart", desc: "תחזיות ומגמות גרפיות" }
    ]
  },
  {
    title: "נכסים דיגיטליים",
    subtitle: "Assets",
    icon: Globe,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    files: [
      { type: "Emails", ext: "HTML", desc: "תבניות ניוזלטר מעוצבות" },
      { type: "Presentations", ext: ".pptx", desc: "מצגות עסקיות (כמו זו!)" },
      { type: "Landing Pages", ext: "URL", desc: "דפי נחיתה למרות המרה" },
      { type: "Automation Flows", ext: ".json", desc: "תרחישי n8n מוכנים ליבוא" }
    ]
  }
];

export const DeliverablesSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="מה מקבלים בסוף?" 
      subtitle="ארגז הכלים: סוגי התוצרים שאנחנו מייצרים עם AI"
    >
      <div className="flex flex-col h-full mt-4">
        
        {/* Intro */}
        <div className="text-center mb-8">
          <p className="text-xl text-gray-300">
            זה לא רק "צ'אט". זה מפעל לייצור נכסים דיגיטליים.
            <br />
            הנה דוגמה לקבצים והתוצרים שאתם יכולים להפיק <span className="text-white font-bold">עוד היום</span>:
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 overflow-y-auto custom-scrollbar pb-4 pr-2">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`rounded-2xl border ${cat.border} ${cat.bg} p-6 flex flex-col hover:scale-[1.02] transition-transform duration-300 shadow-xl`}
            >
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <div className={`p-3 rounded-xl bg-black/20 ${cat.color}`}>
                  <cat.icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{cat.subtitle}</p>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {cat.files.map((file, fIdx) => (
                  <div key={fIdx} className="group flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-default">
                    <div className="shrink-0 mt-1">
                      {file.ext === '.tsx' || file.ext === '.json' || file.ext === '.sql' ? <FileCode size={16} className="text-gray-400 group-hover:text-white" /> :
                       file.ext === '.png' || file.ext === '.svg' ? <FileImage size={16} className="text-gray-400 group-hover:text-white" /> :
                       file.ext === '.csv' || file.ext === '.xlsx' ? <FileSpreadsheet size={16} className="text-gray-400 group-hover:text-white" /> :
                       <FileText size={16} className="text-gray-400 group-hover:text-white" />
                      }
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-200">{file.type}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded bg-black/30 border border-white/10 text-gray-400 font-mono group-hover:text-${cat.color.split('-')[1]}-300 transition-colors`}>
                          {file.ext}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{file.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative "Download" Icon */}
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
                 <Package className={`${cat.color} opacity-20`} size={32} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </SlideLayout>
  );
};
