/** Friendly inline mascot for Wallet tour — no external asset. */
export function WalletMascot({ className = '', expressive = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <ellipse cx="60" cy="88" rx="36" ry="6" fill="currentColor" className="text-violet-500/15" />
      <path
        d="M24 32c0-8.837 7.163-16 16-16h40c8.837 0 16 7.163 16 16v36c0 8.837-7.163 16-16 16H40c-8.837 0-16-7.163-16-16V32z"
        className="fill-violet-100 stroke-violet-400 dark:fill-violet-950/80 dark:stroke-violet-500"
        strokeWidth="2"
      />
      <path
        d="M28 36h44c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H40c-6.627 0-12-5.373-12-12V36z"
        className="fill-white dark:fill-zinc-900"
      />
      <circle cx="48" cy="50" r="3.5" className="fill-zinc-800 dark:fill-zinc-200" />
      <circle cx="64" cy="50" r="3.5" className="fill-zinc-800 dark:fill-zinc-200" />
      {expressive ? (
        <path
          d="M52 62c2.5 2.5 13.5 2.5 16 0"
          className="stroke-violet-500 dark:stroke-violet-400"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M52 60h16"
          className="stroke-zinc-400 dark:stroke-zinc-500"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      <rect
        x="74"
        y="42"
        width="22"
        height="16"
        rx="3"
        className="fill-violet-500 stroke-violet-600 dark:fill-violet-600 dark:stroke-violet-400"
        strokeWidth="1.5"
      />
      <circle cx="88" cy="50" r="2.5" className="fill-violet-200 dark:fill-violet-950" />
    </svg>
  );
}
