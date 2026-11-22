import React, { useState } from 'react';
import { UserProfile, SOSContact, SavedResource } from '../types';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  sosContacts: SOSContact[];
  onAddSOSContact: (contact: SOSContact) => void;
  savedResources: SavedResource[];
  onOpenBreathing: () => void;
  onSignOut: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  onUpdateProfile,
  sosContacts,
  onAddSOSContact,
  savedResources,
  onOpenBreathing,
  onSignOut,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [pronouns, setPronouns] = useState(userProfile.pronouns);
  const [preferences, setPreferences] = useState<string[]>(userProfile.contentPreferences);
  const [newPrefInput, setNewPrefInput] = useState('');
  const [showAddPref, setShowAddPref] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New SOS Contact Form state
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactRelation, setContactRelation] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      pronouns,
      contentPreferences: preferences,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleAddPreference = () => {
    if (newPrefInput.trim() && !preferences.includes(newPrefInput.trim())) {
      setPreferences([...preferences, newPrefInput.trim()]);
      setNewPrefInput('');
      setShowAddPref(false);
    }
  };

  const handleRemovePreference = (pref: string) => {
    setPreferences(preferences.filter((p) => p !== pref));
  };

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;

      const newContact: SOSContact = {
      id: Date.now().toString(),
      name: contactName.trim(),
      relationship: contactRelation.trim() || 'Emergency Contact',
      phone: contactPhone.trim(),
      avatarLetter: contactName.trim()[0].toUpperCase(),
      colorClass: 'bg-indigo-950 text-indigo-300 border border-indigo-800/60',
    };

    onAddSOSContact(newContact);
    setContactName('');
    setContactRelation('');
    setContactPhone('');
    setShowAddContact(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 pb-28 md:pb-12">
      
      {/* Profile Header Bento */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Main User Card (8 Cols Desktop) */}
        <div className="md:col-span-8 bg-slate-900/90 rounded-3xl shadow-lg border border-slate-800 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-800 shadow-md shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxjYS1djCgIAFLU9MbepKL2J7wCJKgeWdYVo36HH8NLp6wOS8DnR9ms4Xotdp-pAAcY7AWJeskpZgWshYO6iU9dWnbpBoFOJqoJ2bwm4LH1a0pdy6b3leYxuz76vUqdwjJ8HyJMu1rHIOjRxC6whznkzj8h3P6Li1bpswi1GyMROjFs3PM68eFtk58T6MdMsCk73oQFMTwmjsTZPBAaMnrHVR2kmqwGmd419LbZwXUEsQFjBE2IZlPxg"
                alt={userProfile.name}
                className="w-full h-full object-cover filter brightness-90"
              />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
                {userProfile.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">Joined {userProfile.joinedDate}</p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-800/60 text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">spa</span>
                  <span>{userProfile.badge}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 text-xs font-bold">
                  <span className="material-symbols-outlined text-sm" data-weight="fill">local_fire_department</span>
                  <span>{userProfile.streakDays} Day Streak</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Goals Progress (4 Cols Desktop) */}
        <div className="md:col-span-4 bg-slate-900/90 rounded-3xl shadow-lg border border-slate-800 p-6 flex flex-col justify-center space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weekly Goals</h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-200">Journal Entries</span>
                <span className="text-indigo-400">
                  {userProfile.weeklyGoals.journalEntriesCompleted}/{userProfile.weeklyGoals.journalEntriesTarget}
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                  style={{
                    width: `${(userProfile.weeklyGoals.journalEntriesCompleted / userProfile.weeklyGoals.journalEntriesTarget) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-200">Library Read</span>
                <span className="text-indigo-400">
                  {userProfile.weeklyGoals.libraryReadMinutesCompleted}m
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  style={{
                    width: `${(userProfile.weeklyGoals.libraryReadMinutesCompleted / userProfile.weeklyGoals.libraryReadMinutesTarget) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Main CMS Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Personalized Experience Form */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-5 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-400 text-2xl">tune</span>
            <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
              Personalized Experience
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Tailor Serene to better suit your mental well-being journey.
          </p>

          <form onSubmit={handleSavePreferences} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-sm font-['Be_Vietnam_Pro'] text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Pronouns</label>
              <select
                value={pronouns}
                onChange={(e) => setPronouns(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700 focus:border-indigo-500 rounded-xl p-3 text-sm font-['Be_Vietnam_Pro'] text-white focus:outline-none cursor-pointer"
              >
                <option value="They/Them" className="bg-slate-900">They/Them</option>
                <option value="She/Her" className="bg-slate-900">She/Her</option>
                <option value="He/Him" className="bg-slate-900">He/Him</option>
                <option value="Prefer not to say" className="bg-slate-900">Prefer not to say</option>
              </select>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="text-xs font-bold text-slate-300">Content Preferences</label>
              <div className="flex flex-wrap gap-2">
                {preferences.map((pref) => (
                  <span
                    key={pref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-xs font-semibold"
                  >
                    <span>{pref}</span>
                    <button
                      type="button"
                      onClick={() => handleRemovePreference(pref)}
                      className="text-indigo-400 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}

                {showAddPref ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={newPrefInput}
                      onChange={(e) => setNewPrefInput(e.target.value)}
                      placeholder="e.g. Sleep Routine"
                      className="bg-slate-800 text-xs p-1.5 rounded-lg border border-indigo-500 text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddPreference}
                      className="px-2 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-indigo-500"
                    >
                      Add
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowAddPref(true)}
                    className="px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    + Add More
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] active:scale-95 transition-all cursor-pointer mt-4 border border-indigo-400/30"
            >
              Save Preferences
            </button>

            {savedSuccess && (
              <p className="text-xs text-emerald-400 font-semibold text-center animate-fade-in">
                ✓ Preferences updated successfully!
              </p>
            )}
          </form>
        </div>

        {/* Account Security & SOS Contacts */}
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-5 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-400 text-2xl">shield_lock</span>
            <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
              Account Security & SOS
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Manage your credentials and trusted emergency contacts.
          </p>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700/60">
              <div>
                <p className="text-xs font-bold text-white">Email Address</p>
                <p className="text-xs text-slate-400">{userProfile.email}</p>
              </div>
              <button
                type="button"
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700/60">
              <div>
                <p className="text-xs font-bold text-white">Password</p>
                <p className="text-xs text-slate-400">Last changed 3 months ago</p>
              </div>
              <button
                type="button"
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                Update
              </button>
            </div>

            {/* SOS Contacts List */}
            <div className="pt-2 border-t border-slate-800 space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-200">SOS Contacts</h4>
                <button
                  type="button"
                  onClick={() => setShowAddContact(!showAddContact)}
                  className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">add_circle</span>
                  <span>{showAddContact ? 'Cancel' : 'Add Contact'}</span>
                </button>
              </div>

              {showAddContact && (
                <form onSubmit={handleCreateContact} className="bg-slate-800/90 p-3 rounded-2xl space-y-2 border border-indigo-500/30">
                  <input
                    type="text"
                    placeholder="Contact Name (e.g. Sister)"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Relationship (e.g. Personal Contact)"
                    value={contactRelation}
                    onChange={(e) => setContactRelation(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 rounded-xl cursor-pointer"
                  >
                    Save SOS Contact
                  </button>
                </form>
              )}

              <div className="space-y-2">
                {sosContacts.map((contact) => (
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
                        <p className="text-[11px] text-slate-400">{contact.relationship} • {contact.phone}</p>
                      </div>
                    </div>
                    <a
                      href={`tel:${contact.phone}`}
                      className="p-2 text-indigo-400 hover:bg-slate-700 rounded-full transition-colors"
                      title="Call Contact"
                    >
                      <span className="material-symbols-outlined text-sm">call</span>
                    </a>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Saved Resources Preview (Full Width Desktop) */}
        <div className="md:col-span-2 bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4 shadow-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-400 text-2xl" data-weight="fill">
                bookmark
              </span>
              <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Saved Resources
              </h3>
            </div>
            <button
              onClick={onOpenBreathing}
              className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
            >
              Take a Breath Session
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {savedResources.map((res) => (
              <div
                key={res.id}
                onClick={onOpenBreathing}
                className="p-4 rounded-2xl border border-slate-800 hover:border-indigo-500/40 hover:shadow-md transition-all cursor-pointer bg-slate-800/50 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg text-indigo-400" data-weight="fill">
                    {res.icon}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-indigo-300 bg-indigo-950/80 border border-indigo-800/60 px-2 py-0.5 rounded">
                    {res.type}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white line-clamp-2">{res.title}</h4>
                <p className="text-[11px] text-slate-400">{res.author} • {res.duration}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Sign Out Button */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onSignOut}
          className="text-rose-400 hover:text-rose-300 font-bold text-sm px-6 py-3 rounded-full hover:bg-rose-950/30 border border-rose-900/40 hover:border-rose-700/60 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
          <span>Sign Out / Switch Profile</span>
        </button>
      </div>

    </div>
  );
};
