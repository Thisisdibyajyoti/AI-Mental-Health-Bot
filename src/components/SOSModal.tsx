import React from 'react';
import { SOSContact } from '../types';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: SOSContact[];
  onOpenBreathing: () => void;
}

export const SOSModal: React.FC<SOSModalProps> = ({
  isOpen,
  onClose,
  contacts,
  onOpenBreathing,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 relative border border-rose-900/60 text-slate-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* SOS Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-rose-400">
            <span className="material-symbols-outlined text-3xl" data-weight="fill">
              sos
            </span>
            <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-rose-400">
              Immediate Support
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            You are never alone. If you're feeling overwhelmed or in crisis, please reach out to one of these free, confidential resources or your trusted contacts.
          </p>
        </div>

        {/* Emergency Hotlines Banner */}
        <div className="bg-rose-950/40 border border-rose-800/60 rounded-2xl p-4 space-y-3">
          <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wider">
            24/7 Crisis Helplines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:988"
              className="bg-slate-900 p-3 rounded-xl border border-rose-800/50 flex items-center justify-between hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-bold text-rose-400">988 Lifeline</p>
                <p className="text-[11px] text-slate-300">Call or Text 988</p>
              </div>
              <span className="material-symbols-outlined text-rose-400 text-lg">call</span>
            </a>

            <a
              href="sms:741741?body=HOME"
              className="bg-slate-900 p-3 rounded-xl border border-rose-800/50 flex items-center justify-between hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-bold text-rose-400">Crisis Text Line</p>
                <p className="text-[11px] text-slate-300">Text HOME to 741741</p>
              </div>
              <span className="material-symbols-outlined text-rose-400 text-lg">sms</span>
            </a>
          </div>
        </div>

        {/* Personal Contacts */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Your Trusted SOS Contacts
          </h3>

          <div className="space-y-2">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 flex items-center justify-center font-bold text-xs shrink-0">
                    {contact.avatarLetter}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{contact.name}</p>
                    <p className="text-[11px] text-slate-400">{contact.relationship}</p>
                  </div>
                </div>

                <a
                  href={`tel:${contact.phone}`}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer border border-indigo-400/30"
                >
                  <span className="material-symbols-outlined text-sm">call</span>
                  <span>Call</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Grounding Action */}
        <div className="bg-slate-800/90 p-4 rounded-2xl border border-indigo-500/30 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-white">Need physical grounding right now?</p>
            <p className="text-[11px] text-slate-300">Take a 1-minute slow breathing pause.</p>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenBreathing();
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer border border-indigo-400/30 shadow-[0_0_10px_rgba(99,102,241,0.3)]"
          >
            Start Breath
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-slate-800 text-slate-300 rounded-full text-xs font-bold hover:bg-slate-700 transition-colors border border-slate-700"
        >
          Return to App
        </button>

      </div>
    </div>
  );
};
