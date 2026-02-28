import StatCard from '@/components/StatCard';
import RiskBadge from '@/components/RiskBadge';
import { MOCK_PATIENTS, MOCK_ALERTS, DISEASE_DISTRIBUTION, RISK_TREND_DATA } from '@/lib/mockData';
import { Users, AlertTriangle, TrendingUp, Activity, ShieldAlert } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

const AdminDashboard = () => {
  const highRisk = MOCK_PATIENTS.filter(p => p.riskScore >= 75);
  const criticalAlerts = MOCK_ALERTS.filter(a => a.type === 'critical' && !a.acknowledged);
  const avgAdherence = Math.round(MOCK_PATIENTS.reduce((sum, p) => sum + p.adherence.medication, 0) / MOCK_PATIENTS.length);
  const nonAdherent = MOCK_PATIENTS.filter(p => p.adherence.medication < 70);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Hospital Analytics</h1>
        <p className="text-muted-foreground mt-1">System-wide overview • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value={MOCK_PATIENTS.length} icon={<Users className="h-5 w-5" />} trend={{ value: '+12 this month', positive: true }} variant="primary" />
        <StatCard title="High Risk" value={highRisk.length} icon={<ShieldAlert className="h-5 w-5" />} subtitle="Score ≥ 75" variant="danger" />
        <StatCard title="Critical Alerts" value={criticalAlerts.length} icon={<AlertTriangle className="h-5 w-5" />} subtitle="Unacknowledged" variant="warning" />
        <StatCard title="Avg Adherence" value={`${avgAdherence}%`} icon={<Activity className="h-5 w-5" />} trend={{ value: '-3% vs last month', positive: false }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Disease Distribution */}
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Disease Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={DISEASE_DISTRIBUTION} cx="50%" cy="50%" outerRadius={90} innerRadius={50} dataKey="count" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                {DISEASE_DISTRIBUTION.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Trends */}
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Risk Score Trends (6 months)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={RISK_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
              <XAxis dataKey="month" fontSize={12} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <YAxis fontSize={12} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="avgRisk" stroke="hsl(205, 80%, 36%)" name="Avg Risk Score" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="highRisk" stroke="hsl(0, 72%, 51%)" name="High Risk Patients" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Non-Adherent Patients */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">Non-Adherent Patients (Med Adherence &lt; 70%)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2.5 px-3 font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-2.5 px-3 font-medium text-muted-foreground">Conditions</th>
                <th className="text-left py-2.5 px-3 font-medium text-muted-foreground">Risk</th>
                <th className="text-left py-2.5 px-3 font-medium text-muted-foreground">Med %</th>
                <th className="text-left py-2.5 px-3 font-medium text-muted-foreground">Exercise %</th>
              </tr>
            </thead>
            <tbody>
              {nonAdherent.map(p => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2.5 px-3 font-medium text-foreground">{p.name}</td>
                  <td className="py-2.5 px-3 text-muted-foreground">{p.conditions.slice(0, 2).join(', ')}</td>
                  <td className="py-2.5 px-3"><RiskBadge score={p.riskScore} /></td>
                  <td className="py-2.5 px-3"><span className={p.adherence.medication < 60 ? 'text-destructive font-semibold' : 'text-warning font-semibold'}>{p.adherence.medication}%</span></td>
                  <td className="py-2.5 px-3 text-muted-foreground">{p.adherence.exercise}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
