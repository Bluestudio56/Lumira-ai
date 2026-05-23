import type { Server, HostingPlan, MarketplaceItem, StaffMember, Mod, Announcement, User } from '../types';

export const currentUser: User = {
  id: 'owner-001',
  username: 'Abdirahim',
  email: 'Abdirahima273@gmail.com',
  avatar: '',
  role: 'owner',
  isPremium: true,
  joinedAt: '2024-01-01',
  status: 'online',
  level: 100,
  xp: 999999,
  friends: ['user-002', 'user-003', 'user-004'],
  wallet: 25000,
};

export const users: User[] = [
  currentUser,
  { id: 'user-002', username: 'HassanGamer', email: 'hassan@email.com', avatar: '', role: 'administrator', isPremium: true, joinedAt: '2024-02-15', status: 'online', level: 45, xp: 34500, friends: ['owner-001'], wallet: 1200 },
  { id: 'user-003', username: 'AishaRP', email: 'aisha@email.com', avatar: '', role: 'moderator', isPremium: false, joinedAt: '2024-03-10', status: 'away', level: 32, xp: 21000, friends: ['owner-001'], wallet: 800 },
  { id: 'user-004', username: 'MohamedDrift', email: 'mohamed@email.com', avatar: '', role: 'premium_user', isPremium: true, joinedAt: '2024-04-20', status: 'online', level: 28, xp: 15000, friends: ['owner-001'], wallet: 2500 },
  { id: 'user-005', username: 'FarahRacer', email: 'farah@email.com', avatar: '', role: 'helper', isPremium: false, joinedAt: '2024-05-01', status: 'offline', level: 18, xp: 8500, friends: [], wallet: 300 },
  { id: 'user-006', username: 'YusufCity', email: 'yusuf@email.com', avatar: '', role: 'community_manager', isPremium: true, joinedAt: '2024-01-20', status: 'online', level: 55, xp: 42000, friends: ['owner-001'], wallet: 3000 },
  { id: 'user-007', username: 'NuurGamer', email: 'nuur@email.com', avatar: '', role: 'user', isPremium: false, joinedAt: '2024-06-15', status: 'online', level: 12, xp: 5200, friends: [], wallet: 150 },
  { id: 'user-008', username: 'SahraCop', email: 'sahra@email.com', avatar: '', role: 'user', isPremium: false, joinedAt: '2024-07-01', status: 'offline', level: 8, xp: 3100, friends: [], wallet: 75 },
];

export const servers: Server[] = [
  { id: 's1', name: 'Somalia City RP', description: 'The ultimate Somali roleplay experience with custom vehicles, jobs and territories.', image: '🏙️', players: 128, maxPlayers: 256, ping: 32, tags: ['RP', 'Somali', 'Custom Cars'], isPremium: true, isFavorite: true, owner: 'Abdirahim', gameMode: 'Roleplay', region: 'EU', uptime: 99.9 },
  { id: 's2', name: 'Miami Vice RP', description: 'Experience the 80s Miami lifestyle with drug empires, police chases and beach parties.', image: '🌴', players: 96, maxPlayers: 200, ping: 45, tags: ['RP', 'Miami', '80s'], isPremium: false, isFavorite: true, owner: 'HassanGamer', gameMode: 'Roleplay', region: 'US', uptime: 98.5 },
  { id: 's3', name: 'Tokyo Drift RP', description: 'Drift through the neon streets of Tokyo with imported JDM cars and underground racing.', image: '🗼', players: 64, maxPlayers: 128, ping: 78, tags: ['Racing', 'Drift', 'JDM'], isPremium: true, isFavorite: false, owner: 'MohamedDrift', gameMode: 'Racing', region: 'Asia', uptime: 97.2 },
  { id: 's4', name: 'Los Santos Life', description: 'Classic GTA RP with gangs, businesses, police department and EMS.', image: '🌆', players: 200, maxPlayers: 300, ping: 28, tags: ['RP', 'Classic', 'Gangs'], isPremium: false, isFavorite: false, owner: 'AishaRP', gameMode: 'Roleplay', region: 'US', uptime: 99.1 },
  { id: 's5', name: 'Desert Storm Racing', description: 'High-speed desert racing with custom tracks and vehicle modifications.', image: '🏜️', players: 48, maxPlayers: 64, ping: 55, tags: ['Racing', 'Desert', 'Competitive'], isPremium: false, isFavorite: false, owner: 'FarahRacer', gameMode: 'Racing', region: 'EU', uptime: 96.8 },
  { id: 's6', name: 'Mogadishu Streets', description: 'Explore the streets of Mogadishu in this authentic Somali city roleplay server.', image: '🕌', players: 156, maxPlayers: 200, ping: 42, tags: ['RP', 'Somali', 'City'], isPremium: true, isFavorite: true, owner: 'Abdirahim', gameMode: 'Roleplay', region: 'EU', uptime: 99.5 },
  { id: 's7', name: 'Neon Underground', description: 'Cyberpunk-themed underground racing and heist missions.', image: '🌃', players: 72, maxPlayers: 100, ping: 38, tags: ['Racing', 'Heist', 'Cyberpunk'], isPremium: true, isFavorite: false, owner: 'YusufCity', gameMode: 'Heist', region: 'EU', uptime: 98.0 },
  { id: 's8', name: 'Liberty City Reborn', description: 'Reimagined Liberty City with modern graphics and immersive RP systems.', image: '🗽', players: 180, maxPlayers: 250, ping: 35, tags: ['RP', 'Classic', 'Immersive'], isPremium: false, isFavorite: false, owner: 'NuurGamer', gameMode: 'Roleplay', region: 'US', uptime: 97.8 },
];

