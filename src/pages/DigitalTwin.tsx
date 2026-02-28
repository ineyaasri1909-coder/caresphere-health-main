import { useState } from 'react';
import { MOCK_PATIENTS } from '@/lib/mockData';
import { Slider } from '@/components/ui/slider';
import { FlaskConical, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';

const DigitalTwin = () => {
  const patient = MOCK_PATIENTS[0];
  const [exercise, setExercise] = useState(42);
  const [diet, setDiet] = useState(55);
  const [medAdherence, setMedAdherence] = useState(68);
  const [weight, setWeight] = useState(82);

  // Simulated risk calculation
  const calcRisk = (ex: number, di: number, med: number, w: number) => {
    const baseRisk = 72;
    const exFactor = (50 - ex) * 0.3;
    const diFactor = (50 - di) * 0.25;
    const medFactor = (80 - med) * 0.35;
    const wFactor = (w - 70) * 0.4;
    return Math.max(5, Math.min(99, Math.round(baseRisk + exFactor + diFactor + medFactor + wFactor)));
  };

  const currentRisk = calcRisk(exercise, diet, medAdherence, weight);
  const improvedRisk = calcRisk(80, 80, 95, 72);
  const ignoredRisk = calcRisk(20, 30, 40, 90);

  const scenarios = [
    { name: 'Current Path', risk: currentRisk, color: 'hsl(38, 92%, 50%)', icon: <Minus className="h-5 w-5" /> },
    { name: 'Improved Lifestyle', risk: improvedRisk, color: 'hsl(152, 60%, 40%)', icon: <TrendingDown className="h-5 w-5" /> },
    { name: 'If Ignored', risk: ignoredRisk, color: 'hsl(0, 72%, 51%)', icon: <TrendingUp className="h-5 w-5" /> },
  ];

  // Explainable AI factor contributions
  const factors = [
    { name: 'Blood Glucose', contribution: 28, color: 'hsl(205, 80%, 36%)' },
    { name: 'Blood Pressure', contribution: 22, color: 'hsl(0, 72%, 51%)' },
    { name: 'Med Adherence', contribution: -(100 - medAdherence) * 0.2, color: 'hsl(38, 92%, 50%)' },
    { name: 'Physical Activity', contribution: -(100 - exercise) * 0.15, color: 'hsl(174, 62%, 40%)' },
    { name: 'Diet Quality', contribution: -(100 - diet) * 0.12, color: 'hsl(152, 60%, 40%)' },
    { name: 'BMI / Weight', contribution: (weight - 70) * 0.5, color: 'hsl(270, 50%, 50%)' },
    { name: 'Age Factor', contribution: 12, color: 'hsl(210, 15%, 50%)' },
  ].map(f => ({ ...f, contribution: Math.round(Math.abs(f.contribution) * 10) / 10, positive: f.contribution > 0 }));

  // Emergency predictions
  const emergencyGauges = [
    { label: 'Heart Attack', probability: 18, color: 'hsl(0, 72%, 51%)' },
    { label: 'Stroke', probability: 12, color: 'hsl(38, 92%, 50%)' },
    { label: 'Hypo Glycemic', probability: 8, color: 'hsl(205, 80%, 36%)' },
    { label: 'Hyper Glycemic', probability: 24, color: 'hsl(0, 62%, 45%)' },
  ];

  // 7-day deterioration
  const deterioration = [
    { day: 'Day 1', prob: 15 }, { day: 'Day 2', prob: 18 }, { day: 'Day 3', prob: 22 },
    { day: 'Day 4', prob: 28 }, { day: 'Day 5', prob: 35 }, { day: 'Day 6', prob: 42 }, { day: 'Day 7', prob: 48 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <FlaskConical className="h-6 w-6 text-primary" /> Digital Twin — What-If Simulator
        </h1>
        <p className="text-muted-foreground mt-1">Adjust lifestyle factors to see predicted health outcomes</p>
      </div>

      {/* Sliders */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-5">Adjust Parameters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'Exercise Level', value: exercise, set: setExercise, unit: '%' },
            { label: 'Diet Quality', value: diet, set: setDiet, unit: '%' },
            { label: 'Medication Adherence', value: medAdherence, set: setMedAdherence, unit: '%' },
            { label: 'Weight', value: weight, set: setWeight, unit: 'kg', min: 50, max: 120 },
          ].map(s => (
            <div key={s.label}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{s.label}</span>
                <span className="text-sm font-bold text-primary">{s.value}{s.unit}</span>
              </div>
              <Slider value={[s.value]} min={s.min || 0} max={s.max || 100} step={1} onValueChange={([v]) => s.set(v)} className="w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Scenario Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map(s => (
          <div key={s.name} className="bg-card rounded-lg border border-border p-5 shadow-card text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              {s.icon}
              <h3 className="text-sm font-semibold text-foreground">{s.name}</h3>
            </div>
            <div className="relative mx-auto w-28 h-28">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(210, 20%, 90%)" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={s.color} strokeWidth="8" strokeDasharray={`${s.risk * 2.64} 264`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-foreground">{s.risk}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Predicted Risk Score</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Explainable AI */}
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">🧠 AI Factor Contributions</h3>
          <div className="space-y-2.5">
            {factors.sort((a, b) => b.contribution - a.contribution).map(f => (
              <div key={f.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{f.name}</span>
                  <span className={`text-xs font-semibold ${f.positive ? 'text-destructive' : 'text-success'}`}>
                    {f.positive ? '+' : '-'}{f.contribution}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(f.contribution * 3, 100)}%`, backgroundColor: f.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Day Deterioration */}
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">⚠️ 7-Day Deterioration Probability</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deterioration}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
              <XAxis dataKey="day" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <YAxis fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} domain={[0, 60]} />
              <Tooltip />
              <Bar dataKey="prob" name="Deterioration %" radius={[3, 3, 0, 0]}>
                {deterioration.map((d, i) => (
                  <Cell key={i} fill={d.prob > 30 ? 'hsl(0, 72%, 51%)' : d.prob > 20 ? 'hsl(38, 92%, 50%)' : 'hsl(205, 80%, 36%)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Emergency Prediction */}
      <div className="bg-card rounded-lg border border-border p-5 shadow-card">
        <h3 className="text-sm font-semibold text-foreground mb-4">🚨 Emergency Event Prediction (30-day)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {emergencyGauges.map(g => (
            <div key={g.label} className="text-center">
              <div className="relative mx-auto w-20 h-20 mb-2">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(210, 20%, 90%)" strokeWidth="7" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke={g.color} strokeWidth="7" strokeDasharray={`${g.probability * 2.51} 251`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-foreground">{g.probability}%</span>
                </div>
              </div>
              <p className="text-xs font-medium text-muted-foreground">{g.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DigitalTwin;
