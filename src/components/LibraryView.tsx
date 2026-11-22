import React, { useState } from 'react';
import { SavedResource, NavigationTab } from '../types';
import { toggleSpeech, useSpeech } from '../lib/speech';

interface LibraryViewProps {
  resources: SavedResource[];
  onOpenBreathing: () => void;
  onSelectTab: (tab: NavigationTab) => void;
  /** Whether the backend has a voiceover key configured. `null` = unknown. */
  voiceConfigured?: boolean | null;
}

/** Spoken script for the featured guide. */
const FEATURED_SCRIPT =
  "Welcome to the 4 7 8 deep relaxation guide. Find a comfortable position, and let your shoulders soften. " +
  "Breathe in gently through your nose for four counts... hold for seven... and exhale slowly through your mouth for eight. " +
  "With every breath, let your body grow a little heavier and your mind a little quieter. Continue at your own pace.";

/** A short spoken introduction built from the resource's own details. */
function narrateResource(res: SavedResource): string {
  return (
    `${res.title}. A ${res.type.toLowerCase()} guide, ${res.duration}. ` +
    'Settle into a comfortable position, and let your shoulders drop. ' +
    'Breathe in slowly, and out. Follow along gently, and come back to your breath whenever your mind wanders.'
  );
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  resources,
  onOpenBreathing,
  onSelectTab,
  voiceConfigured = null,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const speech = useSpeech();

  const categories = ['All', 'Meditation', 'Sleep', 'Audio', 'Grounding', 'Exercise'];

  const filteredResources = resources.filter((res) => {
    const matchesCategory = selectedCategory === 'All' || res.type === selectedCategory || res.category === selectedCategory;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || res.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredKey = 'lib-featured';
  const featuredBusy = speech.key === featuredKey && speech.status !== 'idle';
  const featuredPlaying = speech.key === featuredKey && speech.status === 'playing';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 pb-28 md:pb-12">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-['Plus_Jakarta_Sans']">
          Sanctuary Library
        </h2>
        <p className="text-base sm:text-lg text-slate-400 font-['Be_Vietnam_Pro']">
          Curated audio guides, breathing exercises, and restorative reads.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audio guides, meditations, breathing routines..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-full py-3.5 pl-12 pr-4 text-sm font-['Be_Vietnam_Pro'] text-slate-200 focus:outline-none shadow-[0_0_15px_rgba(2,6,23,0.8)] placeholder-slate-500"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.3)]'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Guided Meditation Hero */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900/90 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-indigo-500/30 shadow-[0_0_25px_rgba(2,6,23,0.8)]">
        <div className="space-y-2 text-center sm:text-left max-w-lg">
          <span className="bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Featured Guide
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
            4-7-8 Deep Relaxation & Sleep Prep
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Slow your respiratory rate and signal safety to your nervous system. Narrated by Serene's spoken voice guide.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={() => toggleSpeech(featuredKey, FEATURED_SCRIPT)}
            disabled={voiceConfigured === false || (featuredBusy && !featuredPlaying)}
            className={`px-6 py-3.5 rounded-full font-semibold text-sm transition-all shrink-0 flex items-center gap-2 border border-indigo-400/30 ${
              voiceConfigured === false
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.4)] active:scale-95'
            }`}
            title={voiceConfigured === false ? 'Voiceover is not configured on the server' : undefined}
          >
            <span className="material-symbols-outlined text-xl" data-weight="fill">
              {featuredPlaying ? 'stop_circle' : 'play_arrow'}
            </span>
            <span>
              {voiceConfigured === false
                ? 'Voice unavailable'
                : featuredPlaying
                ? 'Stop Audio'
                : featuredBusy
                ? 'Loading…'
                : 'Start Audio Session'}
            </span>
          </button>

          <button
            onClick={onOpenBreathing}
            className="px-6 py-3.5 rounded-full font-semibold text-sm transition-all shrink-0 cursor-pointer flex items-center gap-2 bg-slate-900/80 text-indigo-200 border border-indigo-500/40 hover:bg-slate-800 active:scale-95"
          >
            <span className="material-symbols-outlined text-xl" data-weight="fill">self_improvement</span>
            <span>Breathing Guide</span>
          </button>
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredResources.map((res) => {
          const busy = speech.key === res.id && speech.status !== 'idle';
          const playing = speech.key === res.id && speech.status === 'playing';
          return (
          <div
            key={res.id}
            onClick={() => onOpenBreathing()}
            className="bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all cursor-pointer group flex flex-col justify-between shadow-lg"
          >
            {res.imageUrl ? (
              <div className="h-40 relative overflow-hidden">
                <img
                  src={res.imageUrl}
                  alt={res.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent" />
                <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-indigo-200 border border-slate-700 text-xs px-2.5 py-1 rounded-full font-semibold">
                  {res.duration}
                </span>
              </div>
            ) : (
              <div className="h-32 bg-slate-800/60 flex items-center justify-center relative border-b border-slate-800">
                <span className="material-symbols-outlined text-5xl text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.4)]">
                  {res.icon}
                </span>
                <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-indigo-200 border border-slate-700 text-xs px-2.5 py-1 rounded-full font-semibold">
                  {res.duration}
                </span>
              </div>
            )}

            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-indigo-300 uppercase bg-indigo-950/80 border border-indigo-800/60 px-2 py-0.5 rounded">
                    {res.type}
                  </span>
                  <span className="text-xs text-slate-400">{res.author}</span>
                </div>
                <h4 className="font-bold text-base text-white font-['Plus_Jakarta_Sans'] group-hover:text-indigo-300 transition-colors">
                  {res.title}
                </h4>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs font-semibold">
                <button
                  type="button"
                  disabled={voiceConfigured === false || (busy && !playing)}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSpeech(res.id, narrateResource(res));
                  }}
                  className={`flex items-center gap-1 transition-colors ${
                    voiceConfigured === false
                      ? 'text-slate-500 cursor-not-allowed'
                      : playing
                      ? 'text-indigo-200 cursor-pointer'
                      : 'text-indigo-400 hover:text-indigo-300 cursor-pointer'
                  }`}
                  title={voiceConfigured === false ? 'Voiceover is not configured on the server' : undefined}
                >
                  <span className="material-symbols-outlined text-sm">
                    {playing ? 'stop_circle' : 'play_circle'}
                  </span>
                  <span>
                    {voiceConfigured === false ? 'Voice off' : playing ? 'Stop' : busy ? 'Loading…' : 'Play Guide'}
                  </span>
                </button>
                <span className="material-symbols-outlined text-sm text-slate-500 hover:text-indigo-300">bookmark</span>
              </div>
            </div>
          </div>
          );
        })}
      </div>

    </div>
  );
};
