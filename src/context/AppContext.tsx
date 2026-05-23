import { useState, useCallback, type ReactNode } from 'react';
import type { Notification } from '../types';
import { currentUser, servers as defaultServers } from '../data/mockData';
import { AppContext, type AppState } from './appContextDef';

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    user: currentUser,
    isLoggedIn: true,
    isLoading: false,
    servers: defaultServers,
    notifications: [
      { id: 'n1', title: 'Welcome to Lumira!', message: 'Your launcher is ready. Explore servers and start playing!', type: 'success' as const, timestamp: new Date().toISOString(), read: false },
      { id: 'n2', title: 'New Update Available', message: 'Lumira Launcher v2.1 is ready to install with bug fixes and improvements.', type: 'info' as const, timestamp: new Date().toISOString(), read: false },
      { id: 'n3', title: 'Premium Sale!', message: '50% off all premium plans this weekend. Upgrade now!', type: 'warning' as const, timestamp: new Date().toISOString(), read: false },
    ],
    sidebarCollapsed: false,
  });

  const login = useCallback((method: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        isLoading: false,
        isLoggedIn: true,
        user: { ...currentUser, email: method === 'google' ? 'Abdirahima273@gmail.com' : currentUser.email },
      }));
    }, 2000);
  }, []);

  const logout = useCallback(() => {
    setState(prev => ({ ...prev, isLoggedIn: false, user: null }));
  }, []);

  const toggleFavorite = useCallback((serverId: string) => {
    setState(prev => ({
      ...prev,
      servers: prev.servers.map(s => s.id === serverId ? { ...s, isFavorite: !s.isFavorite } : s),
    }));
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.filter(n => n.id !== id),
    }));
  }, []);

  const toggleSidebar = useCallback(() => {
    setState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    setState(prev => ({
      ...prev,
      notifications: [
        { ...notification, id: `n-${Date.now()}`, timestamp: new Date().toISOString(), read: false },
        ...prev.notifications,
      ],
    }));
  }, []);

  return (
    <AppContext.Provider value={{ ...state, login, logout, toggleFavorite, dismissNotification, toggleSidebar, addNotification }}>
      {children}
    </AppContext.Provider>
  );
}
