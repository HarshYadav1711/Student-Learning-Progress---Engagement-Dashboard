import { useEffect, useRef } from 'react';
import { ScenarioSwitcher } from '../ScenarioSwitcher/ScenarioSwitcher';
import { VisualProgress } from '../VisualProgress/VisualProgress';
import { ProgressOverview } from '../ProgressOverview/ProgressOverview';
import { SessionsList } from '../SessionsList/SessionsList';
import { TopicBreakdown } from '../TopicBreakdown/TopicBreakdown';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function DashboardLayout() {
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return;
      const focusables = main.querySelectorAll(FOCUSABLE);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    main.addEventListener('keydown', handleKeyDown);
    return () => main.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Learning progress</h1>
        <ScenarioSwitcher />
      </header>
      <main ref={mainRef} className="dashboard-main" id="main-content" tabIndex={-1}>
        <div className="dashboard-grid">
          <aside className="dashboard-aside" aria-label="Summary">
            <VisualProgress />
          </aside>
          <div className="dashboard-content">
            <ProgressOverview />
            <SessionsList />
            <TopicBreakdown />
          </div>
        </div>
      </main>
    </div>
  );
}
