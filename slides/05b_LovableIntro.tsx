import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Zap, Code2, LayoutTemplate, Github, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Zap,
    title: "מהירות פיתוח קיצונית",
    desc: "מרעיון לאפליקציה עובדת (React + Tailwind) תוך דקות ספורות. לא שעות, דקות."
  },
  {
    icon: Code2,
    title: "קוד אמיתי (Production Ready)",
    desc: "בניגוד ל-Wix או Elementor, כאן מקבלים קוד נקי שאפשר לייצא ל-GitHub ולפתח הלאה ידנית."
  },
  {
    icon: LayoutTemplate,
    title: "Visual Editing + Chat",
    desc: "שילוב מנצח: מבקשים שינוי בצ'אט, או פשוט לוחצים על הרכיב במסך ומשנים אותו ויזואלית."
  },
  {
    icon: Github,
    title: "No Vendor Lock-in",
    desc: "הפחד הכי גדול של מפתחים הוא להיתקע בפלטפורמה סגורה. ב-Lovable הקוד הוא שלכם ב-100%."
  }
];

export const LovableIntroSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="הכירו את Lovable" 
      subtitle="הכלי החזק ביותר בעולם כיום ל-Web Coding"
      logoUrl="https://avatars.githubusercontent.com/u/136691238?s=200&v=4" 
      logoLink="https://lovable.dev/"
    >
      <div className="flex flex-col lg:flex-row gap-12 mt-8 h-full">
        
        {/* Left: The Pitch */}
        <div className="lg:w-5/12 flex flex-col justify-center space-y-8">
          <div className="bg-gradient-to-br from-[#ff5f56]/10 to-[#ffbd2e]/10 border border-[#ff5f56]/30 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff5f56]/20 rounded-full blur-[60px] -mr-10 -mt-10" />
            
            <div className="flex items-center gap-3 mb-4">
              <Star className="text-yellow-400 fill-yellow-400 animate-pulse" />
              <span className="text-yellow-400 font-bold tracking-wider text-sm uppercase">המלצה אישית</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              למה אני ממליץ דווקא עליו?
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              אחרי שבדקתי עשרות כלי AI (כמו v0, Bolt, Cursor), 
              <span className="text-white font-bold"> Lovable </span> 
              הוא היחיד שמצליח לייצר אפליקציות Full-Stack מורכבות שנראות מעולה, עובדות חלק, ומאפשרות שליטה מלאה בקוד.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
              <span className="block text-3xl font-bold text-white mb-1">GPT-4o</span>
              <span className="text-xs text-gray-400 uppercase">Engine</span>
            </div>
            <div className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
              <span className="block text-3xl font-bold text-white mb-1">Claude 3.5 Sonnet</span>
              <span className="text-xs text-gray-400 uppercase">Coding Logic</span>
            </div>
          </div>
        </div>

        {/* Right: The Features Grid */}
        <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6 content-center">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-[#1e1e2e] p-6 rounded-2xl border border-white/5 hover:border-[#ff5f56]/40 hover:bg-[#1e1e2e]/80 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="text-white group-hover:text-[#ff5f56] transition-colors" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#ff5f56] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </SlideLayout>
  );
};