import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, UserProfile, NavigationTab } from '../types';
import { toggleSpeech, clearSpeechError, useSpeech } from '../lib/speech';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  userProfile?: UserProfile;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenBreathing: () => void;
  /** Whether the backend has an AI key configured. `null` = unknown. */
  aiConfigured?: boolean | null;
  /** Whether the backend has a voiceover key configured. `null` = unknown. */
  voiceConfigured?: boolean | null;
  /** Honest error message to show when a reply could not be fetched. */
  error?: string | null;
  /** Retry the last failed message. */
  onRetry?: () => void;
  /** Dismiss the current error. */
  onDismissError?: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  onSendMessage,
  userProfile,
  onSelectTab,
  onOpenBreathing,
  aiConfigured = null,
  voiceConfigured = null,
  error = null,
  onRetry,
  onDismissError,
}) => {
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(() => localStorage.getItem('serene_voice_autospeak') === 'true');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speech = useSpeech();

  // Only messages that arrive after mount are auto-read, so opening the chat
  // does not immediately start speaking the existing history.
  const lastSpokenRef = useRef<string | null>(messages[messages.length - 1]?.id ?? null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  useEffect(() => {
    localStorage.setItem('serene_voice_autospeak', String(autoSpeak));
  }, [autoSpeak]);

  // Read new Serene replies aloud when the voice toggle is on.
  useEffect(() => {
    if (!autoSpeak) return;
    const last = messages[messages.length - 1];
    if (!last || last.sender !== 'serene' || lastSpokenRef.current === last.id) return;
    lastSpokenRef.current = last.id;
    void toggleSpeech(last.id, last.text);
  }, [messages, autoSpeak]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const textToSend = inputText.trim();
    setInputText('');
    setIsSending(true);

    try {
      await onSendMessage(textToSend);
    } catch (err) {
      console.error('Error sending message:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputText(prompt);
  };

  // Speech Recognition (Web Speech API if browser supported)
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice speech-to-text is not supported in this browser version. You can type your response below!");
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      if (isListening) {
        recognition.stop();
        setIsListening(false);
      } else {
        setIsListening(true);
        recognition.start();

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };
      }
    } catch (e) {
      console.error("Speech recognition error:", e);
      setIsListening(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-3xl mx-auto w-full bg-[#020617] relative overflow-hidden">
      
      {/* Top Bar inside Chat View */}
      <div className="px-4 py-3 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-800 border border-indigo-500/30 shrink-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv4YkqJE4Ud-v3Lo8L58sUuU31lnr-kK0Ly3U_gqYATwIse32zod3FUCr0inPx4WJK2Zxs0EtJBpqa5HjvOiXSekI41pLQh5lXKsTcLnabvt2EmH6aght-cZNok9UAtRpSz7ttvBqnPsONnGzYLhgcCckZmJoZbnYyBXY0kXXrwYOREsKSDrlbY1OrWj1jmm2YbDuXDdOA4NAmbx55b_OeZ4sAVo5wWvYK3S_zfjT6yCebMVazHiE_kQ"
              alt="Serene AI"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white font-['Plus_Jakarta_Sans']">Serene AI Companion</h2>
            <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Always listening & supportive</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Read-aloud toggle: speaks new Serene replies as they arrive. */}
          <button
            onClick={() => setAutoSpeak((v) => !v)}
            disabled={voiceConfigured === false}
            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              voiceConfigured === false
                ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                : autoSpeak
                ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-[0_0_10px_rgba(99,102,241,0.2)] cursor-pointer'
                : 'bg-slate-800 text-slate-400 border border-slate-700 cursor-pointer'
            }`}
            title={
              voiceConfigured === false
                ? 'Voiceover is not configured on the server'
                : autoSpeak
                ? 'Reading new replies aloud — click to mute'
                : 'Read new replies aloud'
            }
          >
            <span className="material-symbols-outlined text-sm">
              {autoSpeak && voiceConfigured !== false ? 'volume_up' : 'volume_off'}
            </span>
            <span className="hidden sm:inline">
              {voiceConfigured === false ? 'Voice off' : autoSpeak ? 'Read aloud' : 'Voice off'}
            </span>
          </button>

          {/* Mood Insights quick trigger */}
          <button
            onClick={() => onSelectTab('insights')}
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/80 text-indigo-300 border border-slate-700 hover:border-indigo-500/40 flex items-center gap-1 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm text-indigo-400" data-weight="fill">
              psychology
            </span>
            <span>Mood Insights</span>
          </button>
        </div>
      </div>

      {/* Honest service / error banners — never fake a reply */}
      {aiConfigured === false && (
        <div className="px-4 py-3 bg-amber-950/60 border-b border-amber-800/50 flex items-start gap-2.5 shrink-0">
          <span className="material-symbols-outlined text-amber-400 text-lg mt-0.5">warning</span>
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-amber-200">AI is not configured</p>
            <p className="text-amber-300/80">
              Add an API key to enable replies. Until then, Serene can't respond to messages.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="px-4 py-3 bg-rose-950/60 border-b border-rose-800/50 flex items-start gap-2.5 shrink-0">
          <span className="material-symbols-outlined text-rose-400 text-lg mt-0.5">error</span>
          <div className="flex-1 text-xs leading-relaxed">
            <p className="font-semibold text-rose-200">Serene couldn't reply</p>
            <p className="text-rose-300/80">{error}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onRetry && (
              <button
                onClick={onRetry}
                disabled={isSending}
                className="px-3 py-1 rounded-full text-[11px] font-semibold bg-rose-600 text-white hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Retry
              </button>
            )}
            {onDismissError && (
              <button
                onClick={onDismissError}
                className="p-1 rounded-full text-rose-300 hover:bg-rose-900/60 transition-all cursor-pointer"
                title="Dismiss"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            )}
          </div>
        </div>
      )}

      {speech.error && (
        <div className="px-4 py-3 bg-rose-950/60 border-b border-rose-800/50 flex items-start gap-2.5 shrink-0">
          <span className="material-symbols-outlined text-rose-400 text-lg mt-0.5">volume_off</span>
          <div className="flex-1 text-xs leading-relaxed">
            <p className="font-semibold text-rose-200">Voiceover unavailable</p>
            <p className="text-rose-300/80">{speech.error}</p>
          </div>
          <button
            onClick={clearSpeechError}
            className="p-1 rounded-full text-rose-300 hover:bg-rose-900/60 transition-all cursor-pointer shrink-0"
            title="Dismiss"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
        
        {messages.map((msg) => {
          const isSerene = msg.sender === 'serene';
          const isActive = speech.key === msg.id;
          const isLoading = isActive && speech.status === 'loading';
          const isPlaying = isActive && speech.status === 'playing';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[88%] sm:max-w-[80%] ${
                isSerene ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-end'
              }`}
            >
              {isSerene && (
                <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-800 border border-indigo-500/30 shrink-0 mt-1">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv4YkqJE4Ud-v3Lo8L58sUuU31lnr-kK0Ly3U_gqYATwIse32zod3FUCr0inPx4WJK2Zxs0EtJBpqa5HjvOiXSekI41pLQh5lXKsTcLnabvt2EmH6aght-cZNok9UAtRpSz7ttvBqnPsONnGzYLhgcCckZmJoZbnYyBXY0kXXrwYOREsKSDrlbY1OrWj1jmm2YbDuXDdOA4NAmbx55b_OeZ4sAVo5wWvYK3S_zfjT6yCebMVazHiE_kQ"
                    alt="Serene"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-1">
                {isSerene && (
                  <button
                    onClick={() => toggleSpeech(msg.id, msg.text)}
                    disabled={voiceConfigured === false || isLoading}
                    className={`flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full w-fit transition-all border ${
                      isPlaying
                        ? 'text-indigo-100 bg-indigo-600/40 border-indigo-400/60 cursor-pointer'
                        : isLoading
                        ? 'text-indigo-300 bg-indigo-950/60 border-indigo-800/40 cursor-wait'
                        : voiceConfigured === false
                        ? 'text-slate-500 bg-slate-900 border-slate-800 cursor-not-allowed'
                        : 'text-indigo-300 bg-indigo-950/60 border-indigo-800/40 hover:border-indigo-500/60 cursor-pointer'
                    }`}
                    title={
                      voiceConfigured === false
                        ? 'Voiceover is not configured on the server'
                        : isPlaying
                        ? 'Stop'
                        : 'Play this reply aloud'
                    }
                  >
                    <span className="material-symbols-outlined text-xs">
                      {isLoading ? 'progress_activity' : isPlaying ? 'stop_circle' : 'volume_up'}
                    </span>
                    <span>{isLoading ? 'Loading…' : isPlaying ? 'Playing' : 'Listen'}</span>
                  </button>
                )}

                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isSerene
                      ? 'bg-slate-900/90 text-slate-200 border border-slate-800/80 rounded-tl-xs shadow-[0_4px_20px_rgba(2,6,23,0.8)]'
                      : 'bg-indigo-600 text-white rounded-tr-xs shadow-[0_0_20px_rgba(99,102,241,0.3)]'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                  {msg.moodTag && (
                    <button
                      onClick={() => onSelectTab('insights')}
                      className="text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                    >
                      {msg.moodTag}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isSending && (
          <div className="flex gap-3 max-w-[80%] mr-auto items-start">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-800 border border-indigo-500/30 shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv4YkqJE4Ud-v3Lo8L58sUuU31lnr-kK0Ly3U_gqYATwIse32zod3FUCr0inPx4WJK2Zxs0EtJBpqa5HjvOiXSekI41pLQh5lXKsTcLnabvt2EmH6aght-cZNok9UAtRpSz7ttvBqnPsONnGzYLhgcCckZmJoZbnYyBXY0kXXrwYOREsKSDrlbY1OrWj1jmm2YbDuXDdOA4NAmbx55b_OeZ4sAVo5wWvYK3S_zfjT6yCebMVazHiE_kQ"
                alt="Serene"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-xs text-xs text-slate-400 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]"></span>
              <span className="ml-1 text-slate-300">Serene is reflecting...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-4 py-2 bg-[#020617] border-t border-slate-800/80 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
        <button
          onClick={() => handleQuickPrompt("I'm feeling overwhelmed with work right now.")}
          className="px-3.5 py-1.5 rounded-full text-xs bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all cursor-pointer shrink-0"
        >
          "I'm feeling overwhelmed..."
        </button>
        <button
          onClick={() => onOpenBreathing()}
          className="px-3.5 py-1.5 rounded-full text-xs bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-600/40 transition-all cursor-pointer shrink-0 flex items-center gap-1.5 font-semibold shadow-[0_0_10px_rgba(99,102,241,0.2)]"
        >
          <span className="material-symbols-outlined text-xs text-indigo-400" data-weight="fill">self_improvement</span>
          <span>Take a 1-min breath</span>
        </button>
        <button
          onClick={() => handleQuickPrompt("Can you guide me through a grounding exercise?")}
          className="px-3.5 py-1.5 rounded-full text-xs bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all cursor-pointer shrink-0"
        >
          "Guide me in grounding..."
        </button>
      </div>

      {/* Input Message Bar */}
      <form onSubmit={handleSend} className="p-3 bg-slate-900/90 border-t border-slate-800 shrink-0 mb-14 md:mb-0">
        <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 focus-within:border-indigo-500/80 rounded-full px-3 py-1.5 transition-all shadow-[0_0_15px_rgba(2,6,23,0.9)]">
          
          <button
            type="button"
            onClick={onOpenBreathing}
            className="p-1.5 text-indigo-400 hover:bg-indigo-950/60 rounded-full transition-all cursor-pointer"
            title="Open Breathing Guide"
          >
            <span className="material-symbols-outlined text-xl">add</span>
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isListening ? "Listening to your voice..." : "Share how you're feeling..."}
            className="flex-1 bg-transparent border-none text-sm font-['Be_Vietnam_Pro'] text-slate-200 focus:outline-none placeholder-slate-500 px-1"
          />

          {/* Voice Microphone Input */}
          <button
            type="button"
            onClick={toggleSpeechRecognition}
            className={`p-2 rounded-full transition-all cursor-pointer ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse shadow-[0_0_15px_rgba(225,29,72,0.5)]'
                : 'text-indigo-400 hover:bg-slate-800'
            }`}
            title="Speech to text"
          >
            <span className="material-symbols-outlined text-xl">
              {isListening ? 'mic_off' : 'mic'}
            </span>
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim() || isSending}
            className={`p-2.5 rounded-full transition-all flex items-center justify-center ${
              inputText.trim() && !isSending
                ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)] cursor-pointer active:scale-95'
                : 'bg-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>

        </div>
      </form>

    </div>
  );
};
