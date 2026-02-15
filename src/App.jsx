import { ProgressProvider } from './context/ProgressContext';
import { DashboardLayout } from './components/Layout/DashboardLayout';
import './App.css';

function App() {
  return (
    <ProgressProvider>
      <DashboardLayout />
    </ProgressProvider>
  );
}

export default App;
