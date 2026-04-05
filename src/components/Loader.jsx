import { useEffect, useState } from 'react';
import { GoldCoin } from './GoldCoin';

export function Loader({ onComplete }) {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingComplete(true);
      onComplete?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-500 ease-out ${
        isLoadingComplete ? 'pointer-events-none opacity-0 invisible' : 'opacity-100 visible'
      }`}
      style={{
        background: 'linear-gradient(135deg, rgba(250, 249, 247, 0.98) 0%, rgba(244, 244, 245, 0.95) 50%, rgba(245, 243, 239, 0.98) 100%)',
      }}
    >
      <div className="flex flex-col items-center gap-6 sm:gap-8">
        {/* Coin loader with animated track */}
        <div className="flex flex-col items-center gap-3">
          <GoldCoin size={48} className="sm:scale-110" />
          <div className="h-1 w-48 overflow-hidden rounded-full bg-zinc-200/60 shadow-inner">
            <div
              className="h-full w-0 bg-gradient-to-r from-violet-400 via-violet-500 to-amber-400 transition-all duration-[2000ms] ease-out"
              style={{
                animation: 'loadingBar 2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
              }}
            />
          </div>
        </div>

        {/* Animated text */}
        <div className="text-center">
          <p className="text-sm font-medium text-zinc-700">Preparing your finances</p>
          <p className="mt-1 text-xs text-zinc-500">syncing accounts...</p>
        </div>
      </div>

      <style>{`
        @keyframes loadingBar {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
