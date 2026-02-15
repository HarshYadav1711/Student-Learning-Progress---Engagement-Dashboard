import { useDerivedProgress } from '../../hooks/useDerivedProgress';
import { ProgressBar } from '../ProgressBar/ProgressBar';

export function ProgressOverview() {
  const { overallProgress, pathProgress, completedCount, totalSessions, completedPathUnits, totalPathUnits } =
    useDerivedProgress();

  return (
    <section
      className="dashboard-section progress-overview"
      aria-labelledby="progress-overview-heading"
    >
      <h2 id="progress-overview-heading">Progress overview</h2>
      <div className="overview-cards">
        <div className="overview-card" role="group" aria-label="Sessions progress">
          <span className="overview-label">Sessions</span>
          <span className="overview-value" aria-live="polite">
            {completedCount} / {totalSessions || '—'}
          </span>
          <ProgressBar value={overallProgress} ariaLabel="Sessions completed" />
        </div>
        <div className="overview-card" role="group" aria-label="Learning path progress">
          <span className="overview-label">Learning path</span>
          <span className="overview-value" aria-live="polite">
            {completedPathUnits} / {totalPathUnits || '—'} units
          </span>
          <ProgressBar value={pathProgress} ariaLabel="Path units completed" />
        </div>
      </div>
    </section>
  );
}
