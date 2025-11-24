import React, { useEffect, useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps, QAItem } from '../types';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const qaChecks: QAItem[] = [
  { id: '1', label: 'בדיקת טעינת תמונות', status: 'pending' },
  { id: '2', label: 'וריפיקציית נגישות RTL', status: 'pending' },
  { id: '3', label: 'בדיקת ביצועי אנימציות GSAP', status: 'pending' },
  { id: '4', label: 'חיבור למודל Mark-it-ing', status: 'pending' },
  { id: '5', label: 'לוגים נקיים משגיאות', status: 'pending' },
];

export const SummarySlide: React.FC<SlideProps> = (props) => {
  const [checks, setChecks] = useState<QAItem[]>(qaChecks);
  const [allPassed, setAllPassed] = useState(false);

  useEffect(() => {
    if (props.isActive) {
      let delay = 500;
      const newChecks = qaChecks.map(c => ({ ...c, status: 'pending' as const })); // Reset to pending
      setChecks(newChecks);
      setAllPassed(false);

      newChecks.forEach((check, index) => {
        setTimeout(() => {
          setChecks(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], status: 'success' };
            return updated;
          });
          if (index === newChecks.length - 1) {
            setTimeout(() => setAllPassed(true), 500);
          }
        }, delay);
        delay += 600; // Optimized timing for better flow
      });
    }
  }, [props.isActive]);

  return (
    <SlideLayout {...props} title="סיכום ודיון" subtitle="מה הצעד הבא שלנו?">
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-4">
        
        {/* Summary Text */}
        <div className="lg:w-1/2 space-y-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">הנקודות העיקריות</h3>
            <ul className="space-y-3 text-gray-200 list-disc list-inside text-lg">
              <li>העולם עובר לאתרים מותאמים אישית (Generative UI).</li>
              <li>Gemini 3 Pro מעולה לניתוח ו-Nano לויזואליה.</li>
              <li>ChatGPT 5 הוא ה"מוח" לניהול משימות מורכבות (Agents).</li>
              <li>אנחנו ב-Mark-it-ing צריכים לאמץ את הכלים כדי להוביל.</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 p-8 rounded-2xl border border-purple-500/30 text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-2 text-white">בואו נצלול פנימה!</h3>
            <p className="text-gray-300 mb-6 text-lg">
              מזמין את כולכם לסדנת התנסות ביום חמישי הקרוב.
              נבנה יחד את הפרומפט הראשון שלנו.
            </p>
            <button className="bg-white text-purple-900 font-black px-8 py-3 rounded-full hover:bg-gray-200 transition-all hover:scale-105 shadow-xl cursor-pointer">
              אשר הגעה ביומן 📅
            </button>
          </div>
        </div>

        {/* QA Console */}
        <div className="lg:w-1/2 bg-black/60 rounded-xl p-6 font-mono border border-gray-700 overflow-hidden relative shadow-2xl">
          <div className="flex items-center gap-2 border-b border-gray-700 pb-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500 ml-2">Self-Diagnostic Tool v1.0</span>
          </div>
          
          <div className="space-y-4">
            {checks.map((check) => (
              <div key={check.id} className="flex items-center justify-between text-base">
                <span className="text-gray-300">{check.label}</span>
                {check.status === 'pending' && <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />}
                {check.status === 'success' && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                {check.status === 'error' && <XCircle className="w-5 h-5 text-red-400" />}
              </div>
            ))}
          </div>

          {allPassed && (
             <div className="mt-8 p-4 bg-green-500/10 border border-green-500/50 rounded-xl text-green-400 text-center animate-bounce font-bold text-xl shadow-[0_0_20px_rgba(34,197,94,0.2)]">
               המערכת מוכנה להרצאה! בהצלחה אביאלי. ✔
             </div>
          )}
        </div>

      </div>
    </SlideLayout>
  );
};