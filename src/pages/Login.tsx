import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Activity, Shield } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try: admin@caresphere.io, doctor@caresphere.io, patient@caresphere.io, or caretaker@caresphere.io');
    }
  };

  const quickLogin = async (email: string) => {
    setLoading(true);
    await login(email, 'demo');
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-primary-foreground">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl bg-primary-foreground/15 backdrop-blur-sm">
              <Activity className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">CareSphere</h1>
          </div>
          <h2 className="text-4xl font-bold leading-tight mb-4">
            Intelligent Chronic Care Decision System
          </h2>
          <p className="text-lg opacity-90 leading-relaxed">
            AI-powered risk prediction, digital twin simulation, and personalized care pathways for better patient outcomes.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { label: 'Risk Prediction', value: '94% Accuracy' },
              { label: 'Active Patients', value: '2,847' },
              { label: 'Alerts Resolved', value: '12.4K' },
              { label: 'Avg Response', value: '<3 min' },
            ].map((stat) => (
              <div key={stat.label} className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <Activity className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">CareSphere</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="text-muted-foreground mt-1">Sign in to your CareSphere account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@hospital.org" value={email} onChange={e => setEmail(e.target.value)} className="mt-1.5" required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="mt-1.5" required />
            </div>
            {error && <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>}
            <Button type="submit" className="w-full gradient-primary text-primary-foreground" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6">
            <p className="text-xs text-muted-foreground text-center mb-3">Quick demo access</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Admin', email: 'admin@caresphere.io', icon: '🏥' },
                { label: 'Doctor', email: 'doctor@caresphere.io', icon: '🩺' },
                { label: 'Patient', email: 'patient@caresphere.io', icon: '🧑' },
                { label: 'Caretaker', email: 'caretaker@caresphere.io', icon: '💛' },
              ].map(q => (
                <button key={q.email} onClick={() => quickLogin(q.email)} className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:bg-accent text-sm font-medium text-foreground transition-colors">
                  <span>{q.icon}</span> {q.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-center mt-6 text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
