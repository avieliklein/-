
import React from 'react';
import { SlideLayout } from '../components/SlideLayout';
import { SlideProps } from '../types';
import { Rocket, ShieldCheck, Paintbrush, Terminal, Server, Users, Bot, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const agents = [
  { id: 1, role: "Senior Dev", icon: Terminal, color: "text-blue-400", bg: "bg-blue-500/20", action: "Refactoring Logic", x: "15%", y: "20%" },
  { id: 2, role: "QA Lead", icon: ShieldCheck, color: "text-green-400", bg: "bg-green-500/20", action: "Running Tests", x: "85%", y: "20%" },
  { id: 3, role: "UI Designer", icon: Paintbrush, color: "text-pink-400", bg: "bg-pink-500/20", action: "Adjusting CSS", x: "15%", y: "80%" },
  { id: 4, role: "DevOps", icon: Server, color: "text-orange-400", bg: "bg-orange-500/20", action: "CI/CD Pipeline", x: "85%", y: "80%" },
];

export const AntiGravitySlide: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout 
      {...props} 
      title="Google Antigravity" 
      subtitle="לא סתם IDE. חברת הייטק שלמה שעובדת בשבילכם."
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
      logoLink="https://antigravity.google/"
    >
      <div className="flex flex-col h-full mt-4 relative overflow-hidden rounded-2xl">
        
        {/* Animated Space Background */}
        <div className="absolute inset-0 bg-[#0b0c15] z-0">
           {/* Deep Space Gradients */}
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a2e] via-[#0b0c15] to-black opacity-80" />
           
           {/* Stars */}
           {[...Array(50)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute bg-white rounded-full opacity-20"
               style={{
                 width: Math.random() * 2 + 1,
                 height: Math.random() * 2 + 1,
                 top: `${Math.random() * 100}%`,
                 left: `${Math.random() * 100}%`,
               }}
               animate={{
                 opacity: [0.2, 0.8, 0.2],
                 scale: [1, 1.5, 1]
               }}
               transition={{
                 duration: Math.random() * 3 + 2,
                 repeat: Infinity,
                 ease: "easeInOut"
               }}
             />
           ))}
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col md:flex-row h-full items-center justify-between gap-12 p-8">
           
           {/* Left: The Narrative */}
           <div className="md:w-4/12 space-y-8 text-center md:text-right relative z-20 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-block pointer-events-auto"
              >
                <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                  <span className="px-4 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-bold tracking-widest uppercase flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    <Users size={14} /> AI Swarm Intelligence
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-white drop-shadow-2xl">
                    You Are Not Alone.
                  </span>
                </h2>
              </motion.div>
              
              <div className="space-y-4 pointer-events-auto">
                <p className="text-xl text-gray-300 leading-relaxed font-light">
                  תדמיינו שאתם פותחים את המחשב, ובמקום להיות "מתכנת בודד", מחכה לכם <span className="text-white font-bold">חברה שלמה</span>.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed">
                  בזמן שאתם מנווטים את הספינה, צי של סוכני AI מחובר לקוד שלכם בזמן אמת.
                  <br />
                  <span className="text-blue-300 font-bold">זה לא כלי עזר. זה כוח עבודה.</span>
                </p>
              </div>

              {/* CTA Button */}
              <div className="mt-8 flex justify-center md:justify-end pointer-events-auto">
                 <a 
                   href="https://antigravity.google/" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 group relative overflow-hidden"
                 >
                   <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                   <Rocket size={20} className="group-hover:-translate-y-1 transition-transform relative z-10" />
                   <span className="relative z-10">Download Antigravity</span>
                 </a>
              </div>
           </div>

           {/* Right: Holographic Command Center */}
           <div className="md:w-8/12 relative h-[500px] w-full flex items-center justify-center perspective-[1000px]">
              
              {/* Beams Container (SVG) - Perfectly matching agent coordinates */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <defs>
                  <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                    <stop offset="50%" stopColor="rgba(59, 130, 246, 0.5)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
                  </linearGradient>
                </defs>
                {/* Lines from Agents to Center (50% 50%) */}
                {agents.map((agent, i) => (
                   <motion.line 
                     key={i}
                     x1={agent.x} 
                     y1={agent.y} 
                     x2="50%" 
                     y2="50%" 
                     stroke="url(#beamGradient)" 
                     strokeWidth="1.5" 
                     initial={{ pathLength: 0, opacity: 0 }}
                     animate={{ pathLength: 1, opacity: 0.4 }}
                     transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                   />
                ))}
              </svg>

              {/* 3D Floating Core */}
              <motion.div 
                className="w-48 h-48 md:w-64 md:h-64 relative z-20 flex items-center justify-center"
                animate={{ 
                  y: [-15, 15, -15],
                  rotateX: [5, -5, 5],
                  rotateY: [-10, 10, -10]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                 {/* Core Glow */}
                 <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[60px] animate-pulse" />
                 
                 {/* Core Structure */}
                 <div className="w-full h-full rounded-2xl bg-[#0f172a]/90 border border-blue-500/50 backdrop-blur-xl flex flex-col items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.2)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(60,60,60,0.5)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite]" />
                    
                    <Code2 size={48} className="text-white mb-2 relative z-10" />
                    <h3 className="font-bold text-white text-lg relative z-10">Project Core</h3>
                    <div className="flex items-center gap-2 mt-2 text-xs text-blue-300 font-mono relative z-10 bg-blue-900/30 px-2 py-1 rounded">
                       <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                       Live Sync
                    </div>
                 </div>
              </motion.div>

              {/* Agents & Packets */}
              {agents.map((agent, i) => (
                 <React.Fragment key={agent.id}>
                   {/* Agent Card */}
                   <div 
                     className="absolute z-20"
                     style={{ 
                       left: agent.x, 
                       top: agent.y, 
                       transform: 'translate(-50%, -50%)' // Center the element on the coordinates
                     }}
                   >
                      <motion.div 
                        className="bg-[#1e1e2e]/90 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-2xl flex items-center gap-3 w-40 md:w-48"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.2 }}
                        whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.5)", zIndex: 50 }}
                      >
                         <div className={`p-2 rounded-lg ${agent.bg} ${agent.color}`}>
                            <agent.icon size={18} />
                         </div>
                         <div>
                            <div className="text-sm font-bold text-white">{agent.role}</div>
                            <div className="text-[10px] text-gray-400 flex items-center gap-1">
                               <Bot size={10} className={agent.color} /> {agent.action}
                            </div>
                         </div>
                      </motion.div>
                   </div>

                   {/* Data Packet flowing to center */}
                   <motion.div
                      className={`absolute w-2 h-2 rounded-full ${agent.color.replace('text-', 'bg-')} shadow-[0_0_10px_currentColor] z-10 pointer-events-none`}
                      initial={{ 
                         left: agent.x, 
                         top: agent.y, 
                         opacity: 0 
                      }}
                      animate={{ 
                         left: "50%", 
                         top: "50%", 
                         opacity: [0, 1, 0], 
                         scale: [1, 0.5] 
                      }}
                      transition={{ 
                         duration: 2, 
                         repeat: Infinity, 
                         delay: i * 0.5,
                         ease: "easeInOut" 
                      }}
                   />
                 </React.Fragment>
              ))}

           </div>
        </div>

      </div>
    </SlideLayout>
  );
};
