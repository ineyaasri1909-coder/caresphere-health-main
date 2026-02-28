import { useState } from 'react';
import { MOCK_PATIENTS } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Pill, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Medications = () => {
  const { user } = useAuth();
  const isPatient = user?.role === 'patient';
  const patients = isPatient ? [MOCK_PATIENTS[0]] : MOCK_PATIENTS;

  const [takenMeds, setTakenMeds] = useState<Set<string>>(new Set(['m1']));

  const toggleTaken = (medId: string) => {
    setTakenMeds(prev => {
      const next = new Set(prev);
      if (next.has(medId)) next.delete(medId); else next.add(medId);
      return next;
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Pill className="h-6 w-6 text-primary" /> Medication Management
        </h1>
        <p className="text-muted-foreground mt-1">{isPatient ? 'Your medication schedule & tracking' : 'Patient prescriptions overview'}</p>
      </div>

      {patients.map(patient => (
        <div key={patient.id} className="bg-card rounded-lg border border-border p-5 shadow-card">
          {!isPatient && (
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
              <div>
                <h3 className="font-semibold text-foreground">{patient.name}</h3>
                <p className="text-xs text-muted-foreground">{patient.conditions.join(', ')}</p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${patient.adherence.medication >= 80 ? 'bg-success/10 text-success' : patient.adherence.medication >= 60 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'}`}>
                {patient.adherence.medication}% adherence
              </span>
            </div>
          )}

          <div className="space-y-2">
            {patient.medications.map(med => {
              const taken = takenMeds.has(med.id);
              return (
                <div key={med.id} className={`flex items-center justify-between p-3.5 rounded-lg border transition-all ${taken ? 'bg-success/5 border-success/20' : 'border-border hover:bg-muted/30'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${taken ? 'bg-success/10' : 'bg-primary/10'}`}>
                      <Pill className={`h-4 w-4 ${taken ? 'text-success' : 'text-primary'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{med.name} — {med.dosage}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">{med.frequency}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                          <Clock className="h-3 w-3" /> {med.time.join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                  {isPatient && (
                    <Button variant={taken ? 'outline' : 'default'} size="sm" onClick={() => toggleTaken(med.id)}
                      className={taken ? 'border-success text-success hover:bg-success/10' : 'gradient-primary text-primary-foreground'}>
                      {taken ? <><CheckCircle2 className="h-4 w-4 mr-1" /> Taken</> : 'Mark Taken'}
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Medications;
