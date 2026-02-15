export function ProgressBar({ value, ariaLabel = 'Progress', min = 0, max = 100 }) {
  const clamped = Math.min(max, Math.max(min, Number(value) || 0));
  const pct = Math.round(clamped);

  return (
    <div
      className="progress-bar-wrap"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={ariaLabel}
    >
      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
