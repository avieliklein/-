
import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Users, Palette, ShoppingBag, ShieldCheck, Monitor, Zap, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const trends = [
  {
    id: 1,
    title: "אתרים – אאוט / פלטפורמות – אין",
    icon: Monitor,
    content: "הגולשים התעייפו מאתרי תדמית שרק מציגים טקסט ('ברושור דיגיטלי'). המעבר הוא לאפליקציות ווב (Web Apps) שמבצעות פעולות: מחשבונים, סימולטורים, דאשבורדים וכלים אינטראקטיביים. האתר הופך מכרטיס ביקור לכלי עבודה שנותן ערך אמיתי לגולש.",
    cta: "האם האתר שלכם הוא רק 'פוסטר' או כלי שימושי?",
    stat: "פי 4 זמן שהייה באתר"
  },
  {
    id: 2,
    title: "המוני – אאוט / ספציפי – אין",
    icon: Users,
    content: "נגמר העידן של 'דף בית אחד לכולם'. ה-AI מאפשר ליצור חוויה שונה לכל גולש בזמן אמת. סוחר קריפטו יראה גרפים של ביטקוין ועיצוב כהה, בעוד סוחר מט\"ח יראה יורו-דולר ועיצוב סולידי – הכל באותו דומיין בדיוק (Hyper-Personalization).",
    cta: "למה שכולם יראו את אותו הדבר?",
    stat: "המרת פי 3 בפרסונליזציה"
  },
  {
    id: 3,
    title: "מפתחים פחות – מעצבים יותר",
    icon: Palette,
    content: "כלי AI כותבים את הקוד השחור. התפקיד החדש: ארכיטקטים של חוויות. React ו-GSAP הופכים נגישים למעצבים שרוצים ליצור 'קסם' ויזואלי.",
    cta: "האם המעצבים שלנו מוכנים ללמוד קצת לוגיקה?",
    stat: "מהירות פיתוח x5"
  },
  {
    id: 4,
    title: "בעלי עסקים לא יבנו בעצמם",
    icon: ShoppingBag,
    content: "למרות הקלות, בעלי עסקים יצטרכו מומחים (Web-Coders) שמבינים איך לדבר עם המכונה. הפער בין מי שמשתמש ב-AI למי שלא - יגדל דרמטית.",
    cta: "אל תישארו מאחור - אמצו את הכלים עכשיו.",
    stat: "מקצוע חדש: AI Web Architect"
  },
  {
    id: 5,
    title: "קריטריונים לכלי Web-Coding",
    icon: ShieldCheck,
    content: "הדרישות החדשות: עמידה בעומסים, אבטחה, נגישות (RTL), ותקשורת חלקה עם מודלים. לא מספיק שזה 'נראה יפה', זה חייב לעבוד ב-Scale.",
    cta: "בדקו: האם התשתית שלנו עומדת בסטנדרט?",
    stat: "Security First"
  }
];

export const TrendsSlide: React.FC<SlideProps> = (props) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SlideLayout {...props} title="5 מגמות בעולם האתרים" subtitle="לאן נושבת הרוח הטכנולוגית?">
      {/* Changed fixed height to min-height/auto to support mobile screens */}
      <div className="flex flex-col lg:flex-row gap-8 min-h-[50vh] md:h-[65vh] mt-6">
        
        {/* Navigation Column */}
        <div className="lg:w-1/3 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto pr-2 custom-scrollbar pb-2 lg:pb-0">
          {trends.map((trend, idx) => (
            <button
              key={trend.id}
              onClick={() => setActiveTab(idx)}
              className={`p-4 md:p-5 rounded-2xl text-right transition-all duration-300 flex items-center justify-between group border relative overflow-hidden flex-shrink-0 lg:flex-shrink w-[280px] lg:w-full ${
                activeTab === idx 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-transparent shadow-xl translate-y-0 lg:translate-x-2' 
                  : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-4 relative z-10">
                <div className={`p-2 md:p-2.5 rounded-xl ${activeTab === idx ? 'bg-white/20 text-white' : 'bg-black/20 text-gray-400 group-hover:text-white'}`}>
                   <trend.icon className="w-5 h-5" />
                </div>
                <span className={`font-bold text-base md:text-lg ${activeTab === idx ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>{trend.title}</span>
              </div>
              {activeTab === idx && <ArrowLeft className="w-5 h-5 animate-pulse relative z-10 text-white hidden lg:block" />}
            </button>
          ))}
        </div>

        {/* Content Column */}
        <div className="lg:w-2/3 relative h-[500px] lg:h-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "circOut" }}
              className="h-full bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-white/10 rounded-3xl p-6 md:p-10 flex flex-col relative overflow-hidden shadow-2xl"
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3" />

              <div className="relative z-10 overflow-y-auto custom-scrollbar">
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <div className="p-3 md:p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20 shadow-lg shadow-purple-500/10">
                    {React.createElement(trends[activeTab].icon, { className: "w-8 h-8 md:w-10 md:h-10 text-purple-300" })}
                  </div>
                  <div>
                    <span className="text-purple-400 text-xs md:text-sm font-bold tracking-widest uppercase mb-1 block">Trend #{activeTab + 1}</span>
                    <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">
                      {trends[activeTab].title}
                    </h2>
                  </div>
                </div>
                
                <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent mb-6 md:mb-8" />

                <p className="text-xl md:text-2xl leading-relaxed text-gray-200 mb-8 md:mb-12 font-light">
                  {trends[activeTab].content}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-auto">
                   <div className="bg-white/5 p-4 md:p-6 rounded-2xl border border-white/10 flex items-start gap-4 hover:bg-white/10 transition-colors">
                      <div className="bg-purple-500/20 p-2 rounded-lg shrink-0">
                        <Zap size={20} className="text-purple-400" />
                      </div>
                      <div>
                        <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-1">Impact Stat</span>
                        <span className="text-lg md:text-xl font-bold text-white">{trends[activeTab].stat}</span>
                      </div>
                   </div>

                   <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 p-4 md:p-6 rounded-2xl border border-pink-500/20 flex items-start gap-4">
                      <div className="bg-pink-500/20 p-2 rounded-lg shrink-0">
                         <div className="w-5 h-5 flex items-center justify-center">
                            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-pink-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                         </div>
                      </div>
                      <div>
                        <span className="text-pink-300 text-xs font-bold uppercase tracking-wider block mb-1">Takeaway</span>
                        <span className="text-base md:text-lg text-white font-medium">"{trends[activeTab].cta}"</span>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SlideLayout>
  );
};
