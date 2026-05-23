import { useState } from 'react';
import { Search, UserPlus, MessageSquare, Phone, MoreVertical, GamepadIcon } from 'lucide-react';
import { users } from '../data/mockData';

export default function Friends() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'online' | 'all' | 'pending'>('online');

  const friends = users.filter(u => u.id !== 'owner-001');
  const onlineFriends = friends.filter(u => u.status === 'online');
  const displayed = (tab === 'online' ? onlineFriends : friends).filter(u =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors: Record<string, string> = {
    online: 'bg-success',
    offline: 'bg-text-muted',
    away: 'bg-warning',
    dnd: 'bg-danger',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold">Friends</h1>
          <p className="text-sm text-text-muted mt-1">{onlineFriends.length} friends online</p>
        </div>
        <button className="neon-button px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2">
          <UserPlus size={16} /> Add Friend
        </button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search friends..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm placeholder:text-text-muted/50 focus:border-purple/50 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="flex gap-2">
        {(['online', 'all', 'pending'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              tab === t
                ? 'bg-purple/20 text-purple border border-purple/30'
                : 'bg-bg-card text-text-muted border border-white/10 hover:border-purple/20'
            }`}
          >
            {t} {t === 'online' && `(${onlineFriends.length})`} {t === 'all' && `(${friends.length})`} {t === 'pending' && '(0)'}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {displayed.map(friend => (
          <div key={friend.id} className="glass-card p-4 flex items-center gap-4 group transition-all hover:border-purple/40">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple/30 to-neon-blue/30 flex items-center justify-center text-lg font-bold border border-purple/20">
                {friend.username.charAt(0)}
              </div>
              <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-bg-card ${statusColors[friend.status]}`} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-[var(--font-sora)] font-semibold text-sm">{friend.username}</h3>
                {friend.isPremium && <span className="text-xs bg-purple/20 text-purple px-1.5 py-0.5 rounded-full">⭐ Premium</span>}
              </div>
              <p className="text-xs text-text-muted capitalize flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${statusColors[friend.status]}`} />
                {friend.status}
                {friend.status === 'online' && ' • Playing on Somalia City RP'}
              </p>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 rounded-lg hover:bg-purple/20 text-text-muted hover:text-purple transition-colors" title="Message">
                <MessageSquare size={18} />
              </button>
              <button className="p-2 rounded-lg hover:bg-neon-blue/20 text-text-muted hover:text-neon-blue transition-colors" title="Voice Call">
                <Phone size={18} />
              </button>
              <button className="p-2 rounded-lg hover:bg-success/20 text-text-muted hover:text-success transition-colors" title="Invite to Game">
                <GamepadIcon size={18} />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-white transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>
          </div>
        ))}

        {displayed.length === 0 && (
          <div className="glass-card p-12 text-center">
            <p className="text-text-muted">No friends found</p>
          </div>
        )}
      </div>
    </div>
  );
}
