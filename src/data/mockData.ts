import { UserProfile, ChatMessage, JournalEntry, InsightArticle, SavedResource, SOSContact } from '../types';

export const initialUserProfile: UserProfile = {
  name: 'Alex Chen',
  email: 'alex.chen@example.com',
  pronouns: 'They/Them',
  gender: 'non-binary',
  dateOfBirth: '',
  joinedDate: 'March 2024',
  streakDays: 14,
  badge: 'Mindful Member',
  contentPreferences: ['Anxiety Management', 'Sleep Hygiene', 'Academic Stress'],
  weeklyGoals: {
    journalEntriesTarget: 5,
    journalEntriesCompleted: 3,
    libraryReadMinutesTarget: 150,
    libraryReadMinutesCompleted: 120,
  },
};

export const initialChatMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'serene',
    text: "Good morning. I noticed your breathing was a little shallow yesterday evening. How are you feeling right now as you start your day?",
    timestamp: '8:30 AM',
  },
  {
    id: '2',
    sender: 'user',
    text: "I'm feeling a bit overwhelmed with work today. Just a lot on my plate.",
    timestamp: '8:32 AM',
  },
  {
    id: '3',
    sender: 'serene',
    text: "I hear you. It's completely understandable to feel overwhelmed when there's a lot demanding your attention. Let's take a small pause together. Would you like to do a quick 1-minute box breathing session or talk through what's pressing most?",
    timestamp: '8:33 AM',
    moodTag: 'Mood Insights',
  },
];

