import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  Activity, LayoutDashboard, Users, AlertTriangle, Calendar,
  Pill, Dumbbell, FlaskConical, Gauge, Brain, Target,
  LogOut, Heart, ClipboardList, Shield
} from 'lucide-react';
import { UserRole } from '@/lib/types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" />, roles: ['admin', 'doctor', 'patient', 'caretaker'] },
  { label: 'Patients', path: '/patients', icon: <Users className="h-5 w-5" />, roles: ['admin', 'doctor', 'caretaker'] },
  { label: 'Alerts', path: '/alerts', icon: <AlertTriangle className="h-5 w-5" />, roles: ['admin', 'doctor', 'caretaker'] },
  { label: 'Appointments', path: '/appointments', icon: <Calendar className="h-5 w-5" />, roles: ['doctor', 'patient'] },
  { label: 'Medications', path: '/medications', icon: <Pill className="h-5 w-5" />, roles: ['doctor', 'patient', 'caretaker'] },
  { label: 'Exercise Coach', path: '/exercise', icon: <Dumbbell className="h-5 w-5" />, roles: ['patient'] },
  { label: 'Digital Twin', path: '/digital-twin', icon: <FlaskConical className="h-5 w-5" />, roles: ['patient'] },
  { label: 'Risk Analysis', path: '/risk-analysis', icon: <Gauge className="h-5 w-5" />, roles: ['patient', 'doctor'] },
  { label: 'Daily Missions', path: '/missions', icon: <Target className="h-5 w-5" />, roles: ['patient'] },
];

const AppSidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const filteredItems = NAV_ITEMS.filter(item => item.roles.includes(user.role));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 gradient-sidebar flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-sidebar-primary/20">
            <Activity className="h-5 w-5 text-sidebar-primary" />
          </div>
          <div>
            <h1 className="text-base font-bold text-sidebar-primary-foreground tracking-tight">CareSphere</h1>
            <p className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest">Decision System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-sidebar-primary/15 text-sidebar-primary'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-9 w-9 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/50 capitalize">{user.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors">
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
