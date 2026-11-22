import React from 'react';

/**
 * Client-side voiceover layer.
 *
 * Spoken audio is generated server-side by `POST /api/tts` (ElevenLabs) and
 * cached here by text, so replaying a message never costs another API call.
 * Playback is a single shared channel: starting one clip stops any other, which
 * keeps the app from talking over itself. Errors are surfaced honestly instead
 * of pretending something was spoken.
 */

// Optional separately hosted backend. Empty when the API ships alongside the frontend.
const env = (import.meta as any).env as Record<string, string | undefined> | undefined;
export const API_BASE = (env?.VITE_API_URL || '').replace(/\/+$/, '');

export type SpeechStatus = 'idle' | 'loading' | 'playing';

export interface SpeechState {
  /** Identifier of the clip that is loading or playing. */
  key: string | null;
  status: SpeechStatus;
  error: string | null;
}

let state: SpeechState = { key: null, status: 'idle', error: null };
const audioCache = new Map<string, string>();
let audioEl: HTMLAudioElement | null = null;

type Listener = () => void;
const listeners = new Set<Listener>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function setState(next: SpeechState): void {
  state = next;
  emit();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getState(): SpeechState {
  return state;
}

/** React hook: which clip is loading / playing, plus the latest voiceover error. */
export function useSpeech(): SpeechState {
  return React.useSyncExternalStore(subscribe, getState, getState);
}

export function clearSpeechError(): void {
  if (state.error !== null) setState({ ...state, error: null });
}

function haltAudio(): void {
  if (audioEl) {
    audioEl.onended = null;
    audioEl.onerror = null;
    audioEl.pause();
    audioEl = null;
  }
}

/** Stop any playback and reset the playing state. */
export function stopSpeech(): void {
  haltAudio();
  if (state.key !== null || state.status !== 'idle') {
    setState({ key: null, status: 'idle', error: state.error });
  }
}

/** Fetch (or reuse) an mp3 object URL for a piece of text. */
export async function fetchSpeech(text: string, voiceId?: string): Promise<string> {
  const cacheKey = voiceId ? `${voiceId}\u0000${text}` : text;
  const cached = audioCache.get(cacheKey);
  if (cached) return cached;

  const response = await fetch(`${API_BASE}/api/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(voiceId ? { text, voiceId } : { text }),
  });

  if (!response.ok) {
    let message = `Voiceover failed (error ${response.status}).`;
    try {
      const data = await response.json();
      if (data?.message) message = data.message;
    } catch {
      /* keep the default message */
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  if (!blob.size) throw new Error('The voiceover service returned no audio.');

  const url = URL.createObjectURL(blob);
  audioCache.set(cacheKey, url);
  return url;
}

/** Warm the cache without playing — used to make short cues feel instant. */
export async function prefetchSpeech(text: string, voiceId?: string): Promise<void> {
  try {
    await fetchSpeech(text, voiceId);
  } catch {
    /* prefetch is best-effort */
  }
}

/**
 * Play `text` under `key`, or stop if that clip is already active.
 * Starting a new clip always stops the previous one.
 */
export async function toggleSpeech(key: string, text: string, voiceId?: string): Promise<void> {
  if (state.key === key && state.status !== 'idle') {
    stopSpeech();
    return;
  }

  haltAudio();
  setState({ key, status: 'loading', error: null });

  try {
    const url = await fetchSpeech(text, voiceId);
    if (state.key !== key) return; // superseded by another clip

    const audio = new Audio(url);
    audioEl = audio;
    audio.onended = () => {
      if (state.key === key) stopSpeech();
    };
    audio.onerror = () => {
      if (state.key === key) setState({ key: null, status: 'idle', error: 'Playback failed.' });
    };

    await audio.play();
    if (state.key === key) setState({ key, status: 'playing', error: null });
  } catch (err) {
    if (state.key === key) {
      setState({
        key: null,
        status: 'idle',
        error: err instanceof Error ? err.message : 'Voiceover failed.',
      });
    }
  }
}
