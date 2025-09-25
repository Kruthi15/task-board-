import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppContext, AppProvider } from './context/AppContext';
import Header from './components/Header';
import BoardList from './pages/BoardList/BoardList';
import BoardDetail from './pages/BoardDetail/BoardDetail';
import UserProfile from './pages/UserProfile/UserProfile';
import Analytics from './pages/Analytics/Analytics';
import Settings from './pages/Settings/Settings';
import './styles/global.css';
import './styles/responsive.css';

// Theme Initialization Component
const ThemeInitializer: React.FC = () => {
  const { state } = useAppContext();

  useEffect(() => {
    // Provide default values to avoid runtime errors
    const theme = state.settings?.theme || 'light';
    const priorityColors = state.settings?.priorityColors || {
      high: '#ff0000',
      medium: '#ffa500',
      low: '#00ff00',
    };

    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);

    // Apply custom priority colors
    document.documentElement.style.setProperty('--priority-high', priorityColors.high);
    document.documentElement.style.setProperty('--priority-medium', priorityColors.medium);
    document.documentElement.style.setProperty('--priority-low', priorityColors.low);
  }, [state.settings]);

  return null;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <ThemeInitializer />
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Navigate to="/boards" replace />} />
            <Route path="/boards" element={<BoardList />} />
            <Route path="/board/:boardId" element={<BoardDetail />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
