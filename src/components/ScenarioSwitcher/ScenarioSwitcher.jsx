import { useProgress } from '../../context/ProgressContext';

const SCENARIOS = [
  { key: 'noCompleted', label: 'No completed' },
  { key: 'partial', label: 'Partial path' },
  { key: 'mixed', label: 'Mixed data' },
];

export function ScenarioSwitcher() {
  const { scenarioKey, setScenario } = useProgress();

  return (
    <div className="scenario-switcher" role="group" aria-label="Data scenario">
      <span className="scenario-label">Scenario:</span>
      <div className="scenario-buttons">
        {SCENARIOS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="scenario-btn"
            aria-pressed={scenarioKey === key}
            onClick={() => setScenario(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
