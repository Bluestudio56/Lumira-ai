import { Shield, UserCheck, AlertTriangle, MessageSquare, Ban, Volume2 } from 'lucide-react';
import { staffMembers, roleConfig, users } from '../data/mockData';

export default function StaffPanel() {
  const recentReports = [
    { id: 'r1', user: 'Player123', reason: 'Cheating - speed hack', status: 'open', severity: 'high' },
    { id: 'r2', user: 'GamerX', reason: 'Toxic behavior in chat', status: 'reviewing', severity: 'medium' },
    { id: 'r3', user: 'Noob99', reason: 'Exploiting economy bug', status: 'resolved', severity: 'high' },
    { id: 'r4', user: 'TrollKing', reason: 'Spam in global chat', status: 'open', severity: 'low' },
  ];

  const statusColors: Record<string, string> = {
    open: 'bg-danger/20 text-danger',
    reviewing: 'bg-warning/20 text-warning',
    resolved: 'bg-success/20 text-success',
  };

  const severityColors: Record<string, string> = {
    high: 'text-danger',
    medium: 'text-warning',
    low: 'text-neon-blue',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[var(--font-orbitron)] text-2xl font-bold flex items-center gap-2">
          <Shield size={24} className="text-purple" /> Staff Panel
        </h1>
        <p className="text-sm text-text-muted mt-1">Manage staff, reports and community moderation</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Ban, label: 'Ban User', color: 'from-danger to-red-700' },
          { icon: Volume2, label: 'Mute User', color: 'from-warning to-amber-700' },
          { icon: MessageSquare, label: 'Send Warning', color: 'from-neon-blue to-blue-700' },
          { icon: UserCheck, label: 'Verify User', color: 'from-success to-emerald-700' },
        ].map(action => (
          <button key={action.label} className={`glass-card p-4 flex items-center gap-3 hover:scale-[1.02] transition-all`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shrink-0`}>
              <action.icon size={18} />
            </div>
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff Members */}
        <div className="glass-card p-5">
          <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4">Staff Members ({staffMembers.length})</h3>
          <div className="space-y-3">
            {staffMembers.map(member => {
              const config = roleConfig[member.role];
              return (
                <div key={member.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple/30 to-neon-blue/30 flex items-center justify-center text-sm font-bold">
                      {member.username.charAt(0)}
                    </div>
                    <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-bg-card ${
                      member.status === 'online' ? 'bg-success' : 'bg-text-muted'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{member.username}</p>
                    <p className="text-xs" style={{ color: config.color }}>
                      {config.icon} {config.label}
                    </p>
                  </div>
                  <span className={`text-xs ${member.status === 'online' ? 'text-success' : 'text-text-muted'}`}>
                    {member.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reports */}
        <div className="glass-card p-5">
          <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4 flex items-center gap-2">
            <AlertTriangle size={16} className="text-warning" /> Recent Reports
          </h3>
          <div className="space-y-3">
            {recentReports.map(report => (
              <div key={report.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                <div className={`w-2 h-2 rounded-full ${severityColors[report.severity]} shrink-0`}>
                  <div className={`w-2 h-2 rounded-full ${report.severity === 'high' ? 'bg-danger' : report.severity === 'medium' ? 'bg-warning' : 'bg-neon-blue'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{report.user}</p>
                  <p className="text-xs text-text-muted truncate">{report.reason}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColors[report.status]}`}>
                  {report.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role System */}
      <div className="glass-card p-5">
        <h3 className="font-[var(--font-orbitron)] text-sm font-bold mb-4">Role System</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(roleConfig).map(([key, config]) => (
            <div key={key} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-purple/20 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{config.icon}</span>
                <span className="font-medium text-sm" style={{ color: config.color }}>{config.label}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {config.permissions.map(perm => (
                  <span key={perm} className="text-[10px] bg-white/5 text-text-muted px-2 py-0.5 rounded-full">
                    {perm}
                  </span>
                ))}
              </div>
              <p className="text-xs text-text-muted/50 mt-2">
                {users.filter(u => u.role === key).length} members
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
