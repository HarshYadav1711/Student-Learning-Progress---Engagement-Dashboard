import { useDerivedProgress } from '../../hooks/useDerivedProgress';

/**
 * Visual progress indicators: ring/summary for at-a-glance motivation.
 */
export function VisualProgress() {
  const { pathProgress, completedCount, totalSessions } = useDerivedProgress();
  const pct = Math.min(100, Math.max(0, pathProgress));

  return (
    <section
      className="dashboard-section visual-progress"
      aria-labelledby="visual-progress-heading"
    >
      <h2 id="visual-progress-heading" className="visually-hidden">
        Overall progress
      </h2>
      <div className="visual-progress-ring-wrap" role="img" aria-label={`${Math.round(pct)}% overall progress`}>
        <svg className="progress-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle
            className="progress-ring-bg"
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="progress-ring-fill"
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="8"
            strokeDasharray={`${pct * 2.64} 264`}
            strokeLinecap="round"
          />
        </svg>
        <span className="progress-ring-value" aria-hidden="true">
          {totalSessions === 0 ? '—' : `${completedCount}/${totalSessions}`}
        </span>
      </div>
      <p className="visual-progress-caption">
        Sessions completed
      </p>
    </section>
  );
}
