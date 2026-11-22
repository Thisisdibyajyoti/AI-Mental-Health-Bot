export type NavigationTab = 'home' | 'chat' | 'insights' | 'journal' | 'library' | 'profile';

export type MoodType = 'Calm' | 'Balanced' | 'Reflective' | 'Overwhelmed' | 'Peaceful' | 'Anxious';

export interface UserProfile {
  name: string;
  email: string;
  pronouns: string;
  gender: string;
  /** ISO date (YYYY-MM-DD), used to keep Serene's tone age-appropriate. */
  dateOfBirth: string;
  joinedDate: string;
  streakDays: number;
  badge: string;
  contentPreferences: string[];
  weeklyGoals: {
    journalEntriesTarget: number;
    journalEntriesCompleted: number;
    libraryReadMinutesTarget: number;
    libraryReadMinutesCompleted: number;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'serene';
  text: string;
  timestamp: string;
  moodTag?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // e.g. "Today", "Yesterday", "Oct 5"
  title: string;
  content: string;
  mood: MoodType;
  tags: string[];
  imageUrl?: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  summary: string;
  fullContent: string;
  readTime: string;
  category: string;
  isPersonalized?: boolean;
  imageUrl?: string;
  icon?: string;
  bgColor?: string;
}

export interface SavedResource {
  id: string;
  title: string;
  author: string;
  type: 'Article' | 'Meditation' | 'Audio' | 'Exercise';
  duration: string;
  icon: string;
  category: string;
  imageUrl?: string;
}

export interface SOSContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  avatarLetter: string;
  colorClass: string;
  isPrimary?: boolean;
}
