import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { UserRole } from './types';
import { Landing } from './pages/Landing';
import { RoleSelection } from './pages/RoleSelection';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Dashboard } from './pages/Dashboard';
import { JDUpload } from './pages/JDUpload';
import { AILearning } from './pages/AILearning';
import { Assessment } from './pages/Assessment';
import { Profile } from './pages/Profile';
import { AdminDashboard } from './pages/founder/AdminDashboard';
import { Students } from './pages/founder/Students';
import { Courses } from './pages/founder/Courses';
import { Analytics } from './pages/founder/Analytics';
import { AppLayout } from './components/layout/AppLayout';

type Page =
  | 'landing' | 'role-selection' | 'login' | 'signup' | 'forgot-password'
  | 'dashboard' | 'jd-upload' | 'ai-learning' | 'assessment' | 'profile'
  | 'admin-dashboard' | 'students' | 'courses' | 'analytics';

const studentPages = ['dashboard', 'jd-upload', 'ai-learning', 'assessment', 'profile'];
const founderPages = ['admin-dashboard', 'students', 'courses', 'analytics', 'profile'];

function AppContent() {
  const { user, role, isAuthenticated, login, signup, logout, setRole } = useAuth();
  const [page, setPage] = useState<Page>('landing');
  const [preselectedRole, setPreselectedRole] = useState<UserRole | null>(null);

  const navigate = (p: string) => setPage(p as Page);

  const handleSelectRole = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setPreselectedRole(selectedRole);
    setPage('login');
  };

  const handleLogin = (email: string, password: string, loginRole: UserRole) => {
    login(email, password, loginRole);
    setPage(loginRole === 'founder' ? 'admin-dashboard' : 'dashboard');
  };

  const handleSignup = (name: string, email: string, password: string, signupRole: UserRole) => {
    signup(name, email, password, signupRole);
    setPage(signupRole === 'founder' ? 'admin-dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    logout();
    setPage('landing');
  };

  if (isAuthenticated && role) {
    const appPages = role === 'founder' ? founderPages : studentPages;

    if (appPages.includes(page)) {
      return (
        <AppLayout activePage={page} onNavigate={navigate} onLogout={handleLogout} role={role}>
          {page === 'dashboard' && <Dashboard onNavigate={navigate} />}
          {page === 'jd-upload' && <JDUpload onNavigate={navigate} />}
          {page === 'ai-learning' && <AILearning onNavigate={navigate} />}
          {page === 'assessment' && <Assessment onNavigate={navigate} />}
          {page === 'profile' && <Profile onNavigate={navigate} />}
          {page === 'admin-dashboard' && <AdminDashboard onNavigate={navigate} />}
          {page === 'students' && <Students />}
          {page === 'courses' && <Courses />}
          {page === 'analytics' && <Analytics />}
        </AppLayout>
      );
    }

    const defaultPage = role === 'founder' ? 'admin-dashboard' : 'dashboard';
    setPage(defaultPage);
    return null;
  }

  return (
    <>
      {page === 'landing' && <Landing onNavigate={navigate} />}
      {page === 'role-selection' && <RoleSelection onNavigate={navigate} onSelectRole={handleSelectRole} />}
      {page === 'login' && <Login onNavigate={navigate} preselectedRole={preselectedRole} onLogin={handleLogin} />}
      {page === 'signup' && <Signup onNavigate={navigate} preselectedRole={preselectedRole} onSignup={handleSignup} />}
      {page === 'forgot-password' && <ForgotPassword onNavigate={navigate} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
