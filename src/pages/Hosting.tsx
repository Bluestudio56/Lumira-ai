import { Check, Zap, Shield, Server, HardDrive, Cpu, MemoryStick } from 'lucide-react';
import { hostingPlans } from '../data/mockData';

export default function Hosting() {
  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-[var(--font-orbitron)] text-3xl font-bold mb-3">
          <span className="rgb-text">Server Hosting</span>
        </h1>
        <p className="text-text-muted">
          High-performance FiveM server hosting with one-click setup, DDoS protection, and 24/7 support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hostingPlans.map(plan => (
          <div
            key={plan.id}
            className={`glass-card p-6 relative transition-all duration-300 hover:scale-[1.02] ${
              plan.isPopular ? 'border-purple/50 shadow-[0_0_30px_rgba(139,92,246,0.2)]' : ''
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple to-pink-glow px-4 py-1 rounded-full text-xs font-bold">
                ⚡ MOST POPULAR
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="font-[var(--font-orbitron)] text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-black rgb-text">${plan.price}</span>
                <span className="text-text-muted text-sm">/month</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
                <Server size={16} className="text-neon-blue shrink-0" />
                <span className="text-sm">{plan.slots} Player Slots</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
                <MemoryStick size={16} className="text-purple shrink-0" />
                <span className="text-sm">{plan.ram} RAM</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
                <Cpu size={16} className="text-pink-glow shrink-0" />
                <span className="text-sm">{plan.cpu}</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
                <HardDrive size={16} className="text-success shrink-0" />
                <span className="text-sm">{plan.storage}</span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              {plan.features.map(feature => (
                <div key={feature} className="flex items-center gap-2 text-sm text-text-muted">
                  <Check size={14} className="text-success shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                plan.isPopular
                  ? 'neon-button text-white'
                  : 'bg-white/10 text-text-white border border-white/10 hover:border-purple/30 hover:bg-white/15'
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-[var(--font-orbitron)] text-lg font-bold mb-4 flex items-center gap-2">
          <Shield size={20} className="text-neon-blue" /> All Plans Include
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Zap, label: 'One-Click Setup', desc: 'Deploy in seconds' },
            { icon: Shield, label: 'DDoS Protection', desc: 'Enterprise grade' },
            { icon: HardDrive, label: 'Auto Backups', desc: 'Never lose data' },
            { icon: Server, label: 'txAdmin', desc: 'Full panel access' },
          ].map(item => (
            <div key={item.label} className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
              <item.icon size={20} className="text-purple shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
