import React from 'react';
import { NavigationTab } from '../types';

interface HeaderProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenSOS: () => void;
  avatarUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenSOS,
  avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBv4YkqJE4Ud-v3Lo8L58sUuU31lnr-kK0Ly3U_gqYATwIse32zod3FUCr0inPx4WJK2Zxs0EtJBpqa5HjvOiXSekI41pLQh5lXKsTcLnabvt2EmH6aght-cZNok9UAtRpSz7ttvBqnPsONnGzYLhgcCckZmJoZbnYyBXY0kXXrwYOREsKSDrlbY1OrWj1jmm2YbDuXDdOA4NAmbx55b_OeZ4sAVo5wWvYK3S_zfjT6yCebMVazHiE_kQ"
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand & Avatar */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onSelectTab('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border border-slate-700/80 hover:ring-2 hover:ring-indigo-500/50 transition-all cursor-pointer bg-slate-900 flex items-center justify-center shrink-0"
            title="View Profile & Settings"
          >
            <img 
              src={avatarUrl} 
              alt="Serene AI Companion Avatar" 
              className="w-full h-full object-cover" 
            />
          </button>

          <button 
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <span className="material-symbols-outlined text-indigo-400 text-2xl group-hover:scale-105 transition-transform drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]" data-weight="fill">
              spa
            </span>
            <span className="font-bold text-2xl tracking-tight text-white font-['Plus_Jakarta_Sans'] group-hover:text-indigo-200 transition-colors">
              Serene.ai
            </span>
          </button>
        </div>

        {/* Desktop Navigation Tabs */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-full border border-slate-800/80">
          <button
            onClick={() => onSelectTab('home')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              currentTab === 'home'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onSelectTab('chat')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              currentTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => onSelectTab('insights')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              currentTab === 'insights'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Insights
          </button>
          <button
            onClick={() => onSelectTab('journal')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              currentTab === 'journal'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Journal
          </button>
          <button
            onClick={() => onSelectTab('library')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              currentTab === 'library'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Library
          </button>
        </div>

        {/* SOS Action Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSOS}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-950/70 text-rose-300 font-semibold text-xs sm:text-sm hover:bg-rose-900/90 active:scale-95 transition-all border border-rose-800/60 shadow-[0_0_15px_rgba(225,29,72,0.25)] cursor-pointer"
            title="Emergency Support & Contacts"
          >
            <span className="material-symbols-outlined text-base" data-weight="fill">
              sos
            </span>
            <span>SOS</span>
          </button>
        </div>

      </div>
    </header>
  );
};
