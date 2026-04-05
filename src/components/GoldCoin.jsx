/**
 * GPay-style “running” gold coin — horizontal travel + rotateY reads as rolling along a track.
 */
export function GoldCoin({ className = '', size = 44 }) {
  const s = size;
  const trackW = s * 2.35;
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full [perspective:200px] ${className}`}
      style={{ width: trackW, minHeight: s + 8 }}
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 rounded-full bg-violet-500/[0.12] dark:bg-white/[0.07]" />
      <div
        className="absolute animate-coin-run rounded-full shadow-[inset_0_3px_6px_rgba(255,255,255,0.55),0_4px_12px_rgba(180,83,9,0.35)] [transform-style:preserve-3d]"
        style={{
          width: s,
          height: s,
          left: 6,
          top: '50%',
          marginTop: -(s / 2),
          background: 'linear-gradient(135deg, #fde68a 0%, #fbbf24 35%, #d97706 85%, #92400e 100%)',
          border: '1px solid rgba(253,230,138,0.9)',
        }}
      />
    </div>
  );
}
