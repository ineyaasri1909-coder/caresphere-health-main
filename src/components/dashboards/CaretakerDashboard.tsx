import StatCard from '@/components/StatCard';
import RiskBadge from '@/components/RiskBadge';
import { MOCK_PATIENTS, MOCK_ALERTS } from '@/lib/mockData';
import { Users, AlertTriangle, Pill, Activity } from 'lucide-react';

const CaretakerDashboard = () => {
  const assignedPatients = MOCK_PATIENTS.filter(p => p.assignedCaretaker === 'Emily Parker');
  const myAlerts = MOCK_ALERTS.filter(a => assignedPatients.some(p => p.id === a.patientId));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Caretaker Dashboard</h1>
        <p className="text-muted-foreground mt-1">Monitoring assigned patients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assigned Patients" value={assignedPatients.length} icon={<Users className="h-5 w-5" />} variant="primary" />
        <StatCard title="Active Alerts" value={myAlerts.filter(a => !a.acknowledged).length} icon={<AlertTriangle className="h-5 w-5" />} variant="danger" />
        <StatCard title="Avg Adherence" value={`${Math.round(assignedPatients.reduce((s, p) => s + p.adherence.medication, 0) / (assignedPatients.length || 1))}%`} icon={<Pill className="h-5 w-5" />} />
        <StatCard title="Critical Risk" value={assignedPatients.filter(p => p.riskScore >= 75).length} icon={<Activity className="h-5 w-5" />} variant="warning" />
      </div>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assignedPatients.map(p => (
          <div key={p.id} className={`bg-card rounded-lg border p-5 shadow-card ${p.riskScore >= 75 ? 'border-destructive/30' : 'border-border'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground">{p.age}y • {p.conditions.join(', ')}</p>
              </div>
              <RiskBadge score={p.riskScore} size="md" />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground">BP</p>
                <p className="text-sm font-semibold text-foreground">{p.vitals.bp}</p>
              </div>
              <div className="text-center p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground">HR</p>
                <p className="text-sm font-semibold text-foreground">{p.vitals.heartRate}</p>
              </div>
              <div className="text-center p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground">SpO2</p>
                <p className={`text-sm font-semibold ${p.vitals.spo2 < 95 ? 'text-destructive' : 'text-foreground'}`}>{p.vitals.spo2}%</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Medication</span>
                <span className={`font-semibold ${p.adherence.medication < 70 ? 'text-destructive' : 'text-success'}`}>{p.adherence.medication}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${p.adherence.medication < 70 ? 'bg-destructive' : 'bg-success'}`} style={{ width: `${p.adherence.medication}%` }} />
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Exercise</span>
                <span className="font-semibold text-muted-foreground">{p.adherence.exercise}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${p.adherence.exercise}%` }} />
              </div>
            </div>

            {/* Alerts for this patient */}
            {myAlerts.filter(a => a.patientId === p.id && !a.acknowledged).length > 0 && (
              <div className="mt-4 pt-3 border-t border-border">
                <p className="text-xs font-semibold text-destructive mb-2 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Active Alerts
                </p>
                {myAlerts.filter(a => a.patientId === p.id && !a.acknowledged).map(a => (
                  <p key={a.id} className="text-xs text-muted-foreground py-0.5">• {a.message}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaretakerDashboard;