export const hostingPlans: HostingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 9.99,
    slots: 32,
    ram: '4 GB',
    cpu: '2 vCPU',
    storage: '20 GB SSD',
    isPopular: false,
    features: ['One-click setup', 'DDoS protection', 'Daily backups', '99.5% uptime', 'Basic support', 'txAdmin included'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 24.99,
    slots: 128,
    ram: '8 GB',
    cpu: '4 vCPU',
    storage: '50 GB NVMe',
    isPopular: true,
    features: ['One-click setup', 'Advanced DDoS protection', 'Auto backups every 6h', '99.9% uptime', 'Priority support', 'txAdmin included', 'Custom domain', 'Mod manager', 'High FPS hosting'],
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    price: 49.99,
    slots: 300,
    ram: '16 GB',
    cpu: '8 vCPU',
    storage: '100 GB NVMe',
    isPopular: false,
    features: ['One-click setup', 'Enterprise DDoS protection', 'Real-time backups', '99.99% uptime', '24/7 priority support', 'txAdmin included', 'Custom domain', 'Advanced mod manager', 'Ultra FPS hosting', 'Dedicated IP', 'White-label branding', 'API access'],
  },
];

export const marketplaceItems: MarketplaceItem[] = [
  { id: 'm1', name: 'Lamborghini Aventador SVJ', description: 'High-detail Lamborghini with custom liveries and engine sounds.', category: 'cars', price: 4.99, author: 'CarModsHQ', rating: 4.8, downloads: 15420, likes: 3200, isPremium: false, image: '🏎️', createdAt: '2024-08-01' },
  { id: 'm2', name: 'Downtown Mogadishu Map', description: 'Detailed recreation of downtown Mogadishu with custom interiors.', category: 'maps', price: 14.99, author: 'MapMasters', rating: 4.9, downloads: 8900, likes: 2100, isPremium: true, image: '🗺️', createdAt: '2024-07-15' },
  { id: 'm3', name: 'Advanced Police Script', description: 'Complete police system with MDT, jail, court and evidence system.', category: 'scripts', price: 29.99, author: 'ScriptPro', rating: 4.7, downloads: 12300, likes: 2800, isPremium: true, image: '👮', createdAt: '2024-06-20' },
  { id: 'm4', name: 'Military Weapons Pack', description: '50+ military grade weapons with custom animations and sounds.', category: 'weapons', price: 9.99, author: 'WeaponForge', rating: 4.6, downloads: 18700, likes: 4100, isPremium: false, image: '🔫', createdAt: '2024-08-10' },
  { id: 'm5', name: 'Urban Streetwear Collection', description: 'Designer streetwear brands with 200+ clothing items.', category: 'clothes', price: 7.99, author: 'FashionMods', rating: 4.5, downloads: 22100, likes: 5600, isPremium: false, image: '👕', createdAt: '2024-07-28' },
  { id: 'm6', name: 'Ferrari F40 Classic', description: 'Classic Ferrari F40 with period-correct details and sounds.', category: 'cars', price: 3.99, author: 'RetroRides', rating: 4.9, downloads: 9800, likes: 2400, isPremium: false, image: '🏎️', createdAt: '2024-08-05' },
  { id: 'm7', name: 'Hospital & EMS Script', description: 'Complete medical system with ambulance missions and hospital RP.', category: 'scripts', price: 19.99, author: 'ScriptPro', rating: 4.8, downloads: 7600, likes: 1900, isPremium: true, image: '🏥', createdAt: '2024-07-01' },
  { id: 'm8', name: 'Dubai Marina Map', description: 'Luxury Dubai Marina with yacht club, penthouses and supercar garage.', category: 'maps', price: 24.99, author: 'MapMasters', rating: 4.7, downloads: 6200, likes: 1500, isPremium: true, image: '🏝️', createdAt: '2024-08-12' },
];

