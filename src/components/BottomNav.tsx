import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#020617]/95 backdrop-blur-xl border-t border-slate-800/80 shadow-[0_-4px_25px_rgba(2,6,23,0.9)] pb-safe">
      <div className="flex justify-around items-center px-2 py-2">
        
        {/* Home Tab */}
        <button
          onClick={() => onSelectTab('home')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
            currentTab === 'home'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" data-weight={currentTab === 'home' ? 'fill' : undefined}>
            spa
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </button>

        {/* Chat Tab */}
        <button
          onClick={() => onSelectTab('chat')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
            currentTab === 'chat'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" data-weight={currentTab === 'chat' ? 'fill' : undefined}>
            chat_bubble
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Chat</span>
        </button>

        {/* Insights Tab */}
        <button
          onClick={() => onSelectTab('insights')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
            currentTab === 'insights'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" data-weight={currentTab === 'insights' ? 'fill' : undefined}>
            analytics
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Insights</span>
        </button>

        {/* Journal Tab */}
        <button
          onClick={() => onSelectTab('journal')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
            currentTab === 'journal'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" data-weight={currentTab === 'journal' ? 'fill' : undefined}>
            auto_stories
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Journal</span>
        </button>

        {/* Library Tab */}
        <button
          onClick={() => onSelectTab('library')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
            currentTab === 'library'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-2xl" data-weight={currentTab === 'library' ? 'fill' : undefined}>
            local_library
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Library</span>
        </button>

      </div>
    </nav>
  );
};
