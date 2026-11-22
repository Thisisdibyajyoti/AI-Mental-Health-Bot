import React, { useState, useEffect, useRef } from 'react';
import { toggleSpeech, prefetchSpeech, stopSpeech } from '../lib/speech';

interface BreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Whether the backend has a voiceover key configured. `null` = unknown. */
  voiceConfigured?: boolean | null;
}

type BreathingPhase = 'Inhale' | 'Hold' | 'Exhale' | 'Rest';

/** Spoken cue for each phase. Short, so it never overruns the 4-second phase. */
const PHASE_CUES: Record<BreathingPhase, string> = {
  Inhale: 'Breathe in',
  Hold: 'Hold',
  Exhale: 'Breathe out',
  Rest: 'Rest',
};

export const BreathingModal: React.FC<BreathingModalProps> = ({ isOpen, onClose, voiceConfigured = null }) => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<BreathingPhase>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [totalCyclesCompleted, setTotalCyclesCompleted] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [spokenCues, setSpokenCues] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const voiceAvailable = voiceConfigured !== false;

  // Speak the phase name (opt-in). Prefetched clips make the cues feel instant.
  const announce = (next: BreathingPhase) => {
    if (!spokenCues || !voiceAvailable) return;
    void toggleSpeech('breathing-cue', PHASE_CUES[next]);
  };

  // Play a soft soothing sine wave tone on phase changes using Web Audio API
  const playPhaseSound = (freq: number) => {
    if (!audioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 2.5);
    } catch (e) {
      console.error('Web audio error:', e);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setIsActive(false);
      setPhase('Inhale');
      setSecondsLeft(4);
      stopSpeech();
      return;
    }
    // Auto-start breathing session when modal opens
    setIsActive(true);
    announce('Inhale');
  }, [isOpen]);

  // Warm the four cue clips so the first cycle is not slowed by a network round-trip.
  useEffect(() => {
    if (!isOpen || !spokenCues || !voiceAvailable) return;
    (Object.keys(PHASE_CUES) as BreathingPhase[]).forEach((p) => {
      void prefetchSpeech(PHASE_CUES[p]);
    });
  }, [isOpen, spokenCues, voiceAvailable]);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isActive && isOpen) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev > 1) {
            return prev - 1;
          }

          // Cycle to next phase
          if (phase === 'Inhale') {
            setPhase('Hold');
            playPhaseSound(220); // Low A
            announce('Hold');
            return 4;
          } else if (phase === 'Hold') {
            setPhase('Exhale');
            playPhaseSound(174); // Solfeggio soothing frequency
            announce('Exhale');
            return 4;
          } else if (phase === 'Exhale') {
            setPhase('Rest');
            playPhaseSound(196);
            announce('Rest');
            return 4;
          } else {
            setPhase('Inhale');
            playPhaseSound(261.63); // Middle C
            announce('Inhale');
            setTotalCyclesCompleted((c) => c + 1);
            return 4;
          }
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive, isOpen, phase, audioEnabled, spokenCues, voiceAvailable]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl text-center space-y-6 relative border border-slate-800 text-slate-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-indigo-300 bg-indigo-950/80 px-3 py-1 rounded-full uppercase tracking-wider border border-indigo-800/60">
            Box Breathing 4-4-4-4
          </span>
          <h2 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
            Take a Moment to Breathe
          </h2>
          <p className="text-xs text-slate-400">
            Follow the gentle rhythm to re-center your nervous system.
          </p>
        </div>

        {/* Breathing Animation Circle */}
        <div className="py-8 flex flex-col items-center justify-center relative min-h-[220px]">
          
          {/* Outer Pulse Rings */}
          <div
            className={`w-48 h-48 sm:w-56 sm:h-56 rounded-full flex items-center justify-center transition-all duration-[4000ms] ease-in-out border-4 ${
              phase === 'Inhale'
                ? 'scale-125 bg-indigo-600/30 border-indigo-400 shadow-[0_0_40px_rgba(99,102,241,0.4)]'
                : phase === 'Hold'
                ? 'scale-125 bg-purple-600/30 border-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.4)]'
                : phase === 'Exhale'
                ? 'scale-90 bg-emerald-600/20 border-emerald-500/80 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                : 'scale-90 bg-slate-800/80 border-slate-700'
            }`}
          >
            <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-slate-900 shadow-2xl border border-slate-800 flex flex-col items-center justify-center space-y-1 p-2">
              <span className="text-xl sm:text-2xl font-bold text-indigo-400 font-['Plus_Jakarta_Sans'] tracking-wide">
                {phase}
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {secondsLeft}s
              </span>
            </div>
          </div>

        </div>

        {/* Total Cycles Badge */}
        <div className="text-xs text-slate-400 font-medium">
          Cycles completed: <span className="font-bold text-indigo-400">{totalCyclesCompleted}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all cursor-pointer flex items-center gap-2 active:scale-95 border border-indigo-400/30"
          >
            <span className="material-symbols-outlined text-lg">
              {isActive ? 'pause' : 'play_arrow'}
            </span>
            <span>{isActive ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`p-3 rounded-full border transition-all cursor-pointer ${
              audioEnabled
                ? 'bg-indigo-950 text-indigo-300 border-indigo-700/80 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
            title="Toggle soothing audio chime"
          >
            <span className="material-symbols-outlined text-xl">
              {audioEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>

          {voiceAvailable && (
            <button
              onClick={() => setSpokenCues((v) => !v)}
              className={`p-3 rounded-full border transition-all cursor-pointer ${
                spokenCues
                  ? 'bg-indigo-950 text-indigo-300 border-indigo-700/80 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title={spokenCues ? 'Spoken phase cues on' : 'Spoken phase cues off'}
            >
              <span className="material-symbols-outlined text-xl">
                {spokenCues ? 'record_voice_over' : 'voice_over_off'}
              </span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
