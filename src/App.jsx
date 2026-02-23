import { useState } from 'react';
import OnboardingPopup from './components/OnboardingPopup';
import './App.css';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  return (
    <div className="app-shell">
      <h1>Glint — Map prototype</h1>
      <p>This is the main app behind the popup.</p>

      {!showOnboarding && (
        <button
          className="reopen-btn"
          onClick={() => setShowOnboarding(true)}
        >
          Re-open onboarding
        </button>
      )}

      {showOnboarding && (
        <OnboardingPopup onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  );
}

export default App;
