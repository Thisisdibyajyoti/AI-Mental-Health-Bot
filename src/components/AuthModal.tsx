import React, { useState } from 'react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (profile: Partial<UserProfile>) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
}) => {
  const [mode, setMode] = useState<'welcome' | 'signup' | 'login' | 'gender'>('welcome');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('non-binary');

  if (!isOpen) return null;

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMode('gender');
  };

  const handleGenderComplete = () => {
    onLogin({
      name: name || 'Friend',
      email: email || 'user@example.com',
      gender,
      pronouns: gender === 'female' ? 'She/Her' : gender === 'male' ? 'He/Him' : 'They/Them',
    });
    onClose();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name: email ? email.split('@')[0] : 'Alex Chen',
      email: email || 'alex.chen@example.com',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-slate-800 text-slate-200 font-['Be_Vietnam_Pro']">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* STEP 1: Welcome Options */}
        {mode === 'welcome' && (
          <div className="text-center space-y-6 pt-2">
            <div className="w-20 h-20 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60 mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)]">
              <span className="material-symbols-outlined text-4xl" data-weight="fill">spa</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Welcome to Serene.ai
              </h2>
              <p className="text-sm text-slate-400">
                A safe, gentle digital sanctuary just for you to talk, reflect, and grow.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setMode('signup')}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-95 border border-indigo-400/30"
              >
                Create Account
              </button>

              <button
                onClick={() => setMode('login')}
                className="w-full py-3.5 bg-slate-800 border border-indigo-500/50 text-indigo-300 rounded-full font-semibold text-sm hover:bg-slate-700 transition-all cursor-pointer active:scale-95"
              >
                Sign In
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Sign Up Form */}
        {mode === 'signup' && (
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Join Serene
              </h2>
              <p className="text-xs text-slate-400">
                A safe space just for you to talk, reflect, and grow.
              </p>
            </div>

            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-300 mb-1 block">Your Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">person</span>
                  <input
                    type="text"
                    required
                    placeholder="How should we call you?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 mb-1 block">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">mail</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 mb-1 block">Create Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">lock</span>
                  <input
                    type="password"
                    required
                    placeholder="Make it strong"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)] mt-2 border border-indigo-400/30"
              >
                Create Account
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                onClick={() => setMode('login')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
              >
                Already have an account? Log in
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Gender / Address Selection */}
        {mode === 'gender' && (
          <div className="space-y-5 text-center">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
                How should Serene address you?
              </h2>
              <p className="text-xs text-slate-400">
                Select an option below to help Serene communicate in a way that feels most comfortable and personal to you.
              </p>
            </div>

            <div className="space-y-2 text-left">
              {[
                { label: 'Female', value: 'female' },
                { label: 'Male', value: 'male' },
                { label: 'Non-binary', value: 'non-binary' },
                { label: 'Prefer not to say', value: 'prefer-not' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  onClick={() => setGender(opt.value)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    gender === opt.value
                      ? 'border-indigo-500 bg-indigo-950/80 font-bold text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                      : 'border-slate-800 bg-slate-800/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="text-sm font-semibold">{opt.label}</span>
                  {gender === opt.value && (
                    <span className="material-symbols-outlined text-indigo-400" data-weight="fill">
                      check_circle
                    </span>
                  )}
                </label>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleGenderComplete}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-400/30"
              >
                Continue
              </button>

              <button
                onClick={handleGenderComplete}
                className="w-full py-2 text-indigo-400 font-semibold text-xs hover:text-indigo-300 cursor-pointer"
              >
                Skip for now
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Login Form */}
        {mode === 'login' && (
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60 mx-auto flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-2xl" data-weight="fill">spa</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Welcome Back
              </h2>
              <p className="text-xs text-slate-400">Sign in to continue your journey.</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-300 mb-1 block">Email</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">mail</span>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-300">Password</label>
                  <a href="#" className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">lock</span>
                  <input
                    type="password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.3)] mt-2 flex items-center justify-center gap-2 border border-indigo-400/30"
              >
                <span>Sign In</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                onClick={() => setMode('signup')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
              >
                Don't have an account? Sign Up
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
