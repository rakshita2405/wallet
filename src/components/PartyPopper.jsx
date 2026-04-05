import { useEffect, useState } from 'react';

/**
 * PartyPopper — confetti celebration effect with falling particles
 * Triggered on transaction completion or celebration events
 */
export function PartyPopper() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random confetti particles
    const newParticles = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.2,
      duration: 2.8 + Math.random() * 0.4,
      color: ['bg-violet-400', 'bg-amber-400', 'bg-violet-300', 'bg-amber-300', 'bg-violet-500'][
        Math.floor(Math.random() * 5)
      ],
      size: [
        'h-1 w-1',
        'h-1.5 w-1.5',
        'h-2 w-1',
        'h-1 w-2',
        'h-2 w-2',
        'h-1.5 w-1',
      ][Math.floor(Math.random() * 6)],
      spin: Math.random() * 360,
    }));
    setParticles(newParticles);

    // Auto-cleanup after animation completes
    const timer = setTimeout(() => {
      setParticles([]);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute ${p.color} ${p.size} rounded-full opacity-0`}
          style={{
            left: `${p.left}%`,
            top: '-10px',
            animation: `confettiFall ${p.duration}s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.spin}deg)`,
            boxShadow: '0 2px 8px rgba(124, 58, 237, 0.3)',
          }}
        />
      ))}

      <style>{`
        @keyframes confettiFall {
          0% {
            opacity: 1;
            transform: translateY(-10px) rotate(0deg) scale(1);
          }
          20% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(100vh) rotate(720deg) scale(0.3);
          }
        }
      `}</style>
    </div>
  );
}
