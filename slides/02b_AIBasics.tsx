
import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Brain, Terminal, Layers, Eye, Bot, Coins } from 'lucide-react';
import { motion } from 'framer-motion';

const concepts = [
  {
    term: "LLM",
    nickname: "המוח 🧠",
    icon: Brain,
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-indigo-500/20",
    simple: "כמו אנציקלופדיה שיודעת גם לכתוב שירים.",
    desc: "המודל שקרא את כל האינטרנט ויודע לחבר מילים למשפטים הגיוניים."
  },
  {
    term: "Prompt",
    nickname: "ההגה 🎮",
    icon: Terminal,
    color: "text-green-400",
    gradient: "from-green-500/20 to-emerald-500/20",
    simple: "איך שמדברים לג'וניור חכם אבל חסר ניסיון.",
    desc: "ההוראות שאנחנו נותנים. ככל שתהיו ברורים יותר, התוצאה תהיה טובה יותר."
  },
  {
    term: "Context",
    nickname: "הזיכרון 💭",
    icon: Layers,
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-cyan-500/20",
    simple: "כמה אחורה בשיחה הוא זוכר לפני שהוא שוכח.",
    desc: "היכולת לזכור את מה שדיברנו עליו לפני 5 דקות (או 500 עמודים)."
  },
  {
    term: "Multimodal",
    nickname: "העיניים 👀",
    icon: Eye,
    color: "text-pink-400",
    gradient: "from-pink-500/20 to-rose-500/20",
    simple: "הוא לא רק קורא טקסט, הוא גם רואה ושומע.",
    desc: "אפשר להעלות לו תמונה של גרף, או הקלטה של פגישה, והוא יבין."
  },
  {
    term: "Tokens",
    nickname: "הדלק ⛽",
    icon: Coins,
    color: "text-yellow-400",
    gradient: "from-yellow-500/20 to-orange-500/20",
    simple: "משלמים לפי הברה, לא לפי מילה.",
    desc: "יחידת המדידה של ה-AI. בערך 3/4 מילה באנגלית (או פחות בעברית)."
  },
  {
    term: "Agent",
    nickname: "הידיים 🤖",
    icon: Bot,
    color: "text-orange-400",
    gradient: "from-orange-500/20 to-red-500/20",
    simple: "עוזר שיודע לצאת מהצ'אט ולעבוד בשבילך.",
    desc: "בינה מלאכותית שמסוגלת לגלוש באינטרנט, לשלוח מיילים ולבצע פעולות."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 }
};

export const AIBasicsSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="מושגי יסוד (AI Basics)" 
      subtitle="במילים פשוטות: איך המכונה עובדת?"
    >
      <div className="flex flex-col h-full mt-6 relative z-10">
        
        {/* Intro */}
        <div className="text-center mb-8">
          <p className="text-xl text-gray-300 font-light">
            לא צריך תואר במדעי המחשב. הנה 6 המושגים שירכיבו את העתיד שלכם:
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto custom-scrollbar pb-4 pr-2"
        >
          {concepts.map((concept, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`relative bg-[#1e1e2e] rounded-2xl p-6 border border-white/5 overflow-hidden group shadow-xl`}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${concept.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-2xl bg-black/40 ${concept.color} shadow-lg`}>
                    <concept.icon size={32} strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded-full">
                    #{idx + 1}
                  </span>
                </div>

                {/* Title & Nickname */}
                <div className="mb-4">
                  <h3 className="text-2xl font-black text-white tracking-tight">{concept.term}</h3>
                  <span className={`text-sm font-bold uppercase tracking-widest ${concept.color} opacity-80`}>
                    {concept.nickname}
                  </span>
                </div>

                {/* The "Simple" Box */}
                <div className="mt-auto bg-black/20 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1 font-bold">
                    במילים פשוטות:
                  </span>
                  <p className="text-lg font-medium text-white leading-snug">
                    "{concept.simple}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </SlideLayout>
  );
};
