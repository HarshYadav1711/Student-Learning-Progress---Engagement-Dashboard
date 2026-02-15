import { createContext, useContext, useCallback, useMemo, useState, useEffect } from 'react';
import { getInitialData, getScenario } from '../data/mockData';

const STORAGE_KEY = 'student-learning-dashboard';

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data && typeof data === 'object') return data;
  } catch (_) {
    // ignore
  }
  return null;
}

function savePersisted(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // ignore
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [scenarioKey, setScenarioKeyState] = useState('partial');
  const [data, setData] = useState(() => {
    const persisted = loadPersisted();
    if (persisted?.scenarioKey != null && persisted?.data != null) {
      return { scenarioKey: persisted.scenarioKey, ...persisted.data };
    }
    const initial = getInitialData();
    return {
      scenarioKey: 'partial',
      topics: initial.topics,
      sessions: initial.sessions,
      learningPath: initial.learningPath,
    };
  });

  useEffect(() => {
    savePersisted({
      scenarioKey: data.scenarioKey ?? scenarioKey,
      data: {
        topics: data.topics,
        sessions: data.sessions,
        learningPath: data.learningPath,
      },
    });
  }, [data, scenarioKey]);

  const setScenario = useCallback((key) => {
    const scenario = getScenario(key);
    setScenarioKeyState(key);
    setData({
      scenarioKey: key,
      topics: scenario.topics,
      sessions: scenario.sessions,
      learningPath: scenario.learningPath,
    });
  }, []);

  const markSessionComplete = useCallback((sessionId, durationMinutes = null) => {
    setData((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              completedAt: new Date().toISOString(),
              durationMinutes: durationMinutes ?? s.durationMinutes,
            }
          : s
      ),
    }));
  }, []);

  const value = useMemo(
    () => ({
      scenarioKey: data.scenarioKey ?? scenarioKey,
      setScenario,
      topics: data.topics ?? [],
      sessions: data.sessions ?? [],
      learningPath: data.learningPath ?? [],
      markSessionComplete,
    }),
    [data, scenarioKey, setScenario, markSessionComplete]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
