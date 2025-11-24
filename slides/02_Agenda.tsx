import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { TrendingUp, Cpu, Code2, Globe, Brain, Lightbulb, Workflow, CheckCircle } from 'lucide-react';

const agendaItems = [
  { icon: TrendingUp, title: "5 מגמות בעולם האתרים", desc: "מבט על השינויים הגדולים בתעשייה", link: undefined, linkLabel: "סקירת שוק", color: "text-purple-400" },
  { icon: Cpu, title: "Gemini 3 Pro & Nano", desc: "הכוח של גוגל: טקסט, תמונה ווידאו", link: "https://deepmind.google/technologies/gemini/", linkLabel: "Gemini", color: "text-blue-400" },
  { icon: Code2, title: "Google AI Studio", desc: "מדריך מעשי לבניית כלים", link: "https://aistudio.google.com/", linkLabel: "AI Studio", color: "text-blue-300" },
  { icon: Globe, title: "דוגמאות חיות (Lovable)", desc: "אתרים אמיתיים שנבנו עם AI", link: "https://lovable.dev/", linkLabel: "Lovable", color: "text-pink-400" },
  { icon: Brain, title: "ChatGPT 5 & 5.1", desc: "מצבי עבודה חדשים, Agent ו-Deep Research", link: "https://openai.com/chatgpt", linkLabel: "ChatGPT", color: "text-green-400" },
  { icon: Lightbulb, title: "טיפים לשימוש ב-AI", desc: "איך לכתוב פרומפטים מנצחים", link: undefined, linkLabel: "מדריך", color: "text-yellow-400" },
  { icon: Workflow, title: "אוטומציות עם n8n", desc: "לחבר את הכל ביחד עם Workflow חכם", link: "https://n8n.io/", linkLabel: "n8n", color: "text-orange-400" },
  { icon: CheckCircle, title: "סיכום ודיון", desc: "בדיקת איכות וצעדים להמשך", link: undefined, linkLabel: "QA", color: "text-gray-400" },
];

export const AgendaSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} title="תוכנית ההרצאה" subtitle="מה מחכה לנו היום?">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {agendaItems.map((item, idx) => (
          <div key={idx} className="group relative bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 cursor-pointer backdrop-blur-md overflow-hidden flex flex-col">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-current opacity-5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 ${item.color}`} />
            <item.icon className={`w-10 h-10 mb-4 relative z-10 ${item.color}`} />
            <h3 className="text-xl font-bold mb-2 relative z-10">{item.title}</h3>
            {/* Removed h-10 to allow text to expand naturally on mobile */}
            <p className="text-gray-400 text-sm mb-4 relative z-10 flex-1">{item.desc}</p>
            {item.link && (
              <div className="mt-auto">
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-gray-300 hover:text-white relative z-10 uppercase tracking-wider bg-white/5 px-3 py-1 rounded-full border border-white/5 hover:border-white/20 transition-colors"
                >
                  {item.linkLabel} ↗
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-12 text-center pb-8">
        <a href="https://docs.n8n.io/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white underline text-sm transition-colors">
          הרחב לקריאה נוספת בתיעוד הרשמי
        </a>
      </div>
    </SlideLayout>
  );
};