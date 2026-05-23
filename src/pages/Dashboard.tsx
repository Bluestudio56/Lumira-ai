import { useState } from 'react';
import { Users, Server, DollarSign, Crown, Shield, TrendingUp, Ban, Gift, Ticket, Bell, Power, BarChart3, Activity, Eye } from 'lucide-react';
import { users, servers, roleConfig } from '../data/mockData';

export default function Dashboard() {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'users' | 'revenue' | 'controls'>('overview');

  const stats = [
    { icon: Users, label: 'Users Online', value: '1,247', change: '+12%', color: 'from-purple to-purple-dark' },
    { icon: Server, label: 'Servers Online', value: servers.length.toString(), change: '+3', color: 'from-neon-blue to-blue-600' },
    { icon: DollarSign, label: 'Revenue (MTD)', value: '$8,432', change: '+28%', color: 'from-success to-emerald-600' },
    { icon: Crown, label: 'Premium Sales', value: '342', change: '+15%', color: 'from-pink-glow to-purple' },
    { icon: Shield, label: 'Active Staff', value: '5', change: '0', color: 'from-warning to-amber-600' },
    { icon: Activity, label: 'API Requests', value: '2.4M', change: '+8%', color: 'from-neon-blue to-purple' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold flex items-center gap-2">
            👑 Owner Dashboard
          </h1>
          <p className="text-sm text-text-muted mt-1">Welcome back, Abdirahim. Full system control.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success border border-success/30">
            System Healthy
          </span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['overview', 'users', 'revenue', 'controls'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize whitespace-nowrap ${
              selectedTab === tab
                ? 'bg-purple/20 text-purple border border-purple/30'
                : 'bg-bg-card text-text-muted border border-white/10 hover:border-purple/20'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map(stat => (
          <div key={stat.label} className="glass-card p-4">
            <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={18} />
            </div>
            <p className="text-xl font-bold font-[var(--font-sora)]">{stat.value}</p>
            <p className="text-xs text-text-muted mt-0.5">{stat.label}</p>
            <p className={`text-xs mt-1 ${stat.change.startsWith('+') ? 'text-success' : 'text-text-muted'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {selectedTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Analytics Chart Placeholder */}
          <div className="glass-card p-5">
            <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4 flex items-center gap-2">
              <BarChart3 size={16} className="text-purple" /> Player Activity (7 Days)
            </h3>
            <div className="h-48 flex items-end gap-2 px-4">
              {[65, 78, 52, 90, 85, 73, 95].map((value, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${value * 1.6}px`,
                      background: `linear-gradient(180deg, #8B5CF6 0%, rgba(139,92,246,0.3) 100%)`,
                      boxShadow: '0 0 10px rgba(139,92,246,0.3)',
                    }}
                  />
                  <span className="text-[10px] text-text-muted">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-5">
            <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4 flex items-center gap-2">
              <Activity size={16} className="text-neon-blue" /> Recent Activity
            </h3>
            <div className="space-y-3">
              {[
                { action: 'New user registered', user: 'SahraCop', time: '2 min ago', icon: '👤' },
                { action: 'Premium purchased', user: 'MohamedDrift', time: '15 min ago', icon: '💎' },
                { action: 'Server created', user: 'NuurGamer', time: '1 hour ago', icon: '🖥️' },
                { action: 'Report resolved', user: 'HassanGamer', time: '2 hours ago', icon: '✅' },
                { action: 'Mod uploaded', user: 'CarModsHQ', time: '3 hours ago', icon: '📦' },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <span className="text-lg">{activity.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-text-muted">by {activity.user}</p>
                  </div>
                  <span className="text-xs text-text-muted/50">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'users' && (
        <div className="glass-card p-5">
          <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4 flex items-center gap-2">
            <Eye size={16} className="text-purple" /> All Users ({users.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-text-muted border-b border-white/10">
                  <th className="text-left py-3 px-2">User</th>
                  <th className="text-left py-3 px-2">Role</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Level</th>
                  <th className="text-left py-3 px-2">Premium</th>
                  <th className="text-left py-3 px-2">Wallet</th>
                  <th className="text-left py-3 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => {
                  const config = roleConfig[user.role];
                  return (
                    <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple/30 to-neon-blue/30 flex items-center justify-center text-xs font-bold">
                            {user.username.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{user.username}</p>
                            <p className="text-[10px] text-text-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className="text-xs" style={{ color: config.color }}>
                          {config.icon} {config.label}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          user.status === 'online' ? 'bg-success/20 text-success' : user.status === 'away' ? 'bg-warning/20 text-warning' : 'bg-white/10 text-text-muted'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-sm">Lv.{user.level}</td>
                      <td className="py-3 px-2">
                        {user.isPremium ? <Crown size={14} className="text-purple" /> : <span className="text-text-muted text-xs">—</span>}
                      </td>
                      <td className="py-3 px-2 text-sm text-success">${user.wallet.toLocaleString()}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1">
                          <button className="p-1 rounded hover:bg-purple/20 text-text-muted hover:text-purple transition-colors" title="Give Role">
                            <Shield size={14} />
                          </button>
                          <button className="p-1 rounded hover:bg-danger/20 text-text-muted hover:text-danger transition-colors" title="Ban">
                            <Ban size={14} />
                          </button>
                          <button className="p-1 rounded hover:bg-pink-glow/20 text-text-muted hover:text-pink-glow transition-colors" title="Give Premium">
                            <Crown size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedTab === 'revenue' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-5">
            <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4">Revenue Breakdown</h3>
            <div className="space-y-4">
              {[
                { label: 'Premium Subscriptions', amount: '$4,280', percent: 51 },
                { label: 'Server Hosting', amount: '$2,150', percent: 25 },
                { label: 'Marketplace Sales', amount: '$1,340', percent: 16 },
                { label: 'Boost Purchases', amount: '$662', percent: 8 },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className="text-success font-medium">{item.amount}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple to-neon-blue"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4">Payment History</h3>
            <div className="space-y-3">
              {[
                { type: 'Premium', user: 'MohamedDrift', amount: '+$9.99', time: '15 min ago' },
                { type: 'Hosting', user: 'NuurGamer', amount: '+$24.99', time: '2 hours ago' },
                { type: 'Marketplace', user: 'Player456', amount: '+$4.99', time: '5 hours ago' },
                { type: 'Premium', user: 'GamerPro', amount: '+$71.88', time: '1 day ago' },
              ].map((payment, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
                  <div className="flex-1">
                    <p className="text-sm">{payment.type} — {payment.user}</p>
                    <p className="text-xs text-text-muted">{payment.time}</p>
                  </div>
                  <span className="text-sm text-success font-medium">{payment.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'controls' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Shield, label: 'Give Roles', desc: 'Assign staff roles to users', color: 'text-purple' },
            { icon: Ban, label: 'Ban System', desc: 'Ban or unban users', color: 'text-danger' },
            { icon: Crown, label: 'Add Premium', desc: 'Give premium to users', color: 'text-pink-glow' },
            { icon: Ticket, label: 'Create Coupons', desc: 'Generate discount codes', color: 'text-warning' },
            { icon: Power, label: 'Shutdown Servers', desc: 'Emergency server shutdown', color: 'text-danger' },
            { icon: Bell, label: 'Send Notifications', desc: 'Send push to all users', color: 'text-neon-blue' },
            { icon: Gift, label: 'Create Giveaway', desc: 'Set up community giveaways', color: 'text-success' },
            { icon: TrendingUp, label: 'View Analytics', desc: 'Detailed usage analytics', color: 'text-purple' },
            { icon: DollarSign, label: 'Manage Payments', desc: 'View and manage payments', color: 'text-success' },
          ].map(control => (
            <button key={control.label} className="glass-card p-5 text-left hover:scale-[1.02] transition-all group">
              <control.icon size={24} className={`${control.color} mb-3 group-hover:scale-110 transition-transform`} />
              <h3 className="font-[var(--font-sora)] font-semibold text-sm mb-1">{control.label}</h3>
              <p className="text-xs text-text-muted">{control.desc}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
