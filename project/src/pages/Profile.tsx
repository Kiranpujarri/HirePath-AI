import { useState } from 'react';
import {
  Camera, Bell, Shield, Moon, Sun, ChevronRight, Check,
  Building2, GraduationCap, Mail, User, Save, Eye,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { mockUser, mockSkills } from '../data/mockData';

interface ProfileProps {
  onNavigate: (page: string) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
  const [darkMode, setDarkMode] = useState(true);
  const [notifs, setNotifs] = useState({ email: true, push: true, weekly: false });
  const [form, setForm] = useState({
    name: mockUser.name,
    email: mockUser.email,
    targetCompany: mockUser.targetCompany,
    skillLevel: mockUser.skillLevel,
    bio: 'Aspiring software engineer preparing for FAANG interviews. Focused on full-stack development.',
    linkedIn: 'linkedin.com/in/alexjohnson',
    github: 'github.com/alexj',
  });
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'notifications' | 'security'>('profile');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'preferences' as const, label: 'Preferences', icon: GraduationCap },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'security' as const, label: 'Security', icon: Shield },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Profile Settings</h2>
        <p className="text-slate-400">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left sidebar - stats card */}
        <div className="space-y-4">
          <Card glass className="p-5 text-center">
            <div className="relative inline-block mb-4">
              <img
                src={mockUser.avatar}
                alt={mockUser.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-blue-500/40 mx-auto"
              />
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center border-2 border-slate-950">
                <Camera className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <p className="font-bold text-white">{form.name}</p>
            <p className="text-xs text-slate-400 mt-0.5">{form.email}</p>
            <div className="mt-3 flex justify-center">
              <Badge variant="blue">{form.skillLevel.charAt(0).toUpperCase() + form.skillLevel.slice(1)}</Badge>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-left">
              {[
                { label: 'Readiness', value: mockUser.readinessScore, color: 'gradient' as const },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{stat.label}</span>
                    <span className="text-blue-400 font-medium">{stat.value}%</span>
                  </div>
                  <ProgressBar value={stat.value} color={stat.color} size="sm" />
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <p className="text-lg font-bold text-orange-400">{mockUser.streak}</p>
                  <p className="text-xs text-slate-400">Day Streak</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-emerald-400">{mockSkills.filter(s => s.status === 'strong').length}</p>
                  <p className="text-xs text-slate-400">Strong Skills</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Tab navigation */}
          <Card glass className="p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <ChevronRight className={`w-3 h-3 ml-auto ${activeTab === tab.id ? 'text-blue-400' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card glass className="p-6 space-y-5">
              <h3 className="font-semibold text-white text-lg">Personal Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-slate-700/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Target Company</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      value={form.targetCompany}
                      onChange={(e) => setForm({ ...form, targetCompany: e.target.value })}
                      placeholder="Google, Meta, Amazon..."
                      className="w-full bg-slate-700/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Current Skill Level</label>
                  <select
                    value={form.skillLevel}
                    onChange={(e) => setForm({ ...form, skillLevel: e.target.value as typeof form.skillLevel })}
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  >
                    <option value="beginner">Beginner (0–1 years)</option>
                    <option value="intermediate">Intermediate (1–3 years)</option>
                    <option value="advanced">Advanced (3+ years)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">LinkedIn</label>
                  <input
                    value={form.linkedIn}
                    onChange={(e) => setForm({ ...form, linkedIn: e.target.value })}
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">GitHub</label>
                  <input
                    value={form.github}
                    onChange={(e) => setForm({ ...form, github: e.target.value })}
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <Button variant={saved ? 'primary' : 'gradient'} onClick={handleSave} className="w-full md:w-auto">
                {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </Card>
          )}

          {activeTab === 'preferences' && (
            <Card glass className="p-6 space-y-6">
              <h3 className="font-semibold text-white text-lg">Preferences</h3>

              {/* Theme */}
              <div>
                <h4 className="text-sm font-semibold text-slate-200 mb-3">Theme</h4>
                <div className="flex gap-3">
                  {[
                    { value: true, label: 'Dark Mode', icon: Moon },
                    { value: false, label: 'Light Mode', icon: Sun },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={String(opt.value)}
                        onClick={() => setDarkMode(opt.value)}
                        className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                          darkMode === opt.value
                            ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {opt.label}
                        {darkMode === opt.value && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target company change */}
              <div>
                <h4 className="text-sm font-semibold text-slate-200 mb-3">Target Companies</h4>
                <div className="flex flex-wrap gap-2">
                  {['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Stripe', 'Airbnb', 'Netflix'].map((co) => (
                    <button
                      key={co}
                      onClick={() => setForm({ ...form, targetCompany: co })}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        form.targetCompany === co
                          ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {co}
                    </button>
                  ))}
                </div>
              </div>

              {/* Daily goal */}
              <div>
                <h4 className="text-sm font-semibold text-slate-200 mb-3">Daily Learning Goal</h4>
                <div className="flex gap-3">
                  {['30 min', '1 hour', '2 hours', '3+ hours'].map((g) => (
                    <button
                      key={g}
                      className="px-3 py-2 rounded-lg text-sm border bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all"
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <Button variant="gradient" onClick={handleSave}>
                <Save className="w-4 h-4" />
                Save Preferences
              </Button>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card glass className="p-6 space-y-5">
              <h3 className="font-semibold text-white text-lg">Notification Settings</h3>
              <div className="space-y-4">
                {[
                  { key: 'email' as const, label: 'Email Notifications', desc: 'Receive progress updates and reminders via email' },
                  { key: 'push' as const, label: 'Push Notifications', desc: 'Get notified about upcoming tests and streaks' },
                  { key: 'weekly' as const, label: 'Weekly Summary', desc: 'Get a weekly report of your progress and readiness score' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifs({ ...notifs, [item.key]: !notifs[item.key] })}
                      className={`relative w-11 h-6 rounded-full transition-colors ${notifs[item.key] ? 'bg-blue-600' : 'bg-slate-700'}`}
                    >
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifs[item.key] ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card glass className="p-6 space-y-5">
              <h3 className="font-semibold text-white text-lg">Security</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 pr-11 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                    <Eye className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
                  <input
                    type="password"
                    placeholder="Min. 8 characters"
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <Button variant="gradient">Update Password</Button>
              </div>

              <div className="pt-4 border-t border-white/5">
                <h4 className="text-sm font-semibold text-slate-200 mb-3">Active Sessions</h4>
                <div className="space-y-2">
                  {[
                    { device: 'MacBook Pro — Chrome', location: 'Mumbai, IN', time: 'Active now', current: true },
                    { device: 'iPhone 15 — Safari', location: 'Mumbai, IN', time: '2 hours ago', current: false },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                      <div>
                        <p className="text-sm text-white">{session.device}</p>
                        <p className="text-xs text-slate-400">{session.location} · {session.time}</p>
                      </div>
                      {session.current ? (
                        <Badge variant="green">Current</Badge>
                      ) : (
                        <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
