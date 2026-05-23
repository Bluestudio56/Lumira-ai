import { useState } from 'react';
import { Search, Star, Download, Heart, Crown, ShoppingCart } from 'lucide-react';
import { marketplaceItems } from '../data/mockData';

const categories = ['all', 'cars', 'maps', 'scripts', 'weapons', 'clothes'] as const;
const categoryIcons: Record<string, string> = { all: '🌐', cars: '🏎️', maps: '🗺️', scripts: '📜', weapons: '🔫', clothes: '👕' };

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<typeof categories[number]>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'price'>('popular');

  const filtered = marketplaceItems
    .filter(item => category === 'all' || item.category === category)
    .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'popular') return b.downloads - a.downloads;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return a.price - b.price;
    });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold">Marketplace</h1>
          <p className="text-sm text-text-muted mt-1">Browse and download mods, cars, maps, scripts and more</p>
        </div>
        <button className="neon-button-pink px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2">
          <ShoppingCart size={16} /> Upload Mod
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[250px] relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search marketplace..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm placeholder:text-text-muted/50 focus:border-purple/50 focus:outline-none transition-colors"
          />
        </div>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'popular' | 'newest' | 'price')}
          className="px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-white text-sm focus:outline-none focus:border-purple/50 appearance-none cursor-pointer"
        >
          <option value="popular">Most Popular</option>
          <option value="newest">Newest</option>
          <option value="price">Price: Low to High</option>
        </select>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize whitespace-nowrap flex items-center gap-2 ${
              category === cat
                ? 'bg-purple/20 text-purple border border-purple/30'
                : 'bg-bg-card text-text-muted border border-white/10 hover:border-purple/20'
            }`}
          >
            {categoryIcons[cat]} {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(item => (
          <div key={item.id} className="glass-card overflow-hidden group transition-all duration-300 hover:scale-[1.02] animate-slide-up">
            <div className="relative h-40 bg-gradient-to-br from-purple/20 to-neon-blue/20 flex items-center justify-center text-6xl border-b border-purple/10">
              {item.image}
              {item.isPremium && (
                <div className="absolute top-2 right-2 bg-gradient-to-r from-purple to-pink-glow px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1">
                  <Crown size={10} /> Premium
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-[var(--font-sora)] font-semibold text-sm group-hover:text-purple transition-colors truncate">
                {item.name}
              </h3>
              <p className="text-xs text-text-muted mt-1 line-clamp-2">{item.description}</p>

              <div className="flex items-center gap-3 mt-3 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <Star size={12} className="text-warning" fill="currentColor" /> {item.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Download size={12} /> {(item.downloads / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center gap-1">
                  <Heart size={12} className="text-pink-glow" /> {(item.likes / 1000).toFixed(1)}k
                </span>
              </div>

              <div className="flex items-center justify-between mt-4">
                <span className="font-[var(--font-orbitron)] text-lg font-bold text-purple">${item.price}</span>
                <button className="neon-button px-4 py-1.5 rounded-lg text-white text-xs font-medium">
                  Get Now
                </button>
              </div>
              <p className="text-[10px] text-text-muted/50 mt-2">by {item.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
