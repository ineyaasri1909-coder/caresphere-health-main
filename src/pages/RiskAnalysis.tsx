import { MOCK_PATIENTS } from '@/lib/mockData';
import { Gauge, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, LineChart, Line, Legend } from 'recharts';

const RiskAnalysis = () => {
  const patient = MOCK_PATIENTS[0];

  const factors = [
    { name: 'Blood Glucose', contribution: 28 },
    { name: 'Blood Pressure', contribution: 22 },
    { name: 'HbA1c Level', contribution: 18 },
    { name: 'Med Non-Adherence', contribution: 14 },
    { name: 'Physical Inactivity', contribution: 10 },
    { name: 'BMI', contribution: 5 },
    { name: 'Age Factor', contribution: 3 },
  ];

  const trendData = patient.labResults.slice().reverse().map(lr => ({
    date: new Date(lr.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    glucose: lr.glucose,
    hba1c: lr.hba1c ? lr.hba1c * 10 : 0,
    bp: lr.bp_systolic,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Gauge className="h-6 w-6 text-primary" /> Risk Analysis
        </h1>
        <p className="text-muted-foreground mt-1">Explainable AI risk breakdown for {patient.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Risk Factor Contributions</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={factors} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
              <XAxis type="number" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} domain={[0, 30]} />
              <YAxis type="category" dataKey="name" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} width={120} />
              <Tooltip />
              <Bar dataKey="contribution" name="Contribution %" radius={[0, 4, 4, 0]}>
                {factors.map((f, i) => (
                  <Cell key={i} fill={f.contribution > 20 ? 'hsl(0, 72%, 51%)' : f.contribution > 10 ? 'hsl(38, 92%, 50%)' : 'hsl(205, 80%, 36%)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-lg border border-border p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Biomarker Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
              <XAxis dataKey="date" fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <YAxis fontSize={11} tick={{ fill: 'hsl(210, 15%, 50%)' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="glucose" stroke="hsl(205, 80%, 36%)" name="Glucose" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="bp" stroke="hsl(0, 72%, 51%)" name="Systolic BP" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="hba1c" stroke="hsl(174, 62%, 40%)" name="HbA1c ×10" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;
