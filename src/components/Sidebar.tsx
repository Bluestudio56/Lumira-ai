import { NavLink } from 'react-router-dom';
import { Home, Server, Cloud, ShoppingBag, Users, Package, Crown, Shield, Settings, LogOut, ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { useApp } from '../context/useApp';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/servers', icon: Server, label: 'Servers' },
  { to: '/hosting', icon: Cloud, label: 'Hosting' },
  { to: '/marketplace', icon: ShoppingBag, label: 'Marketplace' },
  { to: '/friends', icon: Users, label: 'Friends' },
  { to: '/mods', icon: Package, label: 'Mods' },
  { to: '/premium', icon: Crown, label: 'Premium' },
  { to: '/staff', icon: Shield, label: 'Staff Panel' },
  { to: '/dashboard', icon: Shield, label: 'Owner Dashboard' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { user, sidebarCollapsed, toggleSidebar, notifications, logout } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-50 flex flex-col transition-all duration-300 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
      style={{
        background: 'linear-gradient(180deg, rgba(17,24,39,0.95) 0%, rgba(7,7,10,0.98) 100%)',
        borderRight: '1px solid rgba(139,92,246,0.2)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center justify-between p-4 border-b border-purple/20">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple to-neon-blue flex items-center justify-center animate-glow-pulse">
              <span className="text-xl font-bold font-[var(--font-orbitron)]">L</span>
            </div>
            <div>
              <h1 className="font-[var(--font-orbitron)] text-sm font-bold neon-text">LUMIRA</h1>
              <p className="text-[10px] text-text-muted">LAUNCHER</p>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple to-neon-blue flex items-center justify-center mx-auto animate-glow-pulse">
            <span className="text-xl font-bold font-[var(--font-orbitron)]">L</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-purple/20 transition-colors text-text-muted hover:text-text-white"
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-purple/20 text-purple border border-purple/30 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                  : 'text-text-muted hover:text-text-white hover:bg-white/5'
              } ${sidebarCollapsed ? 'justify-center' : ''}`
            }
          >
            <item.icon size={20} className="shrink-0 group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
            {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            {item.label === 'Staff Panel' && !sidebarCollapsed && unreadCount > 0 && (
              <span className="ml-auto bg-danger text-white text-xs px-1.5 py-0.5 rounded-full">{unreadCount}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-purple/20">
        <NavLink
          to="/notifications"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-text-muted hover:text-text-white hover:bg-white/5 transition-all mb-2"
        >
          <div className="relative">
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-[10px] flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
          {!sidebarCollapsed && <span className="text-sm">Notifications</span>}
        </NavLink>

        {user && (
          <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/5 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple to-pink-glow flex items-center justify-center text-sm font-bold shrink-0">
              {user.username.charAt(0)}
            </div>
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.username}</p>
                <p className="text-[10px] text-text-muted truncate flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-success inline-block" />
                  Online • 👑 Owner
                </p>
              </div>
            )}
            {!sidebarCollapsed && (
              <button onClick={logout} className="p-1.5 rounded-lg hover:bg-danger/20 text-text-muted hover:text-danger transition-colors">
                <LogOut size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
