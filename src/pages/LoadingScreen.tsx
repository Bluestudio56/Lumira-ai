import { useState, useEffect, useMemo } from 'react';

const messages = [
  'Syncing Servers...',
  'Loading Assets...',
  'Connecting to Lumira Cloud...',
  'Preparing Multiplayer...',
  'Initializing Anti-Cheat...',
  'Loading Mods...',
  'Ready to Launch!',
];

function generateParticles(count: number) {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push({
      width: ((i * 7 + 3) % 6) + 2,
      height: ((i * 5 + 1) % 6) + 2,
      left: ((i * 37 + 13) % 100),
      top: ((i * 53 + 7) % 100),
      delay: ((i * 11 + 5) % 30) / 10,
      duration: ((i * 17 + 3) % 40) / 10 + 3,
      colorIndex: i % 3,
    });
  }
  return result;
}

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const particles = useMemo(() => generateParticles(20), []);
  const colors = ['#8B5CF6', '#00D4FF', '#FF00E5'];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 800);
    return () => clearInterval(msgInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-bg-primary flex flex-col items-center justify-center">
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20 animate-float"
            style={{
              width: p.width + 'px',
              height: p.height + 'px',
              background: colors[p.colorIndex],
              left: p.left + '%',
              top: p.top + '%',
              animationDelay: p.delay + 's',
              animationDuration: p.duration + 's',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple to-neon-blue flex items-center justify-center animate-glow-pulse mb-8">
          <span className="text-4xl font-black font-[var(--font-orbitron)]">L</span>
        </div>

        <h1 className="font-[var(--font-orbitron)] text-4xl font-black mb-2 rgb-text">LUMIRA</h1>
        <p className="font-[var(--font-orbitron)] text-lg text-text-muted tracking-[0.3em] mb-12">LAUNCHER</p>

        <div className="w-80 h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
          <div
            className="h-full rounded-full transition-all duration-100 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8B5CF6, #00D4FF, #FF00E5)',
              boxShadow: '0 0 20px rgba(139,92,246,0.5)',
            }}
          />
        </div>

        <p className="text-sm text-text-muted font-[var(--font-sora)]">{messages[messageIndex]}</p>
        <p className="text-xs text-text-muted/50 mt-2">{progress}%</p>
      </div>

      <p className="absolute bottom-8 text-xs text-text-muted/30 font-[var(--font-orbitron)]">
        Launch Your World.
      </p>
    </div>
  );
}
