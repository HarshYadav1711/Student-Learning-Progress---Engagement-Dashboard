import { useDerivedProgress } from '../../hooks/useDerivedProgress';
import { ProgressBar } from '../ProgressBar/ProgressBar';

export function TopicBreakdown() {
  const { topicBreakdown } = useDerivedProgress();

  if (topicBreakdown.length === 0) {
    return (
      <section
        className="dashboard-section topic-breakdown"
        aria-labelledby="topic-breakdown-heading"
      >
        <h2 id="topic-breakdown-heading">Topic-wise progress</h2>
        <p className="empty-state" role="status">No topics in your learning path.</p>
      </section>
    );
  }

  return (
    <section
      className="dashboard-section topic-breakdown"
      aria-labelledby="topic-breakdown-heading"
    >
      <h2 id="topic-breakdown-heading">Topic-wise progress</h2>
      <ul className="topic-list" role="list">
        {topicBreakdown.map((topic) => (
          <li key={topic.id} className="topic-row">
            <div className="topic-row-header">
              <span
                className="topic-name"
                style={topic.color ? { '--topic-color': topic.color } : undefined}
              >
                {topic.name}
              </span>
              <span className="topic-stats" aria-hidden="true">
                {topic.completedUnits} / {topic.totalUnits} units
                {topic.sessionCount > 0 && (
                  <> · {topic.completedSessions} sessions</>
                )}
              </span>
            </div>
            <ProgressBar
              value={topic.progress}
              ariaLabel={`${topic.name} progress`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
