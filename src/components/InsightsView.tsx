import React, { useState } from 'react';
import { InsightArticle, NavigationTab } from '../types';

interface InsightsViewProps {
  articles: InsightArticle[];
  onSelectTab: (tab: NavigationTab) => void;
  onOpenBreathing: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  articles,
  onSelectTab,
  onOpenBreathing,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  const personalizedArticle = articles.find((a) => a.isPersonalized) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== personalizedArticle?.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-10 pb-24 md:pb-12">
      
      {/* Hero Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-['Plus_Jakarta_Sans'] tracking-tight leading-tight">
          Hi there. Let's make sense of things together.
        </h2>
        <p className="text-base sm:text-lg text-slate-400 font-['Be_Vietnam_Pro'] leading-relaxed max-w-xl mx-auto">
          Mental well-being isn't a straight line. It's perfectly okay to have messy days. Here are some gentle insights to help you understand your mind a little better.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[minmax(220px,auto)]">
        
        {/* Main Personalized Card (8 Cols on Desktop) */}
        {personalizedArticle && (
          <div className="md:col-span-8 row-span-2 rounded-3xl overflow-hidden relative group min-h-[380px] sm:min-h-[440px] shadow-lg border border-slate-800">
            <div
              className="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-700 group-hover:scale-105 filter brightness-90"
              style={{
                backgroundImage: `url('${
                  personalizedArticle.imageUrl ||
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_2-D9maBQeg4UPzLzUbeoc6SKPeFyhH_bSB7qGbWPguPh-62rg98iSPn6MwMnnCjGBvi4CmrcBAfycRRQTvkyipwuWtWExEX6ZG9MRyYHRYsPQzONUfGGK9uNib3Id9zx8NIdkiEyVfancuoi_KH4O1n3iTM9zMNHTHBwnCFGyjuZ6qcQPz_Svs7ZI4EdFZnGccI3SWjT3qWG8wzxg6Pu25SEANfl2R3mypX97P_RL9p5LnkNEpMNg'
                }')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/70 to-transparent" />

            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white">
              <span className="bg-indigo-600/40 backdrop-blur-md text-indigo-200 px-4 py-1.5 rounded-full w-max text-xs sm:text-sm font-semibold mb-4 flex items-center gap-2 border border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                <span className="material-symbols-outlined text-base text-indigo-400" data-weight="fill">favorite</span>
                <span>Personalized For You</span>
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold mb-2 font-['Plus_Jakarta_Sans'] text-white">
                {personalizedArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 max-w-lg line-clamp-3 mb-6 font-['Be_Vietnam_Pro'] leading-relaxed">
                {personalizedArticle.summary}
              </p>

              <button
                onClick={() => setSelectedArticle(personalizedArticle)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-full font-semibold text-sm w-max transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.35)] cursor-pointer active:scale-95 border border-indigo-400/30"
              >
                <span>Explore Insights</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Secondary Bento Grid Articles (4 Cols Each on Desktop) */}
        {secondaryArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="md:col-span-4 row-span-1 bg-slate-900/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:bg-slate-800/80 transition-all cursor-pointer group border border-slate-800 hover:border-indigo-500/40 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] min-h-[200px]"
          >
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-3xl text-indigo-400 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(129,140,248,0.4)]">
                {article.icon || 'psychology'}
              </span>
              <span className="text-xs font-semibold text-indigo-300 bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800/60">
                {article.readTime}
              </span>
            </div>

            <div className="pt-4">
              <h4 className="text-lg font-bold text-white mb-1 font-['Plus_Jakarta_Sans'] group-hover:text-indigo-300 transition-colors">
                {article.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 font-['Be_Vietnam_Pro'] leading-relaxed">
                {article.summary}
              </p>
            </div>
          </div>
        ))}

        {/* Quick Action Breathing Insight Banner */}
        <div className="md:col-span-12 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900/80 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_0_25px_rgba(2,6,23,0.8)] border border-indigo-500/30">
          <div className="space-y-1 text-center sm:text-left">
            <span className="bg-indigo-600/30 text-indigo-300 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider border border-indigo-500/40">
              Quick Grounding Tool
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-['Plus_Jakarta_Sans'] text-white">
              Need a moment of mental stillness?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Try a 1-minute guided box breathing exercise to calm your sympathetic nervous system.
            </p>
          </div>
          <button
            onClick={onOpenBreathing}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all shrink-0 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.4)] active:scale-95 flex items-center gap-2 border border-indigo-400/30"
          >
            <span className="material-symbols-outlined text-lg" data-weight="fill">self_improvement</span>
            <span>Take a Breath Now</span>
          </button>
        </div>

      </div>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 relative border border-slate-800 text-slate-200">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {selectedArticle.imageUrl && (
              <div className="h-48 sm:h-64 rounded-2xl overflow-hidden relative border border-slate-800">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover filter brightness-90"
                />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 rounded-full">
                  {selectedArticle.category}
                </span>
                <span className="text-xs text-slate-400">{selectedArticle.readTime}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
                {selectedArticle.title}
              </h2>
            </div>

            <div className="prose prose-invert max-w-none text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-wrap font-['Be_Vietnam_Pro'] border-t border-slate-800 pt-4">
              {selectedArticle.fullContent}
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  onSelectTab('chat');
                }}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-500 transition-all cursor-pointer flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-400/30"
              >
                <span className="material-symbols-outlined text-base">chat_bubble</span>
                <span>Discuss with Serene AI</span>
              </button>

              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-full text-sm font-semibold hover:bg-slate-700 transition-all cursor-pointer border border-slate-700"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
