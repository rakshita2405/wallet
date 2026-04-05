import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { useFinanceStore } from './store/useFinanceStore';

function Root() {
  useEffect(() => {
    const dark = useFinanceStore.getState().darkMode;
    document.documentElement.classList.toggle('dark', dark);
    const unsub = useFinanceStore.persist.onFinishHydration(() => {
      const d = useFinanceStore.getState().darkMode;
      document.documentElement.classList.toggle('dark', d);
    });
    return unsub;
  }, []);

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

createRoot(document.getElementById('root')).render(<Root />);
