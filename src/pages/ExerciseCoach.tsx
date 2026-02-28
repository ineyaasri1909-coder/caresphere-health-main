import { useState, useEffect, useRef } from 'react';
import { MOCK_EXERCISES } from '@/lib/mockData';
import { Dumbbell, Play, Pause, RotateCcw, Flame, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ExerciseCoach = () => {
  const [selectedExercise, setSelectedExercise] = useState(MOCK_EXERCISES[0]);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(MOCK_EXERCISES[0].duration * 60);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedToday, setCompletedToday] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setCompletedToday(c => c + 1);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isActive, timeLeft]);

  const selectExercise = (ex: typeof MOCK_EXERCISES[0]) => {
    setSelectedExercise(ex);
    setTimeLeft(ex.duration * 60);
    setIsActive(false);
    setCurrentStep(0);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const progress = ((selectedExercise.duration * 60 - timeLeft) / (selectedExercise.duration * 60)) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" /> Smart Exercise Coach
          </h1>
          <p className="text-muted-foreground mt-1">Disease-specific exercises tailored for you</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span className="text-sm font-bold">{completedToday} completed today</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Exercise List */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Recommended Exercises</h3>
          {MOCK_EXERCISES.map(ex => (
            <button key={ex.id} onClick={() => selectExercise(ex)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${selectedExercise.id === ex.id ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/30'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-foreground">{ex.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{ex.duration} min • {ex.intensity}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${ex.intensity === 'low' ? 'bg-success/10 text-success' : ex.intensity === 'moderate' ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'}`}>
                  {ex.intensity}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {ex.targetConditions.map(c => (
                  <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{c}</span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Active Session */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-lg border border-border p-6 shadow-card text-center">
            <h2 className="text-lg font-bold text-foreground mb-2">{selectedExercise.name}</h2>
            <p className="text-sm text-muted-foreground mb-6">{selectedExercise.intensity} intensity • {selectedExercise.duration} minutes</p>

            {/* Timer Circle */}
            <div className="relative mx-auto w-48 h-48 mb-6">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                <circle cx="100" cy="100" r="85" fill="none" stroke="hsl(210, 20%, 90%)" strokeWidth="10" />
                <circle cx="100" cy="100" r="85" fill="none" stroke="hsl(174, 62%, 40%)" strokeWidth="10" strokeDasharray={`${progress * 5.34} 534`} strokeLinecap="round" className="transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground font-mono">{formatTime(timeLeft)}</span>
                <span className="text-xs text-muted-foreground mt-1">{timeLeft === 0 ? 'Complete!' : isActive ? 'In Progress' : 'Ready'}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <Button variant="outline" size="icon" onClick={() => { setTimeLeft(selectedExercise.duration * 60); setIsActive(false); setCurrentStep(0); }}>
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button size="lg" className={`px-8 ${isActive ? 'bg-warning hover:bg-warning/90' : 'gradient-primary'} text-primary-foreground`} onClick={() => setIsActive(!isActive)}>
                {isActive ? <><Pause className="h-5 w-5 mr-2" /> Pause</> : <><Play className="h-5 w-5 mr-2" /> MAKE A MOVE</>}
              </Button>
            </div>

            {/* Instructions */}
            <div className="text-left bg-muted/50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-foreground mb-3">Instructions</h4>
              <div className="space-y-2">
                {selectedExercise.instructions.map((inst, i) => (
                  <div key={i} className={`flex items-start gap-2.5 p-2 rounded-md transition-colors ${i === currentStep && isActive ? 'bg-primary/10' : ''}`}>
                    <span className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${i <= currentStep && isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{i + 1}</span>
                    <p className="text-sm text-foreground">{inst}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCoach;
