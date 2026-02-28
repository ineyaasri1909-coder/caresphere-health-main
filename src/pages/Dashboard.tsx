import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import DoctorDashboard from '@/components/dashboards/DoctorDashboard';
import PatientDashboard from '@/components/dashboards/PatientDashboard';
import CaretakerDashboard from '@/components/dashboards/CaretakerDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  if (!user) return null;

  switch (user.role) {
    case 'admin': return <AdminDashboard />;
    case 'doctor': return <DoctorDashboard />;
    case 'patient': return <PatientDashboard />;
    case 'caretaker': return <CaretakerDashboard />;
    default: return <div>Unknown role</div>;
  }
};

export default Dashboard;
