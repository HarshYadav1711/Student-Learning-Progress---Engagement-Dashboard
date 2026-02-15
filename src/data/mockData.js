/**
 * Simulated learning data with edge cases:
 * - No completed sessions (fresh start)
 * - Partially completed paths
 * - Inconsistent or sparse data
 */

const TOPICS = [
  { id: 'alg', name: 'Algorithms', color: '#2563eb' },
  { id: 'ds', name: 'Data Structures', color: '#059669' },
  { id: 'sys', name: 'Systems', color: '#7c3aed' },
  { id: 'math', name: 'Mathematics', color: '#dc2626' },
  { id: 'lang', name: 'Programming Languages', color: '#d97706' },
];

/** Base session shape; some fields may be missing (inconsistent data) */
function createSession(id, topicId, title, scheduledAt, completedAt = null, durationMinutes = null) {
  return {
    id,
    topicId,
    title,
    scheduledAt,
    completedAt,
    durationMinutes,
  };
}

/** Scenario: no completed sessions — new learner */
export const SCENARIO_NO_COMPLETED = {
  topics: TOPICS,
  sessions: [
    createSession('s1', 'alg', 'Sorting basics', '2025-02-16T10:00:00'),
    createSession('s2', 'ds', 'Arrays and Lists', '2025-02-17T14:00:00'),
    createSession('s3', 'sys', 'Memory and CPU', '2025-02-18T09:00:00'),
  ],
  learningPath: [
    { topicId: 'alg', totalUnits: 5, completedUnits: 0 },
    { topicId: 'ds', totalUnits: 6, completedUnits: 0 },
    { topicId: 'sys', totalUnits: 4, completedUnits: 0 },
    { topicId: 'math', totalUnits: 8, completedUnits: 0 },
    { topicId: 'lang', totalUnits: 7, completedUnits: 0 },
  ],
};

/** Scenario: partially completed path + some inconsistent session data */
export const SCENARIO_PARTIAL = {
  topics: TOPICS,
  sessions: [
    createSession('s1', 'alg', 'Sorting basics', '2025-02-10T10:00:00', '2025-02-10T10:45:00', 45),
    createSession('s2', 'alg', 'Search algorithms', '2025-02-11T10:00:00', '2025-02-11T11:00:00', 60),
    createSession('s3', 'ds', 'Arrays and Lists', '2025-02-12T14:00:00'), // completedAt missing
    createSession('s4', 'ds', 'Trees', '2025-02-14T14:00:00', '2025-02-14T15:30:00', 90),
    createSession('s5', 'sys', 'Memory and CPU', '2025-02-16T09:00:00'),
    createSession('s6', 'math', 'Linear Algebra intro', '2025-02-17T11:00:00'),
  ],
  learningPath: [
    { topicId: 'alg', totalUnits: 5, completedUnits: 2 },
    { topicId: 'ds', totalUnits: 6, completedUnits: 1 }, // inconsistent: 2 sessions but 1 unit?
    { topicId: 'sys', totalUnits: 4, completedUnits: 0 },
    { topicId: 'math', totalUnits: 8, completedUnits: 0 },
    { topicId: 'lang', totalUnits: 7, completedUnits: 0 },
  ],
};

/** Scenario: mixed data, some topics with no sessions */
export const SCENARIO_MIXED = {
  topics: TOPICS,
  sessions: [
    createSession('s1', 'alg', 'Sorting', '2025-02-01T10:00:00', '2025-02-01T10:50:00', 50),
    createSession('s2', 'alg', 'Search', '2025-02-03T10:00:00', '2025-02-03T11:00:00'),
    createSession('s3', 'math', 'Calculus I', '2025-02-05T09:00:00', '2025-02-05T10:30:00', 90),
    createSession('s4', 'lang', 'Syntax and types', '2025-02-10T14:00:00'),
    createSession('s5', 'lang', 'Functions', '2025-02-12T14:00:00'),
  ],
  learningPath: [
    { topicId: 'alg', totalUnits: 5, completedUnits: 2 },
    { topicId: 'ds', totalUnits: 6, completedUnits: 0 },
    { topicId: 'sys', totalUnits: 4, completedUnits: 0 },
    { topicId: 'math', totalUnits: 8, completedUnits: 1 },
    { topicId: 'lang', totalUnits: 7, completedUnits: 0 },
  ],
};

const SCENARIOS = {
  noCompleted: SCENARIO_NO_COMPLETED,
  partial: SCENARIO_PARTIAL,
  mixed: SCENARIO_MIXED,
};

const DEFAULT_SCENARIO_KEY = 'partial';

export function getInitialData() {
  return SCENARIOS[DEFAULT_SCENARIO_KEY];
}

export function getScenario(scenarioKey) {
  return SCENARIOS[scenarioKey] ?? getInitialData();
}

export { TOPICS, SCENARIOS };
