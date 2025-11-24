
import React, { useState } from 'react';
import { Background } from './components/Background';
import { IntroSlide } from './slides/01_Intro';
import { AgendaSlide } from './slides/02_Agenda';
import { AIBasicsSlide } from './slides/02b_AIBasics'; // New Slide
import { TrendsSlide } from './slides/03_Trends';
import { GeminiSlide } from './slides/04_Gemini';
import { GeminiVideoSlide } from './slides/04b_GeminiVideo';
import { AIStudioSlide } from './slides/05_AIStudio';
import { AIStudioBuildSlide } from './slides/05c_AIStudioBuild';
import { VeoSlide } from './slides/05d_VeoVideo'; // New Slide
import { PlatformCriteriaSlide } from './slides/05a_PlatformCriteria';
import { LovableIntroSlide } from './slides/05b_LovableIntro';
import { LovableSlide } from './slides/06_Lovable';
import { ChatGPTSlide } from './slides/07_ChatGPT';
import { ChatGPTAgentSlide } from './slides/07b_ChatGPTAgent';
import { DeepResearchSlide } from './slides/07d_DeepResearch';
import { ChatGPTProjectsSlide } from './slides/07c_ChatGPTProjects';
import { TipsSlide } from './slides/08_Tips';
import { LearningMethodSlide } from './slides/08b_LearningMethod';
import { DualScreenSlide } from './slides/08c_DualScreen';
import { DeliverablesSlide } from './slides/08d_Deliverables';
import { NotebookLMSlide } from './slides/08e_NotebookLM'; // Renamed/Updated
import { AntiGravitySlide } from './slides/08f_AntiGravity'; // New distinct slide
import { AdvancedSlide } from './slides/09_Advanced';
import { SummarySlide } from './slides/10_SummaryQA';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const slides = [
  IntroSlide,
  AgendaSlide,
  AIBasicsSlide, 
  TrendsSlide,
  GeminiSlide,
  GeminiVideoSlide, 
  AIStudioSlide,
  AIStudioBuildSlide,
  VeoSlide,

  // ChatGPT Section
  ChatGPTSlide,
  ChatGPTAgentSlide,
  DeepResearchSlide,     
  ChatGPTProjectsSlide,  

  // Lovable Section
  PlatformCriteriaSlide, 
  LovableIntroSlide,     
  LovableSlide,          

  // Summary & Tips Section
  TipsSlide,
  LearningMethodSlide, 
  DualScreenSlide,       
  DeliverablesSlide,
  NotebookLMSlide, // The Audio/Podcast Tool
  AntiGravitySlide, // The IDE Tool
  AdvancedSlide,
  SummarySlide
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="w-screen h-screen relative flex flex-col" dir="rtl">
      <Background />
      
      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto relative overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((SlideComponent, index) => (
            index === currentSlide && (
              <div 
                key={index} 
                className="absolute inset-0 z-10"
              >
                <SlideComponent 
                  isActive={true} 
                  onNext={nextSlide} 
                  onPrev={prevSlide}
                />
              </div>
            )
          ))}
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <footer className="fixed bottom-0 left-0 w-full p-6 z-50 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-white"
            aria-label="Previous Slide"
          >
            <ChevronRight size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-white"
            aria-label="Next Slide"
          >
            <ChevronLeft size={24} />
          </button>
          
          <span className="text-gray-400 font-mono text-sm">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-1/3 h-1 bg-gray-800 rounded-full overflow-hidden mx-4">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex gap-4 opacity-50 text-sm font-light hidden md:flex">
          <span>Mark-it-ing</span>
          <span>|</span>
          <span>Avieli Klein</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
