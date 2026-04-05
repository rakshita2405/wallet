/** Monospace tabular amounts — financial UI convention (terminal / Linear-style data). */
export function Money({ children, className = '' }) {
  return <span className={`tabular-money ${className}`}>{children}</span>;
}
