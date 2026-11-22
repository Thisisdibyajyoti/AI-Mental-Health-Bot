import React, { useState } from 'react';

export interface OnboardingDetails {
  name: string;
  dateOfBirth: string;
  gender: string;
}

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (details: OnboardingDetails) => void;
}

const GENDER_OPTIONS = [
  { label: 'Female', value: 'female' },
  { label: 'Male', value: 'male' },
  { label: 'Non-binary', value: 'non-binary' },
  { label: 'Prefer not to say', value: 'prefer-not' },
];

/**
 * First-run setup. Serene asks for a name, date of birth and gender once, so she
 * can address the user properly and pitch her tone at the right life stage.
 *
 * The answers stay in the browser (localStorage). They are only shared with the
 * backend as part of a chat request, so the reply can be personalised.
 */
export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('prefer-not');
  const [showErrors, setShowErrors] = useState(false);

  if (!isOpen) return null;

  const today = new Date().toISOString().slice(0, 10);
  const nameOk = name.trim().length > 0;
  const dobOk = dateOfBirth.length > 0 && dateOfBirth <= today;
  const canContinue = nameOk && dobOk;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canContinue) {
      setShowErrors(true);
      return;
    }
    onComplete({ name: name.trim(), dateOfBirth, gender });
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-800 text-slate-200 font-['Be_Vietnam_Pro'] my-8">
        <div className="text-center space-y-2">
          <div className="w-20 h-20 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60 mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <span className="material-symbols-outlined text-4xl" data-weight="fill">spa</span>
          </div>
          <h2 className="text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
            Welcome to Serene.ai
          </h2>
          <p className="text-sm text-slate-400">
            A few details so I can support you properly. I'll only ask once.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-7">
          <div>
            <label className="text-xs font-bold text-slate-300 mb-1 block">Your Name</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">person</span>
              <input
                type="text"
                placeholder="What should I call you?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 mb-1 block">Date of Birth</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">cake</span>
              <input
                type="date"
                max={today}
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none [color-scheme:dark]"
              />
            </div>
            {showErrors && !dobOk && (
              <p className="text-[11px] text-rose-300 pt-1">Please enter your date of birth.</p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 mb-1 block">Gender</label>
            <div className="grid grid-cols-2 gap-2">
              {GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGender(opt.value)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    gender === opt.value
                      ? 'border-indigo-500 bg-indigo-950/80 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                      : 'border-slate-800 bg-slate-800/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!canContinue && showErrors}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-full font-semibold text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-95 border border-indigo-400/30"
          >
            Continue
          </button>

          <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            These details stay on this device and are only used to personalise my replies.
            You can change them later in your profile.
          </p>
        </form>
      </div>
    </div>
  );
};
