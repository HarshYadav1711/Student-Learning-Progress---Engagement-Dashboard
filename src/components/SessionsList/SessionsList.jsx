import { useDerivedProgress } from '../../hooks/useDerivedProgress';
import { useProgress } from '../../context/ProgressContext';
import { formatSessionDate } from '../../utils/format';

export function SessionsList() {
  const { completedSessions, upcomingSessions, topicById } = useDerivedProgress();
  const { markSessionComplete } = useProgress();

  return (
    <section
      className="dashboard-section sessions-list"
      aria-labelledby="sessions-heading"
    >
      <h2 id="sessions-heading">Sessions</h2>
      <div className="sessions-grid">
        <div className="sessions-block" role="region" aria-label="Completed sessions">
          <h3>Completed</h3>
          {completedSessions.length === 0 ? (
            <p className="empty-state" role="status">
              No completed sessions yet. Start with an upcoming session.
            </p>
          ) : (
            <ul className="session-list" role="list">
              {completedSessions.map((s) => (
                <SessionCard key={s.id} session={s} topic={topicById.get(s.topicId)} completed />
              ))}
            </ul>
          )}
        </div>
        <div className="sessions-block" role="region" aria-label="Upcoming sessions">
          <h3>Upcoming</h3>
          {upcomingSessions.length === 0 ? (
            <p className="empty-state" role="status">
              No upcoming sessions scheduled.
            </p>
          ) : (
            <ul className="session-list" role="list">
              {upcomingSessions.map((s) => (
                <SessionCard
                  key={s.id}
                  session={s}
                  topic={topicById.get(s.topicId)}
                  onComplete={() => markSessionComplete(s.id)}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function SessionCard({ session, topic, completed = false, onComplete }) {
  const topicName = topic?.name ?? 'Unknown topic';
  const dateStr = completed
    ? formatSessionDate(session.completedAt)
    : formatSessionDate(session.scheduledAt);
  const duration =
    session.durationMinutes != null ? `${session.durationMinutes} min` : null;

  return (
    <li className="session-card">
      <div className="session-card-header">
        <span className="session-topic" style={topic?.color ? { color: topic.color } : undefined}>
          {topicName}
        </span>
        <span className="session-date">{dateStr}</span>
      </div>
      <p className="session-title">{session.title ?? 'Untitled session'}</p>
      {completed && duration && (
        <p className="session-meta" aria-hidden="true">{duration}</p>
      )}
      {!completed && onComplete && (
        <button
          type="button"
          className="session-complete-btn"
          onClick={() => onComplete()}
          aria-label={`Mark "${session.title}" as complete`}
        >
          Mark complete
        </button>
      )}
    </li>
  );
}
