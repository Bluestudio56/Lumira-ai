import { Bell, X, CheckCheck, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import { useApp } from '../context/useApp';

export default function Notifications() {
  const { notifications, dismissNotification } = useApp();

  const iconMap = {
    info: Info,
    success: CheckCheck,
    warning: AlertTriangle,
    error: AlertCircle,
  };

  const colorMap = {
    info: 'text-neon-blue bg-neon-blue/10 border-neon-blue/20',
    success: 'text-success bg-success/10 border-success/20',
    warning: 'text-warning bg-warning/10 border-warning/20',
    error: 'text-danger bg-danger/10 border-danger/20',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-orbitron)] text-2xl font-bold flex items-center gap-2">
            <Bell size={24} className="text-purple" /> Notifications
          </h1>
          <p className="text-sm text-text-muted mt-1">{notifications.length} notifications</p>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map(notif => {
          const Icon = iconMap[notif.type];
          return (
            <div key={notif.id} className={`glass-card p-4 flex items-start gap-4 border ${colorMap[notif.type]} animate-slide-up`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorMap[notif.type]}`}>
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-[var(--font-sora)] font-semibold text-sm">{notif.title}</h3>
                <p className="text-xs text-text-muted mt-1">{notif.message}</p>
                <p className="text-[10px] text-text-muted/50 mt-2">{new Date(notif.timestamp).toLocaleString()}</p>
              </div>
              <button
                onClick={() => dismissNotification(notif.id)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-text-muted hover:text-text-white transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="glass-card p-12 text-center">
            <Bell size={48} className="text-text-muted/20 mx-auto mb-4" />
            <p className="text-text-muted text-lg">No notifications</p>
            <p className="text-text-muted/50 text-sm mt-1">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
