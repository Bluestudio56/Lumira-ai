import { Heart, Signal, Users, Play, Crown } from 'lucide-react';
import type { Server } from '../types';
import { useApp } from '../context/useApp';

interface Props {
  server: Server;
}

export default function ServerCard({ server }: Props) {
  const { toggleFavorite } = useApp();
  const pingColor = server.ping < 50 ? 'text-success' : server.ping < 100 ? 'text-warning' : 'text-danger';

  return (
    <div className="glass-card p-4 transition-all duration-300 hover:scale-[1.02] group animate-slide-up relative overflow-hidden">
      {server.isPremium && (
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-purple to-pink-glow px-2 py-0.5 rounded-full text-xs font-medium">
          <Crown size={12} /> Premium
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple/20 to-neon-blue/20 flex items-center justify-center text-3xl shrink-0 border border-purple/20">
          {server.image}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-[var(--font-sora)] font-semibold text-text-white group-hover:text-purple transition-colors truncate">
            {server.name}
          </h3>
          <p className="text-xs text-text-muted mt-1 line-clamp-2">{server.description}</p>

          <div className="flex items-center gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1 text-text-muted">
              <Users size={12} className="text-neon-blue" />
              <span className="text-text-white font-medium">{server.players}</span>/{server.maxPlayers}
            </span>
            <span className={`flex items-center gap-1 ${pingColor}`}>
              <Signal size={12} />
              {server.ping}ms
            </span>
            <span className="text-text-muted">{server.gameMode}</span>
            <span className="text-text-muted">{server.region}</span>
          </div>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {server.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] bg-purple/10 text-purple border border-purple/20">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <button
            onClick={() => toggleFavorite(server.id)}
            className={`p-2 rounded-lg transition-all ${
              server.isFavorite ? 'text-pink-glow bg-pink-glow/10' : 'text-text-muted hover:text-pink-glow hover:bg-pink-glow/10'
            }`}
          >
            <Heart size={18} fill={server.isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button className="neon-button px-4 py-2 rounded-xl text-white text-sm font-medium flex items-center gap-1.5">
            <Play size={14} /> Join
          </button>
        </div>
      </div>
    </div>
  );
}
