import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Target, UserCheck, Layers, Eye } from 'lucide-react';

export const TipsSlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} title="טיפים לשימוש ב-AI" subtitle="איך להוציא את המיטב מהמכונה">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        
        <div className="p-6 bg-purple-900/20 border border-purple-500/30 rounded-2xl hover:bg-purple-900/30 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <Target className="text-purple-400" />
            <h3 className="font-bold text-xl">בהירות וספציפיות</h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            אל תגידו "כתוב פוסט". <br/>
            תגידו: "כתוב פוסט לינקדאין, באורך 100 מילים, לקהל של מנהלי שיווק, בסגנון מקצועי אך שנון, על השקת מוצר X."
          </p>
        </div>

        <div className="p-6 bg-pink-900/20 border border-pink-500/30 rounded-2xl hover:bg-pink-900/30 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <UserCheck className="text-pink-400" />
            <h3 className="font-bold text-xl">הקצאת תפקידים (Persona)</h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            תנו למודל כובע. "אתה מנהל קמפיינים ותיק עם 10 שנות ניסיון". זה משנה את כל הטרמינולוגיה של התשובה.
          </p>
        </div>

        <div className="p-6 bg-blue-900/20 border border-blue-500/30 rounded-2xl hover:bg-blue-900/30 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <Layers className="text-blue-400" />
            <h3 className="font-bold text-xl">פירוק משימות (Iterative)</h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            משימה גדולה? חלקו אותה. 1. כתוב ראשי פרקים. 2. הרחב את פרק 1. 3. ערוך את הטון.
            מודלים עובדים טוב יותר בצעדים קטנים (Chain of Thought).
          </p>
        </div>

        <div className="p-6 bg-green-900/20 border border-green-500/30 rounded-2xl hover:bg-green-900/30 transition-colors">
          <div className="flex items-center gap-3 mb-3">
            <Eye className="text-green-400" />
            <h3 className="font-bold text-xl">אתיקה ובקרה</h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            היזהרו מ"הזיות" (Hallucinations). אל תזינו מידע פרטי של לקוחות. בדקו תמיד את התוצר הסופי לפני פרסום.
          </p>
        </div>

      </div>
    </SlideLayout>
  );
};