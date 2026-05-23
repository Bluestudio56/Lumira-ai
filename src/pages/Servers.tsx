import { useState } from 'react';
import { Search, Filter, RefreshCw, Plus } from 'lucide-react';
import ServerCard from '../components/ServerCard';
import { useApp } from '../context/useApp';

export default function Servers() {
  const { servers } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'favorites' | 'premium'>('all');
  const [sortBy, setSortBy] = useState<'players' | 'ping' | 'name'>('players');

  const filtered = servers
    .filter(s => {
      if (filter === 'favorites') return s.isFavorite;
      if (filter === 'premium') return s.isPremium;
      return true;
    })
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.tags.some(t => t.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === 'players') return b.players - a.players;
      if (sortBy === 'ping') return a.ping - b.ping;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold">Server Browser</h1>
          <p className="text-sm text-text-muted mt-1">{filtered.length} servers available</p>
        </div>
        <button className="neon-button px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2">
          <Plus size={16} /> Create Server
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[250px] relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search servers, tags, game modes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm placeholder:text-text-muted/50 focus:border-purple/50 focus:outline-none transition-colors"
          />
        </div>

        <div className="flex gap-2">
          {(['all', 'favorites', 'premium'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${
                filter === f ? 'bg-purple/20 text-purple border border-purple/30' : 'bg-bg-card text-text-muted border border-white/10 hover:border-purple/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'players' | 'ping' | 'name')}
          className="px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-white text-sm focus:outline-none focus:border-purple/50 appearance-none cursor-pointer"
        >
          <option value="players">Most Players</option>
          <option value="ping">Best Ping</option>
          <option value="name">Name A-Z</option>
        </select>

        <button className="p-2.5 rounded-xl bg-bg-card border border-white/10 text-text-muted hover:text-purple hover:border-purple/20 transition-all">
          <Filter size={18} />
        </button>
        <button className="p-2.5 rounded-xl bg-bg-card border border-white/10 text-text-muted hover:text-purple hover:border-purple/20 transition-all">
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map(server => (
          <ServerCard key={server.id} server={server} />
        ))}
        {filtered.length === 0 && (
          <div className="glass-card p-12 text-center">
            <p className="text-text-muted text-lg">No servers found</p>
            <p className="text-text-muted/50 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
