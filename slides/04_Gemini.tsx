
import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Image, Zap, Copy, Check, Palette, Box, Type, Smartphone, BrainCircuit, Eye, FileText, ShieldAlert, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// רשימת פרומפטים ללייב דמו - משודרגים לתוצאות WOW עם טקסט
const livePrompts = [
  {
    category: "The Message (מסר וטקסט)",
    icon: Type,
    items: [
      {
        label: "העתיד כאן (טקסט ניאון)",
        prompt: "A cinematic wide shot of a futuristic robot shaking hands with a human in a dark high-tech room. Floating between them is bright neon text that reads: 'THE FUTURE IS HERE'. Volumetric lighting, fog, 8k resolution, photorealistic masterpiece."
      },
      {
        label: "שלט חוצות עתידני",
        prompt: "A rainy cyberpunk street at night. A massive holographic billboard displays a glowing golden bull logo and the bold text: 'FORTRADE AI'. Reflections on wet pavement, neon lights, blade runner style, high detail."
      }
    ]
  },
  {
    category: "Fortrade Luxury (מותג יוקרה)",
    icon: Box,
    items: [
      {
        label: "משרד המנכ\"ל בחלל",
        prompt: "Interior of a luxury spaceship office looking down at Earth. On the glass desk, a gold nameplate reads: 'FORTRADE'. A futuristic holographic chart is floating in the air. Clean white aesthetic, soft lighting, 8k render."
      },
      {
        label: "השור הקריסטלי (עם טקסט)",
        prompt: "A macro shot of a charging bull made of transparent diamond and sapphire. It is smashing through a stone wall. The word 'SUCCESS' is carved into the stone wall in 3D letters. Dramatic lighting, epic action shot."
      }
    ]
  },
  {
    category: "Creative Materials (חומרים)",
    icon: Palette,
    items: [
      {
        label: "בננת הזהב (Nano Banana)",
        prompt: "A professional studio product shot of a banana made of liquid dripping gold. It is floating on a black pedestal. In the background, elegant white typography spells out: 'NANO BANANA'. Studio softbox lighting, 8k, sharp focus."
      },
      {
        label: "לוגו אורגני",
        prompt: "The letter 'F' formed entirely out of green living vines and blooming flowers, set against a clean white background. High resolution, intricate details of leaves and petals, nature aesthetic."
      }
    ]
  },
  {
    category: "Web & UI (ממשקים)",
    icon: Smartphone,
    items: [
      {
        label: "כרטיס אשראי הולוגרפי",
        prompt: "Close-up of a hand holding a futuristic transparent glass credit card. The card has glowing circuitry and displays the text: 'VIP MEMBER'. Bokeh background of city lights, depth of field, photorealistic."
      }
    ]
  }
];

