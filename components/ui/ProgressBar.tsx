export const ProgressBar = ({ value, className = "" }: { value: number; className?: string }) => (
  <div className={`h-2.5 w-full overflow-hidden rounded-full bg-ink/10 ${className}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
    <div data-bar={Math.min(100, value)} className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, value)}%` }} />
  </div>
);
