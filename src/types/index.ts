export type StaffRole = 'owner' | 'community_manager' | 'administrator' | 'moderator' | 'helper' | 'premium_user' | 'user';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  role: StaffRole;
  isPremium: boolean;
  joinedAt: string;
  status: 'online' | 'offline' | 'away' | 'dnd';
  level: number;
  xp: number;
  friends: string[];
  wallet: number;
}

export interface Server {
  id: string;
  name: string;
  description: string;
  image: string;
  players: number;
  maxPlayers: number;
  ping: number;
  tags: string[];
  isPremium: boolean;
  isFavorite: boolean;
  owner: string;
  gameMode: string;
  region: string;
  uptime: number;
}

export interface HostingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  slots: number;
  ram: string;
  cpu: string;
  storage: string;
  isPopular: boolean;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  description: string;
  category: 'cars' | 'maps' | 'scripts' | 'weapons' | 'clothes';
  price: number;
  author: string;
  rating: number;
  downloads: number;
  likes: number;
  isPremium: boolean;
  image: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface StaffMember {
  id: string;
  username: string;
  role: StaffRole;
  avatar: string;
  status: 'online' | 'offline';
  assignedAt: string;
}

export interface Mod {
  id: string;
  name: string;
  description: string;
  category: string;
  version: string;
  size: string;
  downloads: number;
  rating: number;
  author: string;
  image: string;
  isInstalled: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  isPinned: boolean;
}