export const initialJournalEntries: JournalEntry[] = [
  {
    id: 'j1',
    date: 'Today',
    title: 'A quiet morning walk',
    content: 'Woke up earlier than usual and decided to take a slow walk around the neighborhood. The air felt crisp and grounding. Noticed how soft the light looked on the trees.',
    mood: 'Peaceful',
    tags: ['Peaceful', 'Nature'],
  },
  {
    id: 'j2',
    date: 'Yesterday',
    title: 'Overwhelmed but managing',
    content: 'Work was intense today. Caught myself shallow breathing around 2 PM. I stepped away, used the breathing exercise, and it helped slightly to clear my head.',
    mood: 'Balanced',
    tags: ['Work', 'Stress'],
  },
  {
    id: 'j3',
    date: 'Oct 5',
    title: 'Light through the leaves',
    content: 'Took a photo reflection during my afternoon stroll. Pausing to appreciate small moments of quiet beauty really changes my perspective.',
    mood: 'Calm',
    tags: ['Reflective', 'Gratitude'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvW2mERVLP4GOik05XKXUor8fLgv2theQSYzD6EL3p2U6rUr72J-oDUeiJWc4A1rJ-Azg0vVys2uv4lb_KEPtaBdDIVsvfWdOM_FUpc0F05d0pnV9Loet1GpXA6mM8qM8peXeOpRa0rJF1-pgSuu6T9-V9p7MHFWUUh0ogYQf01iRM_1_E9f3bzuacUky7hgBCs4LObt8rbwPMGNppCa3fq6noPrwqnnrZ_IRRqeH6lkCgg1BA-SW_uQ',
  },
];

export const initialInsightArticles: InsightArticle[] = [
  {
    id: 'i1',
    title: 'Navigating Overwhelm',
    summary: "When everything feels like too much, it's a sign your nervous system is asking for a pause. Let's look at a few simple grounding techniques to help you gently re-center.",
    fullContent: `When emotional or cognitive load reaches capacity, our nervous system enters a fight-or-flight alert state. Recognizing this shift without judgment is the first step toward self-regulation.

### Key Practices for Overwhelm:
1. **The 5-4-3-2-1 Grounding Method**: Acknowledge 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.
2. **Micro-Pauses**: Step away from your computer screen for 90 seconds. Close your eyes and feel your feet flat on the ground.
3. **Task De-cluttering**: Write down everything in your mind on paper, then select just ONE small task to focus on next.`,
    readTime: '4 min read',
    category: 'Overwhelm',
    isPersonalized: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_2-D9maBQeg4UPzLzUbeoc6SKPeFyhH_bSB7qGbWPguPh-62rg98iSPn6MwMnnCjGBvi4CmrcBAfycRRQTvkyipwuWtWExEX6ZG9MRyYHRYsPQzONUfGGK9uNib3Id9zx8NIdkiEyVfancuoi_KH4O1n3iTM9zMNHTHBwnCFGyjuZ6qcQPz_Svs7ZI4EdFZnGccI3SWjT3qWG8wzxg6Pu25SEANfl2R3mypX97P_RL9p5LnkNEpMNg',
  },
  {
    id: 'i2',
    title: 'Understanding Anxiety',
    summary: "It's not just 'in your head'. Here's what's actually happening in your brain and body when worry takes over.",
    fullContent: `Anxiety is an evolutionary mechanism designed to keep us safe from physical harm. In the modern world, perceived threats—deadlines, social interactions, uncertainty—trigger the exact same hormonal rush.

Understanding the physiological loop (amygdala trigger -> cortisol release -> physical tightness) empowers us to interrupt the stress response with conscious diaphragmatic breathing.`,
    readTime: '3 min read',
    category: 'Anxiety',
    icon: 'psychology',
    bgColor: 'bg-[#cde9dd]/30',
  },
  {
    id: 'i3',
    title: 'Better Sleep Habits',
    summary: 'Creating a winding down routine for a more restful night and calmer morning transition.',
    fullContent: `Quality sleep is the bedrock of emotional resilience. Restoring healthy circadian rhythms begins long before head hits pillow.

### Nighttime Wind-down Checklist:
- Dim lights 60 minutes before sleeping.
- Avoid active work discussions or intense media.
- Try a gentle 4-7-8 breathing sequence to trigger parasympathetic activation.`,
    readTime: '5 min read',
    category: 'Sleep',
    icon: 'bedtime',
    bgColor: 'bg-[#9a9287]/20',
  },
  {
    id: 'i4',
    title: 'Mindfulness for Daily Focus',
    summary: 'Simple ways to integrate mindful awareness into daily routines like eating, walking, or drinking tea.',
    fullContent: `Mindfulness isn't limited to sitting cross-legged on a cushion. Everyday moments offer rich opportunities to cultivate presence and calm frantic mental chatter.`,
    readTime: '3 min read',
    category: 'Mindfulness',
    icon: 'self_improvement',
    bgColor: 'bg-[#c4ebdf]/40',
  },
];

export const initialSavedResources: SavedResource[] = [
  {
    id: 'sr1',
    title: 'Box Breathing Technique',
    author: 'Dr. Smith',
    type: 'Meditation',
    duration: '2 min read',
    icon: 'self_improvement',
    category: 'Calm',
  },
  {
    id: 'sr2',
    title: 'Wind-down Routine',
    author: 'Sleep Hygiene',
    type: 'Audio',
    duration: '5 min audio',
    icon: 'bedtime',
    category: 'Sleep',
  },
  {
    id: 'sr3',
    title: '10-Minute Grounding Exercise for Panic',
    author: 'Serene Guide',
    type: 'Exercise',
    duration: '10 min',
    icon: 'spa',
    category: 'Grounding',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABg80c0Tg-zNDmjZ4G3BjFdarDukzRRTfRS8yN4fEMR1pJnbL5ti6mVYAizIyQDi9bnz0W1eOKJHviY20EktAaLV5R4PXm6R6E4rb1aHriCS0nlD6O_BbFgoy87KL8imXTxJQVpr9cgxtgf0Sw6jmO6-R9g5Eo1DYFYJ4oNWPMLngXEqSmtNc_t-AJYw_FfTq-vlbeDLkDste0pZCAqoUDN5_d9smGtn-ct6-2U79ODTMWGMk6Ta9pDA',
  },
];

export const initialSOSContacts: SOSContact[] = [
  {
    id: 'sos1',
    name: 'Mom',
    relationship: 'Primary Emergency Contact',
    phone: '+1 (555) 234-5678',
    avatarLetter: 'M',
    colorClass: 'bg-[#b8c0ff] text-[#0c154b]',
    isPrimary: true,
  },
  {
    id: 'sos2',
    name: 'Therapist (Dr. Smith)',
    relationship: 'Professional Support',
    phone: '+1 (555) 876-5432',
    avatarLetter: 'T',
    colorClass: 'bg-[#86c0cc] text-[#074f59]',
  },
  {
    id: 'sos3',
    name: '988 Lifeline',
    relationship: 'Suicide & Crisis Support (24/7)',
    phone: '988',
    avatarLetter: 'S',
    colorClass: 'bg-[#ffdad6] text-[#ba1a1a]',
  },
];
