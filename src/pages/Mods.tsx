import { useState } from 'react';
import { Search, Download, Star, Trash2, RefreshCw, HardDrive } from 'lucide-react';
import { mods } from '../data/mockData';

export default function Mods() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'installed'>('all');
  const [modList, setModList] = useState(mods);

  const filtered = modList
    .filter(m => tab === 'all' || m.isInstalled)
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  const toggleInstall = (id: string) => {
    setModList(prev => prev.map(m => m.id === id ? { ...m, isInstalled: !m.isInstalled } : m));
  };

  const installedCount = modList.filter(m => m.isInstalled).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold">Mod Manager</h1>
          <p className="text-sm text-text-muted mt-1">{installedCount} mods installed</p>
        </div>
        <button className="neon-button-blue px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2">
          <RefreshCw size={16} /> Check Updates
        </button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search mods..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm placeholder:text-text-muted/50 focus:border-purple/50 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="flex gap-2">
        {(['all', 'installed'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              tab === t
                ? 'bg-purple/20 text-purple border border-purple/30'
                : 'bg-bg-card text-text-muted border border-white/10 hover:border-purple/20'
            }`}
          >
            {t} {t === 'installed' && `(${installedCount})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(mod => (
          <div key={mod.id} className="glass-card p-4 flex items-center gap-4 group transition-all hover:border-purple/40 animate-slide-up">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple/20 to-neon-blue/20 flex items-center justify-center text-3xl border border-purple/20 shrink-0">
              {mod.image}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-[var(--font-sora)] font-semibold text-sm">{mod.name}</h3>
                <span className="text-[10px] bg-white/10 text-text-muted px-1.5 py-0.5 rounded">v{mod.version}</span>
                {mod.isInstalled && (
                  <span className="text-[10px] bg-success/20 text-success px-1.5 py-0.5 rounded-full">Installed</span>
                )}
              </div>
              <p className="text-xs text-text-muted mt-1 line-clamp-1">{mod.description}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-text-muted">
                <span className="flex items-center gap-1"><Star size={12} className="text-warning" fill="currentColor" /> {mod.rating}</span>
                <span className="flex items-center gap-1"><Download size={12} /> {(mod.downloads / 1000).toFixed(0)}k</span>
                <span className="flex items-center gap-1"><HardDrive size={12} /> {mod.size}</span>
                <span className="text-text-muted/50">{mod.category}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {mod.isInstalled ? (
                <>
                  <button className="px-4 py-2 rounded-xl text-sm bg-success/20 text-success border border-success/20 font-medium">
                    Installed
                  </button>
                  <button
                    onClick={() => toggleInstall(mod.id)}
                    className="p-2 rounded-lg hover:bg-danger/20 text-text-muted hover:text-danger transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => toggleInstall(mod.id)}
                  className="neon-button px-5 py-2 rounded-xl text-white text-sm font-medium flex items-center gap-1.5"
                >
                  <Download size={14} /> Install
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
