import StatCard from '@/components/StatCard';
import RiskBadge from '@/components/RiskBadge';
import { MOCK_PATIENTS, MOCK_ALERTS } from '@/lib/mockData';
import { Users, AlertTriangle, Calendar, TrendingUp, Bell } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DoctorDashboard = () => {
  const sortedByRisk = [...MOCK_PATIENTS].sort((a, b) => b.riskScore - a.riskScore);
  const criticalAlerts = MOCK_ALERTS.filter(a => a.type === 'critical' && !a.acknowledged);
  const todayAppts = MOCK_PATIENTS.flatMap(p => p.appointments).filter(a => a.status === 'scheduled').slice(0, 5);

  const riskDistribution = [
    { range: '0-25', count: MOCK_PATIENTS.filter(p => p.riskScore < 25).length, fill: 'hsl(152, 60%, 40%)' },
    { range: '25-50', count: MOCK_PATIENTS.filter(p => p.riskScore >= 25 && p.riskScore < 50).length, fill: 'hsl(174, 62%, 40%)' },
    { range: '50-75', count: MOCK_PATIENTS.filter(p => p.riskScore >= 50 && p.riskScore < 75).length, fill: 'hsl(38, 92%, 50%)' },
    { range: '75-100', count: MOCK_PATIENTS.filter(p => p.riskScore >= 75).length, fill: 'hsl(0, 72%, 51%)' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Doctor Dashboard</h1>
        <p className="text-muted-foreground mt-1">Your patients & clinical alerts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Patients" value={MOCK_PATIENTS.length} icon={<Users className="h-5 w-5" />} variant="primary" />
        <StatCard title="Critical Alerts" value={criticalAlerts.length} icon={<AlertTriangle className="h-5 w-5" />} variant="danger" />
        <StatCard title="Today's Appts" value={todayAppts.length} icon={<Calendar className="h-5 w-5" />} variant="default" />
        <StatCard title="Worsening" value={MOCK_PATIENTS.filter(p => p.riskTrend === 'worsening').length} icon={<TrendingUp className="h-5 w-5" />} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Patients */}
        <div className="lg:col-span-2 bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Priority Patients (by risk score)</h3>
          <div className="space-y-2">
            {sortedByRisk.slice(0, 6).map((p, i) => (
              <div key={p.id} className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${p.riskScore >= 75 ? 'border-destructive/20 bg-destructive/5' : 'border-border hover:bg-muted/50'}`}>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-5">#{i + 1}</span>
                  <div>
                    <p className="font-medium text-foreground text-sm">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.conditions.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">BP: {p.vitals.bp}</p>
                    <p className="text-xs text-muted-foreground">HR: {p.vitals.heartRate} • SpO2: {p.vitals.spo2}%</p>
                  </div>
                  <RiskBadge score={p.riskScore} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Distribution + Alerts */}
        <div className="space-y-6">
          <div className="bg-card rounded-lg border border-border p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={riskDistribution}>
                <XAxis dataKey="range" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
                <YAxis fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {riskDistribution.map((entry, i) => (
                    <rect key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-lg border border-border p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4 text-destructive" /> Critical Alerts
            </h3>
            <div className="space-y-2">
              {criticalAlerts.slice(0, 4).map(a => (
                <div key={a.id} className="p-2.5 rounded-md bg-destructive/5 border border-destructive/15">
                  <p className="text-xs font-semibold text-foreground">{a.patientName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
