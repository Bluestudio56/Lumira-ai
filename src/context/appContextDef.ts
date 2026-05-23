import { createContext } from 'react';
import type { User, Server, Notification } from '../types';

export interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  servers: Server[];
  notifications: Notification[];
  sidebarCollapsed: boolean;
}

export interface AppContextType extends AppState {
  login: (method: string) => void;
  logout: () => void;
  toggleFavorite: (serverId: string) => void;
  dismissNotification: (id: string) => void;
  toggleSidebar: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
}

export const AppContext = createContext<AppContextType | null>(null);