export const GeminiSlide: React.FC<SlideProps> = (props) => {
  const [activeTab, setActiveTab] = useState<'gemini' | 'nano'>('gemini');
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(text);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <SlideLayout 
      {...props} 
      title="Google Gemini Models" 
      subtitle="המוחות שמאחורי הקסם: טקסט, קוד ותמונה"
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg"
      logoLink="https://deepmind.google/technologies/gemini/"
    >
      {/* Tabs Navigation */}
      <div className="flex justify-center gap-6 mb-8 mt-4">
        <button
          onClick={() => setActiveTab('gemini')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full text-lg font-bold transition-all ${
            activeTab === 'gemini' 
              ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <BrainCircuit size={20} /> Gemini 3 Pro (The Brain)
        </button>
        <button
          onClick={() => setActiveTab('nano')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full text-lg font-bold transition-all ${
            activeTab === 'nano' 
              ? 'bg-yellow-500 text-black shadow-[0_0_20px_rgba(234,179,8,0.5)]' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Image size={20} /> Nano Banana Pro (The Artist)
        </button>
      </div>

      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          
          {/* Gemini 3 Pro Content - SIMPLIFIED FOR NON-TECHIES */}
          {activeTab === 'gemini' && (
            <motion.div
              key="gemini"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="h-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                
                {/* Main Card: The Super Analyst */}
                <div className="md:col-span-2 bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/30 p-8 rounded-3xl relative overflow-hidden group hover:border-blue-400/60 transition-colors shadow-2xl flex flex-col justify-center">
                   <div className="absolute -right-10 -top-10 opacity-10 rotate-12">
                      <FileText size={200} />
                   </div>
                   
                   <div className="flex items-center gap-4 mb-4">
                      <div className="bg-blue-500 p-3 rounded-xl shadow-lg shadow-blue-500/30">
                        <BrainCircuit size={32} className="text-white" />
                      </div>
                      <h3 className="text-3xl font-black text-white">האנליסט שלא ישן</h3>
                   </div>

                   <p className="text-gray-200 text-xl leading-relaxed max-w-lg font-light">
                     תארו לעצמכם עובד חדש שקרא את <span className="font-bold text-white">כל המסמכים</span> של Fortrade אי פעם - דוחות, מיילים, נהלים והיסטוריה - בתוך דקה אחת.
                     <br/><br/>
                     <span className="text-blue-300 font-bold">עכשיו אתם יכולים לשאול אותו כל שאלה, והוא יענה מיד.</span>
                   </p>
                </div>

                {/* Vertical Card: The Eyes */}
                <div className="bg-[#1e1e2e] border border-purple-500/30 p-6 rounded-3xl flex flex-col relative overflow-hidden group hover:border-purple-400/60 transition-colors">
                   <div className="bg-purple-600/20 w-fit p-3 rounded-xl mb-4 text-purple-300">
                      <Eye size={28} />
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">עיניים של מומחה</h3>
                   <p className="text-gray-300 text-base leading-relaxed mb-4">
                     הוא לא רק "קורא", הוא גם "רואה".
                     <br/>
                     צלמו לו מסך של גרף מניה, טבלת אקסל מסובכת או אפילו שרטוט על מפית - והוא ינתח את זה כאילו הוא רואה את המספרים בעיניים.
                   </p>
                </div>

                {/* Bottom Card 1: The Guard */}
                <div className="bg-[#1e1e2e] border border-green-500/30 p-6 rounded-3xl group hover:border-green-400/60 transition-colors flex flex-col justify-center">
                   <div className="flex items-center gap-3 mb-2">
                      <ShieldAlert className="text-green-400" size={28} />
                      <h3 className="text-xl font-bold text-white">שומר הסף</h3>
                   </div>
                   <p className="text-gray-400 text-sm">
                     מזהה חריגות וסיכונים לפני שהם קורים. כמו עוד זוג עיניים ששומר על המערכת 24/7.
                   </p>
                </div>

                {/* Bottom Card 2: Speed */}
                <div className="md:col-span-2 bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-500/30 p-6 rounded-3xl flex items-center gap-6 group hover:border-orange-400/60 transition-colors">
                   <div className="p-3 bg-orange-500/20 rounded-full">
                      <Zap className="text-orange-400 fill-orange-400" size={32} />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-white mb-1">תשובות בזמן אמת</h3>
                      <p className="text-gray-300 text-sm">
                        בלי לחכות. השיחה זורמת כמו שיחה עם בן אדם, בלי "זמן טעינה" מעצבן.
                      </p>
                   </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* Nano Banana Pro Content - LIVE PROMPT MODE */}
          {activeTab === 'nano' && (
            <motion.div
              key="nano"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="h-full"
            >
              <div className="text-center mb-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 p-4 rounded-xl border border-yellow-500/30">
                 <h3 className="text-xl font-bold text-yellow-400 mb-1 flex items-center justify-center gap-2">
                   <Zap className="animate-pulse" /> Live Demo Mode: בואו ניצור את הבלתי אפשרי
                 </h3>
                 <p className="text-gray-300 text-sm">
                   בחרו פרומפט שמעביר את המסר של ההרצאה, העתיקו אותו, ובואו נראה איך ה-Nano הופך טקסט לקסם ויזואלי (כולל טקסט!).
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto custom-scrollbar max-h-[500px] pr-2">
                {livePrompts.map((category, catIdx) => (
                  <div key={catIdx} className="space-y-3">
                    <div className="flex items-center gap-2 text-yellow-500/80 mb-2 border-b border-white/10 pb-1">
                      <category.icon size={18} />
                      <span className="font-bold text-sm uppercase tracking-wider">{category.category}</span>
                    </div>
                    
                    {category.items.map((item, itemIdx) => (
                      <div 
                        key={itemIdx}
                        className="group bg-[#1a1a2e] border border-white/10 rounded-xl p-4 hover:border-yellow-500/50 transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.1)] relative"
                      >
                         <div className="flex justify-between items-start mb-2">
                           <span className="font-bold text-white group-hover:text-yellow-400 transition-colors">{item.label}</span>
                           <button
                             onClick={() => handleCopy(item.prompt)}
                             className={`p-2 rounded-lg transition-all ${
                               copiedPrompt === item.prompt 
                                 ? 'bg-green-500 text-white' 
                                 : 'bg-white/10 text-gray-400 hover:bg-yellow-500 hover:text-black'
                             }`}
                             title="העתק פרומפט"
                           >
                             {copiedPrompt === item.prompt ? <Check size={16} /> : <Copy size={16} />}
                           </button>
                         </div>
                         
                         <div className="bg-black/40 p-3 rounded-lg font-mono text-xs text-gray-400 leading-relaxed break-words border border-white/5 group-hover:text-gray-300">
                           {item.prompt}
                         </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </SlideLayout>
  );
};
