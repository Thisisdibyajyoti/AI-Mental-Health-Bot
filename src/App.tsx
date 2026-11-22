import React, { useState, useEffect } from 'react';
import {
  NavigationTab,
  UserProfile,
  ChatMessage,
  JournalEntry,
  InsightArticle,
  SavedResource,
  SOSContact,
  MoodType,
} from './types';
import {
  initialUserProfile,
  initialChatMessages,
  initialJournalEntries,
  initialInsightArticles,
  initialSavedResources,
  initialSOSContacts,
} from './data/mockData';

import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { ChatView } from './components/ChatView';
import { InsightsView } from './components/InsightsView';
import { JournalView } from './components/JournalView';
import { LibraryView } from './components/LibraryView';
import { ProfileView } from './components/ProfileView';

import { BreathingModal } from './components/BreathingModal';
import { SOSModal } from './components/SOSModal';
import { AddJournalModal } from './components/AddJournalModal';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal, OnboardingDetails } from './components/OnboardingModal';

import { API_BASE } from './lib/speech';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');

  // Persistence State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('serene_user_profile');
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('serene_chat_messages');
    return saved ? JSON.parse(saved) : initialChatMessages;
  });

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('serene_journal_entries');
    return saved ? JSON.parse(saved) : initialJournalEntries;
  });

  const [sosContacts, setSosContacts] = useState<SOSContact[]>(() => {
    const saved = localStorage.getItem('serene_sos_contacts');
    return saved ? JSON.parse(saved) : initialSOSContacts;
  });

  // Modal Controllers
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isAddJournalOpen, setIsAddJournalOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // First-run setup: Serene asks for name, date of birth and gender once.
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(
    () => localStorage.getItem('serene_onboarded') !== 'true',
  );

  // Chat service status. `null` means "unknown / could not check".
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  // Voiceover (text-to-speech) status. `null` means "unknown / could not check".
  const [voiceConfigured, setVoiceConfigured] = useState<boolean | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);

  // Ask the backend whether the AI and voiceover are configured, so we can warn
  // instead of guessing.
  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE}/api/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        if (cancelled) return;
        setAiConfigured(!!data?.services?.chat);
        setVoiceConfigured(!!data?.services?.voiceover);
      })
      .catch(() => {
        if (cancelled) return;
        setAiConfigured(null);
        setVoiceConfigured(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('serene_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('serene_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('serene_journal_entries', JSON.stringify(journalEntries));
  }, [journalEntries]);

  useEffect(() => {
    localStorage.setItem('serene_sos_contacts', JSON.stringify(sosContacts));
  }, [sosContacts]);

  // Request a reply from the backend. On failure we surface an honest error
  // instead of inventing a canned "Serene" message.
  const requestReply = async (text: string, history: ChatMessage[]) => {
    setChatError(null);
    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history, userProfile }),
      });

      const data = await response.json().catch(() => ({} as any));

      if (!response.ok) {
        if (data?.error === 'not_configured') setAiConfigured(false);
        throw new Error(data?.message || `Serene could not reply right now (error ${response.status}).`);
      }

      const sereneMsg: ChatMessage = {
        id: `msg_serene_${Date.now()}`,
        sender: 'serene',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        moodTag: data.suggestedMood ? `${data.suggestedMood} Mood` : undefined,
      };
      setChatMessages((prev) => [...prev, sereneMsg]);
      setPendingMessage(null);
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Serene could not reply right now. Please check your connection and try again.';
      setChatError(message);
      setPendingMessage(text);
    }
  };

  // Handle Sending Messages to the Serene API
  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    await requestReply(text, nextHistory);
  };

  // Retry the message that failed (without adding a duplicate user bubble).
  const handleRetryMessage = async () => {
    if (!pendingMessage) return;
    await requestReply(pendingMessage, chatMessages);
  };

  // Quick Mood Logging from Home
  const handleLogQuickMood = (mood: MoodType) => {
    const newEntry: JournalEntry = {
      id: `j_${Date.now()}`,
      date: 'Today',
      title: `Quick Mood Log: ${mood}`,
      content: `I checked in today feeling ${mood.toLowerCase()}. Taking a moment to acknowledge this feeling gently.`,
      mood,
      tags: [mood, 'Check-in'],
    };

    setJournalEntries((prev) => [newEntry, ...prev]);
    setUserProfile((prev) => ({
      ...prev,
      weeklyGoals: {
        ...prev.weeklyGoals,
        journalEntriesCompleted: prev.weeklyGoals.journalEntriesCompleted + 1,
      },
    }));
  };

  // Add Journal Entry Handler
  const handleAddJournalEntry = (entry: JournalEntry) => {
    setJournalEntries((prev) => [entry, ...prev]);
    setUserProfile((prev) => ({
      ...prev,
      weeklyGoals: {
        ...prev.weeklyGoals,
        journalEntriesCompleted: prev.weeklyGoals.journalEntriesCompleted + 1,
      },
    }));
  };

  // Update Profile Handler
  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  // Add SOS Contact Handler
  const handleAddSOSContact = (contact: SOSContact) => {
    setSosContacts((prev) => [...prev, contact]);
  };

  // Login / Auth Handler
  const handleLogin = (profile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...profile,
    }));
  };

  // Save the first-run answers and remember that setup is done on this device.
  const handleCompleteOnboarding = ({ name, dateOfBirth, gender }: OnboardingDetails) => {
    setUserProfile((prev) => ({
      ...prev,
      name,
      dateOfBirth,
      gender,
      pronouns: gender === 'female' ? 'She/Her' : gender === 'male' ? 'He/Him' : 'They/Them',
      joinedDate: new Date().toLocaleDateString([], { month: 'long', year: 'numeric' }),
    }));
    localStorage.setItem('serene_onboarded', 'true');
    setIsOnboardingOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-['Be_Vietnam_Pro'] antialiased flex flex-col selection:bg-indigo-500/30 selection:text-white relative overflow-x-hidden">
      {/* Background ambient radial glows for Sleek Interface theme */}
      <div className="fixed -top-24 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed top-1/2 right-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed -bottom-24 left-1/3 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[140px] pointer-events-none z-0"></div>

      {/* Persistent App Header */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onOpenSOS={() => setIsSOSOpen(true)}
        />

        {/* Main View Router */}
        <main className="flex-1 w-full pb-20 md:pb-8">
          {currentTab === 'home' && (
            <HomeView
              onSelectTab={setCurrentTab}
              onOpenBreathing={() => setIsBreathingOpen(true)}
              userName={userProfile.name}
              onLogQuickMood={handleLogQuickMood}
            />
          )}

          {currentTab === 'chat' && (
            <ChatView
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              userProfile={userProfile}
              onSelectTab={setCurrentTab}
              onOpenBreathing={() => setIsBreathingOpen(true)}
              aiConfigured={aiConfigured}
              voiceConfigured={voiceConfigured}
              error={chatError}
              onRetry={pendingMessage ? handleRetryMessage : undefined}
              onDismissError={() => setChatError(null)}
            />
          )}

          {currentTab === 'insights' && (
            <InsightsView
              articles={initialInsightArticles}
              onSelectTab={setCurrentTab}
              onOpenBreathing={() => setIsBreathingOpen(true)}
            />
          )}

          {currentTab === 'journal' && (
            <JournalView
              entries={journalEntries}
              savedResources={initialSavedResources}
              onOpenAddEntry={() => setIsAddJournalOpen(true)}
              onSelectTab={setCurrentTab}
              onOpenBreathing={() => setIsBreathingOpen(true)}
            />
          )}

          {currentTab === 'library' && (
            <LibraryView
              resources={initialSavedResources}
              onOpenBreathing={() => setIsBreathingOpen(true)}
              onSelectTab={setCurrentTab}
              voiceConfigured={voiceConfigured}
            />
          )}

          {currentTab === 'profile' && (
            <ProfileView
              userProfile={userProfile}
              onUpdateProfile={handleUpdateProfile}
              sosContacts={sosContacts}
              onAddSOSContact={handleAddSOSContact}
              savedResources={initialSavedResources}
              onOpenBreathing={() => setIsBreathingOpen(true)}
              onSignOut={() => setIsAuthOpen(true)}
            />
          )}
        </main>

        {/* Persistent Bottom Navigation Bar for Mobile */}
        <BottomNav
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
        />
      </div>

      {/* Global Interactive Modals */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={handleCompleteOnboarding}
      />

      <BreathingModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
        voiceConfigured={voiceConfigured}
      />

      <SOSModal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        contacts={sosContacts}
        onOpenBreathing={() => setIsBreathingOpen(true)}
      />

      <AddJournalModal
        isOpen={isAddJournalOpen}
        onClose={() => setIsAddJournalOpen(false)}
        onAddEntry={handleAddJournalEntry}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

    </div>
  );
}
