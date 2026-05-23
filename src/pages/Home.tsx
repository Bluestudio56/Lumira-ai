import { Play, Plus, Globe, TrendingUp, Users, Server, Crown, Zap } from 'lucide-react';
import ServerCard from '../components/ServerCard';
import { useApp } from '../context/useApp';
import { announcements } from '../data/mockData';

export default function Home() {
  const { servers, user } = useApp();
  const featuredServers = servers.filter(s => s.isPremium).slice(0, 4);
  const totalPlayers = servers.reduce((a, s) => a + s.players, 0);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div
        className="relative rounded-2xl overflow-hidden p-8 md:p-12"
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(0,212,255,0.1) 50%, rgba(255,0,229,0.1) 100%)',
          border: '1px solid rgba(139,92,246,0.2)',
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-blue rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple/20 text-purple border border-purple/30">
              v2.0 — New Release
            </span>
          </div>

          <h1 className="font-[var(--font-orbitron)] text-4xl md:text-6xl font-black mb-4">
            <span className="rgb-text">LUMIRA</span>
            <span className="text-text-white"> LAUNCHER</span>
          </h1>

          <p className="text-lg md:text-xl text-text-muted max-w-2xl mb-2 font-[var(--font-sora)]">
            The Future of GTA Multiplayer
          </p>
          <p className="text-sm text-text-muted/70 max-w-xl mb-8 font-[var(--font-poppins)]">
            Play, Create, Host and Dominate. Join thousands of players in the ultimate multiplayer experience.
          </p>

          <div className="flex flex-wrap gap-3">
            <button className="neon-button px-8 py-3 rounded-xl text-white font-semibold flex items-center gap-2 text-sm">
              <Play size={18} /> PLAY NOW
            </button>
            <button className="neon-button-blue px-8 py-3 rounded-xl text-white font-semibold flex items-center gap-2 text-sm">
              <Plus size={18} /> CREATE SERVER
            </button>
            <button className="px-8 py-3 rounded-xl text-text-white font-semibold flex items-center gap-2 text-sm border border-white/20 hover:border-purple/40 hover:bg-white/5 transition-all">
              <Globe size={18} /> EXPLORE SERVERS
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Players Online', value: totalPlayers.toLocaleString(), color: 'from-purple to-purple-dark' },
          { icon: Server, label: 'Active Servers', value: servers.length.toString(), color: 'from-neon-blue to-blue-600' },
          { icon: Crown, label: 'Premium Users', value: '2,847', color: 'from-pink-glow to-purple' },
          { icon: TrendingUp, label: 'Uptime', value: '99.9%', color: 'from-success to-emerald-600' },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shrink-0`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-lg font-bold font-[var(--font-sora)]">{stat.value}</p>
              <p className="text-xs text-text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Announcements */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-[var(--font-orbitron)] text-lg font-bold flex items-center gap-2">
            <Zap size={20} className="text-warning" /> Latest News
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {announcements.slice(0, 2).map(a => (
            <div key={a.id} className="glass-card p-5 relative overflow-hidden group">
              {a.isPinned && (
                <span className="absolute top-3 right-3 text-xs bg-warning/20 text-warning px-2 py-0.5 rounded-full">📌 Pinned</span>
              )}
              <h3 className="font-[var(--font-sora)] font-semibold text-sm mb-2 group-hover:text-purple transition-colors">{a.title}</h3>
              <p className="text-xs text-text-muted line-clamp-2">{a.content}</p>
              <div className="flex items-center gap-2 mt-3 text-xs text-text-muted/60">
                <span>by {a.author}</span>
                <span>•</span>
                <span>{a.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GTA Detection */}
      {user && (
        <div className="glass-card p-5">
          <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-3 flex items-center gap-2">
            🎮 GTA Detection System
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { platform: 'Steam', status: 'Detected', icon: '🟢' },
              { platform: 'Epic Games', status: 'Detected', icon: '🟢' },
              { platform: 'Rockstar Launcher', status: 'Connected', icon: '🟢' },
            ].map(item => (
              <div key={item.platform} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-success/20">
                <span>{item.icon}</span>
                <div>
                  <p className="text-sm font-medium">{item.platform}</p>
                  <p className="text-xs text-success">{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Featured Servers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-[var(--font-orbitron)] text-lg font-bold flex items-center gap-2">
            <Crown size={20} className="text-purple" /> Featured Servers
          </h2>
          <button className="text-sm text-purple hover:text-purple/80 transition-colors">View All →</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {featuredServers.map(server => (
            <ServerCard key={server.id} server={server} />
          ))}
        </div>
      </div>
    </div>
  );
}
