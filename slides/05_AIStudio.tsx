import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Code, Settings, MessageSquare, Box } from 'lucide-react';

const steps = [
  {
    title: "הסביבה",
    icon: Box,
    desc: "AI Studio הוא 'מגרש המשחקים' של גוגל. כאן בונים, בודקים ומשווים מודלים לפני שיוצאים לקוד.",
    visual: (
      <div className="w-full h-40 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
        <span className="text-gray-500">ממשק צ'אט נקי + סרגל צד למודלים</span>
      </div>
    )
  },
  {
    title: "כלים ופרמטרים",
    icon: Settings,
    desc: "שליטה מלאה ב-Temperature (יצירתיות) וב-Top P. השתמשו ב-System Instructions להגדרת תפקיד המודל.",
    visual: (
      <div className="w-full p-4 bg-gray-900 rounded-lg font-mono text-xs text-green-400 border border-gray-700">
        Temperature: 0.7<br/>
        Top K: 40<br/>
        Model: gemini-3-pro
      </div>
    )
  },
  {
    title: "Get Code",
    icon: Code,
    desc: "הפיכת פרומפט ל-API בלחיצת כפתור. מקבלים קוד cURL, Python או JS להטמעה מיידית.",
    visual: (
      <div className="w-full p-4 bg-black rounded-lg font-mono text-xs text-blue-300 border border-gray-700 overflow-hidden">
        const model = genAI.getGenerativeModel(model: "gemini-3");<br/>
        const result = await model.generateContent(prompt);
      </div>
    )
  }
];

export const AIStudioSlide: React.FC<SlideProps> = (props) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <SlideLayout 
      {...props} 
      title="Google AI Studio" 
      subtitle="מהרעיון ל-API בדקות"
      logoUrl="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg"
      logoLink="https://aistudio.google.com/"
    >
      <div className="flex flex-col md:flex-row gap-8 mt-8">
        {/* Steps Nav */}
        <div className="md:w-1/3 flex flex-col gap-4">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-xl text-right border transition-all duration-300 flex items-center gap-4 ${
                activeStep === idx 
                  ? 'bg-purple-600/20 border-purple-500 shadow-lg' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`p-3 rounded-full ${activeStep === idx ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                <step.icon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{step.title}</h3>
                {activeStep === idx && <p className="text-xs text-gray-400 mt-1">לחץ להרחבה</p>}
              </div>
            </button>
          ))}
        </div>

        {/* Display Area */}
        <div className="md:w-2/3 bg-[#1e1e2e] rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Settings size={100} />
          </div>
          
          <h2 className="text-2xl font-bold text-purple-300 mb-4 flex items-center gap-2">
            {steps[activeStep].title}
          </h2>
          
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            {steps[activeStep].desc}
          </p>

          <div className="bg-black/40 p-6 rounded-xl border border-white/5 shadow-inner">
             {steps[activeStep].visual}
          </div>

          <div className="mt-8 flex justify-end">
            <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1">
              פתח את AI Studio <MessageSquare size={14} />
            </a>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};