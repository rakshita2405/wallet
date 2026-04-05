/**
 * Wallet + cash-in / cash-out motif (SVG) — money semantics for hero / empty states.
 */
export function WalletCashIllustration({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="wltGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#831843" />
        </linearGradient>
        <linearGradient id="billGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fce7f3" />
          <stop offset="100%" stopColor="#f9a8d4" />
        </linearGradient>
        <linearGradient id="coinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      <ellipse cx="200" cy="205" rx="150" ry="22" fill="#7c3aed" fillOpacity="0.1" className="dark:fill-violet-500/18" />

      <g style={{ animationDelay: '0ms' }} className="animate-float-soft">
        <rect x="48" y="40" width="88" height="52" rx="6" fill="url(#billGrad)" opacity="0.95" />
        <rect x="56" y="52" width="72" height="6" rx="2" fill="#db2777" fillOpacity="0.2" />
        <path
          d="M92 108 L92 136 M76 120 L92 104 L108 120"
          stroke="#059669"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="70" y="32" fill="#047857" fontSize="12" fontFamily="ui-monospace, monospace" fontWeight="700">
          IN
        </text>
      </g>

      <g style={{ animationDelay: '180ms' }} className="animate-float-soft">
        <rect x="130" y="92" width="200" height="120" rx="16" fill="url(#wltGrad)" />
        <rect x="130" y="92" width="200" height="38" rx="16" fill="#000" fillOpacity="0.12" />
        <circle cx="310" cy="152" r="10" fill="#fff" fillOpacity="0.22" />
        <rect x="150" y="142" width="72" height="8" rx="3" fill="#fff" fillOpacity="0.28" />
        <rect x="150" y="158" width="48" height="6" rx="2" fill="#fff" fillOpacity="0.14" />
      </g>

      <g style={{ animationDelay: '320ms' }} className="animate-float-soft">
        <circle cx="268" cy="122" r="18" fill="url(#coinGrad)" />
        <circle cx="268" cy="122" r="18" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
        <text
          x="268"
          y="128"
          textAnchor="middle"
          fill="#422006"
          fontSize="13"
          fontFamily="ui-monospace, monospace"
          fontWeight="700"
        >
          ₹
        </text>
      </g>

      <g style={{ animationDelay: '90ms' }} className="animate-float-soft">
        <rect x="268" y="40" width="88" height="52" rx="6" fill="url(#billGrad)" opacity="0.88" />
        <rect x="276" y="52" width="72" height="6" rx="2" fill="#db2777" fillOpacity="0.2" />
        <path
          d="M312 96 L312 124 M296 108 L312 124 L328 108"
          stroke="#e11d48"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="290" y="32" fill="#be123c" fontSize="12" fontFamily="ui-monospace, monospace" fontWeight="700">
          OUT
        </text>
      </g>
    </svg>
  );
}
