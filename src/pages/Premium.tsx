import { useState } from 'react';
import { Crown, Zap, Download, Server, Palette, Sparkles, Gift, Check, Ticket } from 'lucide-react';

const benefits = [
  { icon: Download, title: 'Faster Downloads', desc: 'Priority download speeds for mods and updates', color: 'text-neon-blue' },
  { icon: Server, title: 'Exclusive Servers', desc: 'Access premium-only servers with less lag', color: 'text-purple' },
  { icon: Palette, title: 'Custom Profile', desc: 'Customize your profile with themes and banners', color: 'text-pink-glow' },
  { icon: Sparkles, title: 'Animated Avatar', desc: 'Stand out with animated profile pictures', color: 'text-warning' },
  { icon: Zap, title: 'RGB Username', desc: 'Your name shines with rainbow colors', color: 'text-success' },
  { icon: Crown, title: 'Premium Badge', desc: 'Exclusive badge shown everywhere', color: 'text-purple' },
  { icon: Gift, title: 'Free Boosts', desc: 'Boost servers for free every month', color: 'text-neon-blue' },
];

export default function Premium() {
  const [redeemCode, setRedeemCode] = useState('');
  const [redeemStatus, setRedeemStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleRedeem = () => {
    if (redeemCode.trim().length > 0) {
      setRedeemStatus('success');
      setTimeout(() => setRedeemStatus('idle'), 3000);
    } else {
      setRedeemStatus('error');
      setTimeout(() => setRedeemStatus('idle'), 3000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-purple/20 text-purple px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-purple/30">
          <Crown size={16} /> Premium Membership
        </div>
        <h1 className="font-[var(--font-orbitron)] text-3xl md:text-4xl font-bold mb-3">
          Upgrade to <span className="rgb-text">Premium</span>
        </h1>
        <p className="text-text-muted">
          Unlock exclusive features, faster downloads, and premium servers. Stand out in the community.
        </p>
      </div>

      {/* Premium Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <div className="glass-card p-6 relative">
          <h3 className="font-[var(--font-orbitron)] text-xl font-bold mb-1">Monthly</h3>
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-4xl font-black text-purple">$9.99</span>
            <span className="text-text-muted text-sm">/month</span>
          </div>
          <ul className="space-y-2 mb-6">
            {benefits.slice(0, 5).map(b => (
              <li key={b.title} className="flex items-center gap-2 text-sm text-text-muted">
                <Check size={14} className="text-success" /> {b.title}
              </li>
            ))}
          </ul>
          <button className="w-full neon-button py-3 rounded-xl text-white font-semibold text-sm">
            Subscribe Monthly
          </button>
        </div>

        <div className="glass-card p-6 relative border-purple/50 shadow-[0_0_30px_rgba(139,92,246,0.2)]">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple to-pink-glow px-4 py-1 rounded-full text-xs font-bold">
            SAVE 40%
          </div>
          <h3 className="font-[var(--font-orbitron)] text-xl font-bold mb-1">Yearly</h3>
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-4xl font-black rgb-text">$71.88</span>
            <span className="text-text-muted text-sm">/year</span>
          </div>
          <ul className="space-y-2 mb-6">
            {benefits.map(b => (
              <li key={b.title} className="flex items-center gap-2 text-sm text-text-muted">
                <Check size={14} className="text-success" /> {b.title}
              </li>
            ))}
          </ul>
          <button className="w-full neon-button-pink py-3 rounded-xl text-white font-semibold text-sm">
            Subscribe Yearly
          </button>
        </div>
      </div>

      {/* Benefits */}
      <div>
        <h2 className="font-[var(--font-orbitron)] text-xl font-bold text-center mb-6">Premium Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {benefits.map(benefit => (
            <div key={benefit.title} className="glass-card p-5 text-center group transition-all hover:scale-[1.03]">
              <benefit.icon size={32} className={`${benefit.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
              <h3 className="font-[var(--font-sora)] font-semibold text-sm mb-1">{benefit.title}</h3>
              <p className="text-xs text-text-muted">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Redeem Code */}
      <div className="glass-card p-6 max-w-lg mx-auto">
        <h3 className="font-[var(--font-orbitron)] text-lg font-bold mb-4 flex items-center gap-2">
          <Ticket size={20} className="text-warning" /> Redeem Code
        </h3>
        <div className="flex gap-3">
          <input
            type="text"
            value={redeemCode}
            onChange={e => setRedeemCode(e.target.value)}
            placeholder="Enter premium code..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-bg-card border border-purple/20 text-text-white text-sm placeholder:text-text-muted/50 focus:border-purple/50 focus:outline-none transition-colors"
          />
          <button onClick={handleRedeem} className="neon-button px-6 py-2.5 rounded-xl text-white text-sm font-medium">
            Redeem
          </button>
        </div>
        {redeemStatus === 'success' && (
          <p className="text-success text-sm mt-3 animate-slide-up">Premium activated successfully!</p>
        )}
        {redeemStatus === 'error' && (
          <p className="text-danger text-sm mt-3 animate-slide-up">Invalid code. Please try again.</p>
        )}
      </div>
    </div>
  );
}
