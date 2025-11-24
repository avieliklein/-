
import React, { useState } from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Video, Clapperboard, Wand2, Film, Copy, Check, PlayCircle, Code2, Braces } from 'lucide-react';
import { motion } from 'framer-motion';

// הפרומפט המשודרג - פורמט JSON מקצועי ומדויק
const veoJsonPrompt = `{
  "project": "Fortrade_Cinematic_Vision_v5",
  "config": {
    "model": "veo-3-ultra",
    "resolution": "4K_UHD",
    "fps": 60,
    "aspect_ratio": "16:9"
  },
  "visuals": {
    "style": "Hyper-Realistic, IMAX Quality, Christopher Nolan Aesthetic",
    "setting": "Modern Trading Floor with glass walls, Tel Aviv skyline at sunset in background.",
    "lighting": "Volumetric Golden Hour sunlight mixed with cool blue holographic screen glow.",
    "camera_movement": "Slow cinematic dolly-in, shallow depth of field (f/1.8)."
  },
  "action_sequence": [
    "A senior trader touches a floating glass interface.",
    "The 2D charts explode into 3D golden particles filling the room.",
    "The particles form a glowing 3D Bull (Market Symbol) running through the air."
  ],
  "mixed_media_integration": {
    "text_overlay_3d": [
      {
        "content": "THE FUTURE IS HERE",
        "style": "Metallic Gold 3D Text, Floating in mid-air",
        "timestamp": "00:02"
      },
      {
        "content": "SMART TRADING @ FORTRADE",
        "style": "Neon Blue, Cyberpunk Font",
        "timestamp": "00:06"
      }
    ],
    "audio_generation": {
      "soundtrack": "Epic Orchestral build-up + Digital Sound Design",
      "voiceover": {
        "language": "Hebrew (he-IL)",
        "gender": "Male",
        "tone": "Deep, Inspiring, Authoritative",
        "script": "זה לא חלום. העתיד כבר כאן. אפשר לעשות הכל בעזרת בינה מלאכותית."
      }
    }
  }
}`;

export const VeoSlide: React.FC<SlideProps> = (props) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(veoJsonPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SlideLayout 
      {...props} 
      title="Google Veo 3" 
      subtitle="הוליווד אצלכם ב-AI Studio: יצירת וידאו קולנועי"
      logoUrl="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" // Using Gemini logo as placeholder for Veo family
      logoLink="https://deepmind.google/technologies/veo/"
    >
      <div className="flex flex-col lg:flex-row gap-8 h-full mt-4 relative z-10">
        
        {/* Background Ambient Glow */}
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />

        {/* Left Side: Capabilities */}
        <div className="lg:w-4/12 flex flex-col justify-center gap-6">
          <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-red-500/30 p-6 rounded-2xl">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-3 bg-red-600 rounded-lg text-white shadow-lg shadow-red-600/30">
                 <Clapperboard size={24} />
               </div>
               <h3 className="text-2xl font-bold text-white">Video Generation</h3>
             </div>
             <p className="text-gray-300 leading-relaxed">
               Veo 3 הוא מפלצת וידאו. הוא מבין הוראות בימוי מורכבות, יודע לשלב טקסט תלת-ממדי (באנגלית) וקריינות (בעברית) בתוך הסצנה, 
               ויוצר חוויה קולנועית מלאה.
             </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
             <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <Code2 className="text-orange-400" />
                <div>
                   <span className="block font-bold text-white">JSON Control</span>
                   <span className="text-xs text-gray-400">שליטה פרמטרית מדויקת במבנה קוד.</span>
                </div>
             </div>
             <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <Wand2 className="text-purple-400" />
                <div>
                   <span className="block font-bold text-white">Hybrid Language</span>
                   <span className="text-xs text-gray-400">ויזואליה באנגלית, סאונד בעברית.</span>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side: The Director's Monitor (Prompt) */}
        <div className="lg:w-8/12 relative">
           
           {/* Monitor Frame */}
           <div className="h-full bg-[#1e1e1e] rounded-2xl border-4 border-[#333] shadow-2xl relative overflow-hidden flex flex-col font-mono">
              
              {/* Screen Glare/Reflection */}
              <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none z-10" />

              {/* Monitor Header */}
              <div className="bg-[#111] px-4 py-2 border-b border-[#333] flex justify-between items-center z-20">
                 <div className="flex items-center gap-2 text-yellow-500 font-mono text-xs">
                    <Braces size={14} />
                    <span>veo_prompt_payload.json</span>
                 </div>
                 <div className="text-gray-500 font-mono text-xs">SIZE: 4KB | UTF-8</div>
              </div>

              {/* Prompt Content */}
              <div className="flex-1 p-6 text-sm leading-relaxed overflow-y-auto custom-scrollbar relative bg-[#0d1117]">
                 <pre className="text-gray-300 whitespace-pre-wrap">
                   {veoJsonPrompt.split('\n').map((line, i) => (
                      <span key={i} className="block">
                        {line.includes(':') && !line.includes('//') ? (
                          <>
                            <span className="text-blue-400">{line.split(':')[0]}:</span>
                            <span className="text-green-400">{line.split(':').slice(1).join(':')}</span>
                          </>
                        ) : line.includes('{') || line.includes('}') || line.includes('[') || line.includes(']') ? (
                          <span className="text-yellow-500">{line}</span>
                        ) : (
                          <span className="text-gray-300">{line}</span>
                        )}
                      </span>
                   ))}
                 </pre>
              </div>

              {/* Footer Controls */}
              <div className="p-4 bg-[#111] border-t border-[#333] flex justify-between items-center z-20">
                 <div className="flex gap-4 text-gray-500 text-xs items-center">
                    <div className="flex items-center gap-1">
                       <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                       Valid JSON
                    </div>
                    <span>|</span>
                    <span>Tokens: 342</span>
                 </div>

                 <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                       copied 
                       ? 'bg-green-600 text-white' 
                       : 'bg-purple-600 text-white hover:bg-purple-700 shadow-[0_0_20px_rgba(147,51,234,0.4)]'
                    }`}
                 >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'JSON הועתק!' : 'העתק JSON'}
                 </motion.button>
              </div>

           </div>

        </div>

      </div>
    </SlideLayout>
  );
};
