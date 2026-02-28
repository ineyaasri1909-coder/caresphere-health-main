import RiskBadge from '@/components/RiskBadge';
import { MOCK_PATIENTS } from '@/lib/mockData';
import { Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Patients = () => {
  const { user } = useAuth();
  const patients = MOCK_PATIENTS;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" /> Patient Registry
        </h1>
        <p className="text-muted-foreground mt-1">{patients.length} active patients</p>
      </div>

      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Patient</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Age/Gender</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Conditions</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Risk</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">BP</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Glucose</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Adherence</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Visit</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                <td className="py-3 px-4 font-medium text-foreground">{p.name}</td>
                <td className="py-3 px-4 text-muted-foreground">{p.age}{p.gender}</td>
                <td className="py-3 px-4 text-muted-foreground text-xs">{p.conditions.slice(0, 2).join(', ')}</td>
                <td className="py-3 px-4"><RiskBadge score={p.riskScore} /></td>
                <td className="py-3 px-4 text-muted-foreground">{p.vitals.bp}</td>
                <td className={`py-3 px-4 font-medium ${p.vitals.glucose > 180 ? 'text-destructive' : 'text-foreground'}`}>{p.vitals.glucose}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs font-semibold ${p.adherence.medication >= 80 ? 'text-success' : p.adherence.medication >= 60 ? 'text-warning' : 'text-destructive'}`}>
                    {p.adherence.medication}%
                  </span>
                </td>
                <td className="py-3 px-4 text-muted-foreground text-xs">{p.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patients;
