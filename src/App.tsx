import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import Sidebar from './components/Sidebar';
import Particles from './components/Particles';
import LoadingScreen from './pages/LoadingScreen';
import LoginScreen from './pages/LoginScreen';
import Home from './pages/Home';
import Servers from './pages/Servers';
import Hosting from './pages/Hosting';
import Marketplace from './pages/Marketplace';
import Friends from './pages/Friends';
import Mods from './pages/Mods';
import Premium from './pages/Premium';
import StaffPanel from './pages/StaffPanel';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';

function AppContent() {
  const { isLoggedIn, sidebarCollapsed } = useApp();
  const [showLoading, setShowLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);
  }, []);

  if (showLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <Particles />
      <Sidebar />
      <main
        className={`relative z-10 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-20' : 'ml-64'
        } p-6`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servers" element={<Servers />} />
          <Route path="/hosting" element={<Hosting />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/mods" element={<Mods />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/staff" element={<StaffPanel />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  );
}
