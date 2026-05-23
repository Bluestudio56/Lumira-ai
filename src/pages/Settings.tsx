import { useState } from 'react';
import { User, Palette, Bell, Shield, Download, Globe, Monitor, Volume2, Mail } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function Settings() {
  const { user } = useApp();
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'appearance', icon: Palette, label: 'Appearance' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'privacy', icon: Shield, label: 'Privacy' },
    { id: 'downloads', icon: Download, label: 'Downloads' },
    { id: 'language', icon: Globe, label: 'Language' },
    { id: 'display', icon: Monitor, label: 'Display' },
    { id: 'audio', icon: Volume2, label: 'Audio' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="font-[var(--font-orbitron)] text-2xl font-bold">Settings</h1>

      <div className="flex gap-6">
        <div className="w-56 shrink-0 space-y-1">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
                activeSection === section.id
                  ? 'bg-purple/20 text-purple border border-purple/30'
                  : 'text-text-muted hover:text-text-white hover:bg-white/5'
              }`}
            >
              <section.icon size={18} />
              {section.label}
            </button>
          ))}
        </div>

        <div className="flex-1 glass-card p-6">
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-[var(--font-orbitron)] text-lg font-bold">Profile Settings</h3>

              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple to-pink-glow flex items-center justify-center text-2xl font-bold">
                  {user?.username.charAt(0)}
                </div>
                <div>
                  <button className="neon-button px-4 py-2 rounded-xl text-white text-sm font-medium">
                    Change Avatar
                  </button>
                  <p className="text-xs text-text-muted mt-2">JPG, PNG, GIF. Max 5MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-muted mb-1.5 block">Username</label>
                  <input
                    type="text"
                    defaultValue={user?.username}
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm focus:border-purple/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1.5 block">Email</label>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm focus:border-purple/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1.5 block">Display Name</label>
                  <input
                    type="text"
                    defaultValue={user?.username}
                    className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm focus:border-purple/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1.5 block">Status</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm focus:border-purple/50 focus:outline-none appearance-none cursor-pointer">
                    <option>Online</option>
                    <option>Away</option>
                    <option>Do Not Disturb</option>
                    <option>Invisible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm text-text-muted mb-1.5 block">Bio</label>
                <textarea
                  rows={3}
                  defaultValue="Owner of Lumira Launcher. Building the future of GTA Multiplayer."
                  className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm focus:border-purple/50 focus:outline-none resize-none"
                />
              </div>

              <button className="neon-button px-6 py-2.5 rounded-xl text-white text-sm font-medium">
                Save Changes
              </button>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="space-y-6">
              <h3 className="font-[var(--font-orbitron)] text-lg font-bold">Appearance</h3>

              <div>
                <p className="text-sm text-text-muted mb-3">Theme</p>
                <div className="flex gap-3">
                  {[
                    { name: 'Cyberpunk', colors: ['#8B5CF6', '#00D4FF', '#FF00E5'], active: true },
                    { name: 'Midnight', colors: ['#1E40AF', '#3B82F6', '#60A5FA'], active: false },
                    { name: 'Emerald', colors: ['#059669', '#10B981', '#34D399'], active: false },
                  ].map(theme => (
                    <button
                      key={theme.name}
                      className={`p-4 rounded-xl border transition-all ${
                        theme.active ? 'border-purple/50 bg-purple/10' : 'border-white/10 hover:border-purple/20'
                      }`}
                    >
                      <div className="flex gap-1 mb-2">
                        {theme.colors.map(c => (
                          <div key={c} className="w-6 h-6 rounded-full" style={{ background: c }} />
                        ))}
                      </div>
                      <p className="text-xs font-medium">{theme.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-text-muted mb-3">Effects</p>
                <div className="space-y-3">
                  {['Particle Effects', 'Animated Backgrounds', 'Glow Effects', 'Smooth Transitions'].map(effect => (
                    <label key={effect} className="flex items-center justify-between p-3 rounded-xl bg-white/5 cursor-pointer">
                      <span className="text-sm">{effect}</span>
                      <div className="w-10 h-5 rounded-full bg-purple/30 relative">
                        <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-purple transition-transform translate-x-5" />
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <h3 className="font-[var(--font-orbitron)] text-lg font-bold">Notification Settings</h3>
              <div className="space-y-3">
                {['Server invites', 'Friend requests', 'Premium offers', 'System updates', 'Staff mentions', 'Marketplace sales'].map(item => (
                  <label key={item} className="flex items-center justify-between p-3 rounded-xl bg-white/5 cursor-pointer">
                    <span className="text-sm">{item}</span>
                    <div className="w-10 h-5 rounded-full bg-purple/30 relative">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-purple transition-transform translate-x-5" />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeSection !== 'profile' && activeSection !== 'appearance' && activeSection !== 'notifications' && (
            <div className="flex flex-col items-center justify-center h-64 text-text-muted">
              <p className="text-lg mb-2">Coming Soon</p>
              <p className="text-sm text-text-muted/50">This section is under development.</p>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Mail size={16} />
          Support: <a href="mailto:Asturacloud@gmail.com" className="text-purple hover:underline">Asturacloud@gmail.com</a>
        </div>
        <p className="text-xs text-text-muted/30 font-[var(--font-orbitron)]">Built with ❤️ by Abdi</p>
      </div>
    </div>
  );
}
