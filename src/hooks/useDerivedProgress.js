import { useMemo } from 'react';
import { useProgress } from '../context/ProgressContext';

const now = () => new Date().toISOString();

/**
 * Derives completed/upcoming sessions and topic-wise stats.
 * Handles edge cases: missing completedAt, null duration, empty lists.
 */
export function useDerivedProgress() {
  const { topics, sessions, learningPath } = useProgress();

  return useMemo(() => {
    const completed = [];
    const upcoming = [];
    for (const s of sessions) {
      const hasCompleted = s.completedAt != null && s.completedAt !== '';
      if (hasCompleted) {
        completed.push(s);
      } else {
        upcoming.push(s);
      }
    }
    completed.sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''));
    upcoming.sort((a, b) => (a.scheduledAt || '').localeCompare(b.scheduledAt || ''));

    const topicById = new Map(topics.map((t) => [t.id, t]));
    const pathByTopic = new Map(learningPath.map((p) => [p.topicId, p]));

    const topicBreakdown = topics.map((topic) => {
      const path = pathByTopic.get(topic.id);
      const totalUnits = path?.totalUnits ?? 0;
      const completedUnits = path?.completedUnits ?? 0;
      const sessionCount = sessions.filter((s) => s.topicId === topic.id).length;
      const completedSessions = sessions.filter(
        (s) => s.topicId === topic.id && s.completedAt != null && s.completedAt !== ''
      ).length;
      const progress = totalUnits > 0 ? Math.min(100, (completedUnits / totalUnits) * 100) : 0;
      return {
        ...topic,
        totalUnits,
        completedUnits,
        sessionCount,
        completedSessions,
        progress: Math.round(progress * 10) / 10,
      };
    });

    const totalSessions = sessions.length;
    const completedCount = completed.length;
    const overallProgress =
      totalSessions > 0 ? Math.round((completedCount / totalSessions) * 1000) / 10 : 0;

    const totalPathUnits = learningPath.reduce((sum, p) => sum + (p.totalUnits ?? 0), 0);
    const completedPathUnits = learningPath.reduce((sum, p) => sum + (p.completedUnits ?? 0), 0);
    const pathProgress =
      totalPathUnits > 0
        ? Math.round((completedPathUnits / totalPathUnits) * 1000) / 10
        : 0;

    return {
      completedSessions: completed,
      upcomingSessions: upcoming,
      topicBreakdown,
      overallProgress,
      pathProgress,
      totalSessions,
      completedCount,
      totalPathUnits,
      completedPathUnits,
      topicById,
    };
  }, [topics, sessions, learningPath]);
}
