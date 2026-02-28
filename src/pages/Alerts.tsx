import { useState } from 'react';
import { MOCK_ALERTS } from '@/lib/mockData';
import { AlertTriangle, Bell, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert as AlertType } from '@/lib/types';

const typeStyles = {
  critical: { bg: 'bg-destructive/5 border-destructive/20', icon: <ShieldAlert className="h-5 w-5 text-destructive" />, badge: 'bg-destructive/10 text-destructive' },
  warning: { bg: 'bg-warning/5 border-warning/20', icon: <AlertTriangle className="h-5 w-5 text-warning" />, badge: 'bg-warning/10 text-warning' },
  info: { bg: 'bg-info/5 border-info/20', icon: <Info className="h-5 w-5 text-info" />, badge: 'bg-info/10 text-info' },
};

const Alerts = () => {
  const [alerts, setAlerts] = useState<AlertType[]>(MOCK_ALERTS);
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');

  const acknowledge = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.type === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Bell className="h-6 w-6 text-primary" /> Alert Center
        </h1>
        <p className="text-muted-foreground mt-1">{alerts.filter(a => !a.acknowledged).length} unacknowledged alerts</p>
      </div>

      <div className="flex gap-2">
        {(['all', 'critical', 'warning', 'info'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
            {f} {f !== 'all' && `(${alerts.filter(a => a.type === f).length})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(alert => {
          const style = typeStyles[alert.type];
          return (
            <div key={alert.id} className={`flex items-start gap-4 p-4 rounded-lg border ${style.bg} ${!alert.acknowledged && alert.type === 'critical' ? 'pulse-alert' : ''}`}>
              {style.icon}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">{alert.patientName}</span>
                  <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded ${style.badge}`}>{alert.type}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{alert.category}</span>
                </div>
                <p className="text-sm text-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(alert.timestamp).toLocaleString()}</p>
              </div>
              {!alert.acknowledged ? (
                <Button variant="outline" size="sm" onClick={() => acknowledge(alert.id)} className="flex-shrink-0">
                  Acknowledge
                </Button>
              ) : (
                <span className="text-xs text-success flex items-center gap-1 flex-shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Done
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Alerts;
