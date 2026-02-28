import { useState } from 'react';
import { MOCK_MISSIONS } from '@/lib/mockData';
import { Target, Flame, Trophy, CheckCircle2, Circle } from 'lucide-react';

const Missions = () => {
  const [missions, setMissions] = useState(MOCK_MISSIONS);

  const toggle = (id: string) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  const completed = missions.filter(m => m.completed).length;
  const earned = missions.filter(m => m.completed).reduce((s, m) => s + m.points, 0);
  const total = missions.reduce((s, m) => s + m.points, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" /> Daily Health Missions
          </h1>
          <p className="text-muted-foreground mt-1">Complete missions to earn points and build your streak</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning/10 text-warning">
            <Flame className="h-4 w-4" /> <span className="text-sm font-bold">3 day streak</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary">
            <Trophy className="h-4 w-4" /> <span className="text-sm font-bold">420 pts</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">{completed}/{missions.length} missions complete</span>
          <span className="text-sm font-bold text-primary">{earned}/{total} pts</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div className="h-full gradient-primary rounded-full transition-all duration-500" style={{ width: `${(completed / missions.length) * 100}%` }} />
        </div>
      </div>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {missions.map(m => (
          <button key={m.id} onClick={() => toggle(m.id)}
            className={`p-5 rounded-lg border text-left transition-all ${m.completed ? 'bg-success/5 border-success/20' : 'bg-card border-border hover:border-primary/30 hover:shadow-elevated'}`}>
            <div className="flex items-start gap-3">
              {m.completed ? <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" /> : <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold ${m.completed ? 'text-success line-through' : 'text-foreground'}`}>{m.title}</p>
                  <span className="text-xs font-bold text-primary">+{m.points}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{m.description}</p>
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground mt-2 inline-block">{m.category}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Missions;
