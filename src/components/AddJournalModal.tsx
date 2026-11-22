import React, { useState } from 'react';
import { JournalEntry, MoodType } from '../types';

interface AddJournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddEntry: (entry: JournalEntry) => void;
}

export const AddJournalModal: React.FC<AddJournalModalProps> = ({
  isOpen,
  onClose,
  onAddEntry,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<MoodType>('Peaceful');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['Reflective']);
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newEntry: JournalEntry = {
      id: `j_${Date.now()}`,
      date: 'Today',
      title: title.trim(),
      content: content.trim(),
      mood,
      tags,
      imageUrl: imageUrl.trim() || undefined,
    };

    onAddEntry(newEntry);
    setTitle('');
    setContent('');
    setImageUrl('');
    setTags(['Reflective']);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 relative border border-slate-800 text-slate-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Modal Title */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Mindful Reflection
          </span>
          <h2 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
            New Journal Entry
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Entry Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. A quiet moment in the afternoon"
              className="w-full bg-slate-800/80 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-sm font-['Be_Vietnam_Pro'] text-white focus:outline-none"
              required
            />
          </div>

          {/* Mood Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">How were you feeling?</label>
            <div className="flex flex-wrap gap-2">
              {(['Peaceful', 'Calm', 'Balanced', 'Reflective', 'Overwhelmed'] as MoodType[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all border ${
                    mood === m
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.4)]'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Reflection Content */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Reflection & Thoughts</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write down what's on your mind... What brought you calm or challenge today?"
              rows={4}
              className="w-full bg-slate-800/80 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-sm font-['Be_Vietnam_Pro'] text-white focus:outline-none resize-none"
              required
            />
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Tags</label>
            <div className="flex flex-wrap gap-2 items-center">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-rose-400 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}

              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Add tag"
                  className="bg-slate-800 text-xs p-1.5 rounded-lg border border-slate-700 text-white focus:outline-none focus:border-indigo-500 w-24"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Image URL (Optional) */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Photo Reflection URL (Optional)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-slate-800/80 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-xs font-['Be_Vietnam_Pro'] text-white focus:outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3.5 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-95 transition-all cursor-pointer mt-4 border border-indigo-400/30"
          >
            Save Journal Reflection
          </button>

        </form>

      </div>
    </div>
  );
};
