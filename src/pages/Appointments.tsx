import { MOCK_PATIENTS } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, Clock, User, MapPin } from 'lucide-react';

const Appointments = () => {
  const { user } = useAuth();
  const isPatient = user?.role === 'patient';
  const allAppts = isPatient
    ? MOCK_PATIENTS[0].appointments
    : MOCK_PATIENTS.flatMap(p => p.appointments.map(a => ({ ...a, patientName: p.name })));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Calendar className="h-6 w-6 text-primary" /> Appointments
        </h1>
        <p className="text-muted-foreground mt-1">{isPatient ? 'Your upcoming appointments' : 'Patient appointment schedule'}</p>
      </div>

      <div className="space-y-3">
        {allAppts.map((appt: any) => (
          <div key={appt.id} className="bg-card rounded-lg border border-border p-4 shadow-card flex items-center justify-between hover:shadow-elevated transition-shadow">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{appt.type}</p>
                {appt.patientName && <p className="text-xs text-muted-foreground">Patient: {appt.patientName}</p>}
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {new Date(appt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {appt.time}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" /> {appt.doctor}
                  </span>
                </div>
              </div>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${appt.status === 'scheduled' ? 'bg-primary/10 text-primary' : appt.status === 'completed' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>
              {appt.status}
            </span>
          </div>
        ))}
        {allAppts.length === 0 && (
          <p className="text-center text-muted-foreground py-8">No upcoming appointments</p>
        )}
      </div>
    </div>
  );
};

export default Appointments;
