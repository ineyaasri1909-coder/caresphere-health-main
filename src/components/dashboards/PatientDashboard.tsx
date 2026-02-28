import { useState } from 'react';
import StatCard from '@/components/StatCard';
import RiskBadge from '@/components/RiskBadge';
import { MOCK_PATIENTS, MOCK_MISSIONS } from '@/lib/mockData';
import { Heart, Pill, Target, Trophy, TrendingUp, Calendar, Flame, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const PatientDashboard = () => {
  const patient = MOCK_PATIENTS[0]; // Maria Rodriguez — logged-in patient
  const [missions, setMissions] = useState(MOCK_MISSIONS);

  const completedMissions = missions.filter(m => m.completed).length;
  const totalPoints = missions.filter(m => m.completed).reduce((s, m) => s + m.points, 0);

  const trendData = patient.labResults.slice().reverse().map(lr => ({
    date: new Date(lr.date).toLocaleDateString('en-US', { month: 'short' }),
    glucose: lr.glucose,
    hba1c: lr.hba1c ? lr.hba1c * 10 : undefined,
    bp: lr.bp_systolic,
  }));

  const toggleMission = (id: string) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome, {patient.name.split(' ')[0]} 👋</h1>
          <p className="text-muted-foreground mt-1">Your health overview & daily progress</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning/10 text-warning">
            <Flame className="h-4 w-4" />
            <span className="text-sm font-bold">{patient.streakDays} day streak</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary">
            <Trophy className="h-4 w-4" />
            <span className="text-sm font-bold">{patient.rewardPoints} pts</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Risk Score" value={patient.riskScore} icon={<Activity className="h-5 w-5" />} subtitle={patient.riskTrend === 'worsening' ? 'Trending up ⚠️' : patient.riskTrend === 'improving' ? 'Improving ✓' : 'Stable'} variant={patient.riskScore >= 75 ? 'danger' : patient.riskScore >= 50 ? 'warning' : 'success'} />
        <StatCard title="Med Adherence" value={`${patient.adherence.medication}%`} icon={<Pill className="h-5 w-5" />} variant={patient.adherence.medication < 70 ? 'warning' : 'success'} />
        <StatCard title="Today's Missions" value={`${completedMissions}/${missions.length}`} icon={<Target className="h-5 w-5" />} subtitle={`+${totalPoints} points earned`} variant="primary" />
        <StatCard title="Next Appointment" value={patient.appointments[0]?.date ? new Date(patient.appointments[0].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'None'} icon={<Calendar className="h-5 w-5" />} subtitle={patient.appointments[0]?.type} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vitals */}
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Current Vitals</h3>
          <div className="space-y-3">
            {[
              { label: 'Blood Pressure', value: patient.vitals.bp, unit: 'mmHg', warn: parseInt(patient.vitals.bp) > 140 },
              { label: 'Heart Rate', value: patient.vitals.heartRate, unit: 'BPM', warn: patient.vitals.heartRate > 100 },
              { label: 'Blood Glucose', value: patient.vitals.glucose, unit: 'mg/dL', warn: patient.vitals.glucose > 180 },
              { label: 'SpO2', value: `${patient.vitals.spo2}%`, unit: '', warn: patient.vitals.spo2 < 95 },
              { label: 'Weight', value: `${patient.vitals.weight} kg`, unit: '', warn: false },
            ].map(v => (
              <div key={v.label} className={`flex justify-between items-center p-2.5 rounded-md ${v.warn ? 'bg-destructive/5 border border-destructive/15' : 'bg-muted/50'}`}>
                <span className="text-sm text-muted-foreground">{v.label}</span>
                <span className={`text-sm font-semibold ${v.warn ? 'text-destructive' : 'text-foreground'}`}>{v.value} {v.unit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Health Trends</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
              <XAxis dataKey="date" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <YAxis fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <Tooltip />
              <Area type="monotone" dataKey="glucose" stroke="hsl(205, 80%, 36%)" fill="hsl(205, 80%, 36%)" fillOpacity={0.1} name="Glucose" strokeWidth={2} />
              <Area type="monotone" dataKey="bp" stroke="hsl(0, 72%, 51%)" fill="hsl(0, 72%, 51%)" fillOpacity={0.1} name="Systolic BP" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Missions */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" /> Today's Health Missions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {missions.map(m => (
            <button key={m.id} onClick={() => toggleMission(m.id)}
              className={`p-4 rounded-lg border text-left transition-all ${m.completed ? 'bg-success/5 border-success/20' : 'bg-card border-border hover:border-primary/30'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold uppercase tracking-wide ${m.completed ? 'text-success' : 'text-muted-foreground'}`}>{m.category}</span>
                <span className="text-xs font-bold text-primary">+{m.points} pts</span>
              </div>
              <p className={`text-sm font-medium ${m.completed ? 'text-success line-through' : 'text-foreground'}`}>{m.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{m.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Medication Schedule */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Pill className="h-4 w-4 text-primary" /> Today's Medication Schedule
        </h3>
        <div className="space-y-2">
          {patient.medications.map(med => (
            <div key={med.id} className={`flex items-center justify-between p-3 rounded-lg border ${med.taken ? 'bg-success/5 border-success/20' : 'border-border'}`}>
              <div>
                <p className="text-sm font-medium text-foreground">{med.name} — {med.dosage}</p>
                <p className="text-xs text-muted-foreground">{med.frequency} • {med.time.join(', ')}</p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${med.taken ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                {med.taken ? '✓ Taken' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
