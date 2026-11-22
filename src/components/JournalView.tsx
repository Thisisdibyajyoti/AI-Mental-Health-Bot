import React, { useState } from 'react';
import { JournalEntry, SavedResource, NavigationTab } from '../types';

interface JournalViewProps {
  entries: JournalEntry[];
  savedResources: SavedResource[];
  onOpenAddEntry: () => void;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenBreathing: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  savedResources,
  onOpenAddEntry,
  onSelectTab,
  onOpenBreathing,
}) => {
  const [activeMonth] = useState('August');
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number | null>(7);

  // Simulated Calendar Day mood mapping
  const calendarMoods: Record<number, { mood: string; color: string }> = {
    2: { mood: 'Calm', color: 'bg-indigo-600/40 text-indigo-200 border border-indigo-500/40' },
    3: { mood: 'Balanced', color: 'bg-emerald-600/40 text-emerald-200 border border-emerald-500/40' },
    5: { mood: 'Reflective', color: 'bg-purple-600/40 text-purple-200 border border-purple-500/40' },
    6: { mood: 'Calm', color: 'bg-indigo-600/40 text-indigo-200 border border-indigo-500/40' },
    7: { mood: 'Balanced', color: 'bg-emerald-600/40 text-emerald-200 border border-emerald-500/40' },
    10: { mood: 'Calm', color: 'bg-indigo-600/40 text-indigo-200 border border-indigo-500/40' },
    11: { mood: 'Balanced', color: 'bg-emerald-600/40 text-emerald-200 border border-emerald-500/40' },
    14: { mood: 'Reflective', color: 'bg-purple-600/40 text-purple-200 border border-purple-500/40' },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-10 pb-28 md:pb-12 relative">
      
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-['Plus_Jakarta_Sans']">
          Your Journey
        </h2>
        <p className="text-base sm:text-lg text-slate-400 font-['Be_Vietnam_Pro']">
          A gentle reflection of your past thoughts and feelings.
        </p>
      </div>

      {/* Bento Grid Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Mood Calendar (8 Cols Desktop) */}
        <div className="md:col-span-8 bg-slate-900/90 rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Mood Rhythm
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 font-['Be_Vietnam_Pro']">
                {activeMonth}'s gentle ebb and flow.
              </p>
            </div>
            
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors cursor-pointer border border-slate-700">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors cursor-pointer border border-slate-700">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 sm:gap-3 mb-6">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
              <div key={idx} className="text-center text-xs font-semibold text-slate-500">
                {day}
              </div>
            ))}

            {/* Empty offset nodes */}
            <div className="aspect-square" />
            <div className="aspect-square" />

            {/* Day nodes 1 through 14 */}
            {Array.from({ length: 14 }).map((_, idx) => {
              const dayNum = idx + 1;
              const moodInfo = calendarMoods[dayNum];
              const isSelected = selectedCalendarDay === dayNum;

              return (
                <button
                  key={dayNum}
                  onClick={() => setSelectedCalendarDay(dayNum)}
                  className={`aspect-square rounded-full flex items-center justify-center text-xs font-semibold transition-all cursor-pointer ${
                    moodInfo ? moodInfo.color : 'bg-slate-800/60 text-slate-500 border border-slate-800'
                  } ${
                    isSelected ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900 scale-110 shadow-[0_0_12px_rgba(99,102,241,0.4)]' : 'hover:scale-105'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Calendar Legend */}
          <div className="flex justify-center flex-wrap gap-4 pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span>Calm</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Balanced</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span>Reflective</span>
            </div>
          </div>
        </div>

        {/* Saved Advice & Quick Insight (4 Cols Desktop) */}
        <div className="md:col-span-4 flex flex-col gap-5">
          
          {/* Weekly Insight Card */}
          <div className="bg-slate-900/90 rounded-3xl p-6 border border-indigo-500/30 relative overflow-hidden flex flex-col justify-between shadow-[0_0_20px_rgba(99,102,241,0.15)]">
            <div className="space-y-2 relative z-10">
              <span className="material-symbols-outlined text-indigo-400 text-2xl drop-shadow-[0_0_10px_rgba(129,140,248,0.4)]" data-weight="fill">
                spa
              </span>
              <h4 className="font-bold text-sm text-white">Weekly Insight</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                You've found more calm on days you logged morning walks.
              </p>
            </div>

            <button
              onClick={() => onSelectTab('insights')}
              className="mt-4 self-start text-xs font-bold text-indigo-300 hover:text-indigo-200 flex items-center gap-1 cursor-pointer transition-all"
            >
              <span>Read full summary</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Saved Advice Mini Card */}
          <div className="bg-slate-900/90 rounded-3xl p-5 shadow-lg border border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-indigo-400">bookmark</span>
                <span>Saved Advice</span>
              </h4>
              <span className="text-xs text-slate-500">{savedResources.length} Items</span>
            </div>

            <ul className="space-y-2">
              {savedResources.slice(0, 2).map((res) => (
                <li
                  key={res.id}
                  onClick={() => onOpenBreathing()}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/80 transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-indigo-950/80 border border-indigo-800/60 text-indigo-300 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-sm" data-weight="fill">
                      {res.icon}
                    </span>
                  </div>
                  <div className="overflow-hidden text-left">
                    <p className="text-xs font-bold text-white truncate">{res.title}</p>
                    <p className="text-[11px] text-slate-400 truncate">{res.author} • {res.duration}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Recent Entries Section */}
      <div className="space-y-6 pt-4">
        <div className="flex justify-between items-end">
          <h3 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
            Recent Entries
          </h3>
          <button
            onClick={onOpenAddEntry}
            className="text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
          >
            <span>+ Add New Entry</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {entries.map((entry) => {
            if (entry.imageUrl) {
              // Visual Photo Entry Card
              return (
                <div
                  key={entry.id}
                  className="rounded-3xl p-1 hover:-translate-y-1 transition-transform cursor-pointer group relative overflow-hidden min-h-[240px] flex flex-col justify-end shadow-lg border border-slate-800"
                >
                  <div className="absolute inset-0 -z-10">
                    <img
                      src={entry.imageUrl}
                      alt={entry.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent" />
                  </div>

                  <div className="p-6 relative z-10 text-white space-y-1">
                    <span className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">
                      {entry.date}
                    </span>
                    <h4 className="font-bold text-base text-white line-clamp-1 font-['Plus_Jakarta_Sans']">
                      {entry.title}
                    </h4>
                    <p className="text-xs text-slate-300 line-clamp-2 font-['Be_Vietnam_Pro']">
                      {entry.content}
                    </p>
                  </div>
                </div>
              );
            }

            // Standard Text Entry Card
            return (
              <div
                key={entry.id}
                className="bg-slate-900/90 rounded-3xl p-6 hover:-translate-y-1 transition-transform cursor-pointer shadow-lg border border-slate-800 hover:border-indigo-500/40 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {entry.date}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-indigo-950/80 border border-indigo-800/60 flex items-center justify-center text-indigo-300">
                      <span className="material-symbols-outlined text-sm" data-weight="fill">
                        sentiment_satisfied
                      </span>
                    </div>
                  </div>

                  <h4 className="font-bold text-base text-white font-['Plus_Jakarta_Sans'] line-clamp-1">
                    {entry.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-300 font-['Be_Vietnam_Pro'] line-clamp-3 leading-relaxed">
                    {entry.content}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                  {entry.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-800 text-slate-300 border border-slate-700/60 px-3 py-1 rounded-full text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Button (FAB) */}
      <button
        onClick={onOpenAddEntry}
        className="fixed bottom-24 md:bottom-8 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-[0_0_25px_rgba(99,102,241,0.5)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 cursor-pointer border border-indigo-400/40"
        title="Add Journal Reflection"
      >
        <span className="material-symbols-outlined text-2xl">edit</span>
      </button>

    </div>
  );
};