export const staffMembers: StaffMember[] = [
  { id: 'owner-001', username: 'Abdirahim', role: 'owner', avatar: '', status: 'online', assignedAt: '2024-01-01' },
  { id: 'user-006', username: 'YusufCity', role: 'community_manager', avatar: '', status: 'online', assignedAt: '2024-01-20' },
  { id: 'user-002', username: 'HassanGamer', role: 'administrator', avatar: '', status: 'online', assignedAt: '2024-02-15' },
  { id: 'user-003', username: 'AishaRP', role: 'moderator', avatar: '', status: 'online', assignedAt: '2024-03-10' },
  { id: 'user-005', username: 'FarahRacer', role: 'helper', avatar: '', status: 'offline', assignedAt: '2024-05-01' },
];

export const mods: Mod[] = [
  { id: 'mod1', name: 'Visual V Redux', description: 'Complete visual overhaul with realistic lighting and weather.', category: 'Graphics', version: '3.2.1', size: '2.4 GB', downloads: 450000, rating: 4.9, author: 'VisualTeam', image: '🎨', isInstalled: true },
  { id: 'mod2', name: 'Real Car Pack', description: '500+ real-world vehicles replacing all default cars.', category: 'Vehicles', version: '5.0.0', size: '8.1 GB', downloads: 320000, rating: 4.8, author: 'CarModsHQ', image: '🚗', isInstalled: false },
  { id: 'mod3', name: 'Advanced Sound System', description: 'Realistic engine sounds and environmental audio.', category: 'Audio', version: '2.1.0', size: '1.2 GB', downloads: 180000, rating: 4.7, author: 'AudioMods', image: '🔊', isInstalled: true },
  { id: 'mod4', name: 'Custom Animations Pack', description: 'Over 200 custom player animations and emotes.', category: 'Animations', version: '1.5.3', size: '450 MB', downloads: 210000, rating: 4.6, author: 'AnimStudio', image: '🎬', isInstalled: false },
  { id: 'mod5', name: 'Enhanced Weapons', description: 'Realistic weapon models with custom attachments.', category: 'Weapons', version: '4.0.2', size: '3.5 GB', downloads: 290000, rating: 4.8, author: 'WeaponForge', image: '🔫', isInstalled: false },
  { id: 'mod6', name: 'Traffic Overhaul', description: 'Realistic traffic AI with emergency vehicle improvements.', category: 'Gameplay', version: '1.8.0', size: '890 MB', downloads: 150000, rating: 4.5, author: 'GameplayMods', image: '🚦', isInstalled: true },
];

export const announcements: Announcement[] = [
  { id: 'a1', title: '🚀 Lumira Launcher v2.0 Released!', content: 'Major update with new marketplace, hosting system and premium features. Update now to access all the new features!', author: 'Abdirahim', createdAt: '2024-08-15', isPinned: true },
  { id: 'a2', title: '🎮 Somalia City RP Season 3', content: 'New season starting next week with fresh economy, new jobs and custom vehicles. Get ready for the best RP experience!', author: 'Abdirahim', createdAt: '2024-08-12', isPinned: true },
  { id: 'a3', title: '🛡️ Anti-Cheat Update', content: 'We have deployed a major anti-cheat update. All cheaters will be permanently banned. Play fair!', author: 'HassanGamer', createdAt: '2024-08-10', isPinned: false },
  { id: 'a4', title: '💎 Premium Weekend Sale', content: '50% off all premium subscriptions this weekend! Get premium servers, custom profiles and exclusive mods.', author: 'Abdirahim', createdAt: '2024-08-08', isPinned: false },
];

export const roleConfig: Record<string, { label: string; icon: string; color: string; permissions: string[] }> = {
  owner: { label: 'Owner', icon: '👑', color: '#FFD700', permissions: ['Full access to everything'] },
  community_manager: { label: 'Community Manager', icon: '🛡', color: '#00D4FF', permissions: ['Manage staff', 'Events', 'Announcements', 'Reports'] },
  administrator: { label: 'Administrator', icon: '⚡', color: '#8B5CF6', permissions: ['Ban/Kick', 'Manage servers', 'Manage users'] },
  moderator: { label: 'Moderator', icon: '🔧', color: '#10B981', permissions: ['Mute/Kick', 'Reports', 'Chat moderation'] },
  helper: { label: 'Helper', icon: '💬', color: '#F59E0B', permissions: ['Help users', 'Tickets', 'Support'] },
  premium_user: { label: 'Premium User', icon: '⭐', color: '#FF00E5', permissions: ['Premium badge', 'Premium servers', 'Custom profile'] },
  user: { label: 'User', icon: '👤', color: '#9CA3AF', permissions: ['Basic access'] },
};
