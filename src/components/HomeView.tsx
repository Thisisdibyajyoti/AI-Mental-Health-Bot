import React from 'react';
import { NavigationTab, MoodType } from '../types';

interface HomeViewProps {
  onSelectTab: (tab: NavigationTab) => void;
  onOpenBreathing: () => void;
  userName?: string;
  onLogQuickMood?: (mood: MoodType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectTab,
  onOpenBreathing,
  userName = "friend",
  onLogQuickMood,
}) => {
  const [selectedMood, setSelectedMood] = React.useState<MoodType | null>(null);
  const [loggedMessage, setLoggedMessage] = React.useState(false);

  const handleMoodClick = (mood: MoodType) => {
    setSelectedMood(mood);
    if (onLogQuickMood) {
      onLogQuickMood(mood);
    }
    setLoggedMessage(true);
    setTimeout(() => setLoggedMessage(false), 3000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-between px-4 sm:px-6 py-8 md:py-12 max-w-xl mx-auto text-center relative overflow-hidden">
      
      {/* Ambient background blur elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Illustration Circle */}
      <div className="my-auto space-y-8 w-full flex flex-col items-center">
        
        <div className="relative group floating-element">
          <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden bg-slate-900/90 shadow-[0_0_40px_rgba(99,102,241,0.25)] border-2 border-indigo-500/30 p-1.5 transition-all duration-500 group-hover:scale-105 group-hover:border-indigo-400/60">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPCO3sEuc3bAFAl4i9QSiVMrJHmroKsdhtl450kTH36m-Q2qzvfVQ-r_pq9ZUrjRFM5NqY9wwHrUkKoZ0lLoJ3eY5SIWfo8G7YZQJAkrEunfrSeiMR-aH3j4V2r2S7GHUzPfrhk6kighipr5Xs_odyZ6f8jUl6IWi_F6kO-wHCZ3Qz-2d8gE-OqQMbCbDCgB2BX4niXNuoO7k_KYmEk3YtPLft_iSqhSuPsYjsb_FZHXr7H-3MoshOjA"
              alt="Soft, soothing watercolor waves and lotus illustration"
              className="w-full h-full object-cover rounded-full filter brightness-95 contrast-105"
            />
          </div>
          <div className="absolute -bottom-2 right-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-500/40 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-indigo-400" data-weight="fill">spa</span>
            <span>Digital Sanctuary</span>
          </div>
        </div>

        {/* Welcome Heading */}
        <div className="space-y-3 px-2 max-w-lg">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans'] leading-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-200 to-purple-300">{userName}</span>.
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 font-normal font-['Be_Vietnam_Pro'] leading-relaxed">
            How are you feeling today?
          </p>
        </div>

        {/* Quick Mood Selector Pills */}
        <div className="w-full max-w-md pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Quick Mood Check-in
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {(['Peaceful', 'Calm', 'Balanced', 'Reflective', 'Overwhelmed'] as MoodType[]).map((mood) => (
              <button
                key={mood}
                onClick={() => handleMoodClick(mood)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border active:scale-95 ${
                  selectedMood === mood
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800/80 hover:border-slate-700 hover:text-white'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>

          {loggedMessage && (
            <p className="text-xs text-indigo-400 font-medium mt-2.5 animate-fade-in flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>Mood logged in your journal reflection!</span>
            </p>
          )}
        </div>

        {/* Call To Action Buttons */}
        <div className="w-full max-w-sm pt-4 space-y-3.5">
          <button
            onClick={() => onSelectTab('chat')}
            className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold text-base sm:text-lg shadow-[0_0_25px_rgba(99,102,241,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-indigo-400/30"
          >
            <span className="material-symbols-outlined text-xl">forum</span>
            <span>Start Chatting</span>
          </button>

          <button
            onClick={onOpenBreathing}
            className="w-full py-3.5 px-6 bg-slate-900/90 hover:bg-slate-800/90 text-indigo-300 border border-slate-700/80 hover:border-indigo-500/50 rounded-full font-semibold text-base sm:text-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
          >
            <span className="material-symbols-outlined text-xl text-indigo-400" data-weight="fill">self_improvement</span>
            <span>Take a breath</span>
          </button>
        </div>

      </div>

      {/* Gentle Daily Reflection Footer note */}
      <div className="pt-8 text-xs text-slate-500 max-w-sm">
        "Mental well-being isn't a straight line. It's perfectly okay to have messy days."
      </div>

    </div>
  );
};
