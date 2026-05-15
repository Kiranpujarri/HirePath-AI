import { useState } from 'react';
import { Zap, Eye, EyeOff, ArrowRight, GraduationCap, Building2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { UserRole } from '../types';

interface LoginProps {
  onNavigate: (page: string) => void;
  preselectedRole: UserRole | null;
  onLogin: (email: string, password: string, role: UserRole) => void;
}

export function Login({ onNavigate, preselectedRole, onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>(preselectedRole || 'student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(email, password, role);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 cursor-pointer group" onClick={() => onNavigate('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">HirePath AI</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-6 mb-2">Welcome back</h2>
          <p className="text-slate-400">Sign in to continue your preparation</p>
        </div>

        <div className="bg-slate-800/60 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          {/* Role toggle */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-3">Sign in as</label>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setRole('student')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  role === 'student' ? 'bg-blue-600/15 border-blue-500/40 text-blue-300 shadow-lg shadow-blue-600/10' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${role === 'student' ? 'bg-blue-500/20' : 'bg-white/5'}`}>
                  <GraduationCap className={`w-4 h-4 ${role === 'student' ? 'text-blue-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-xs">Student</p>
                  <p className="text-[10px] opacity-60">Learn & prepare</p>
                </div>
              </button>
              <button type="button" onClick={() => setRole('founder')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  role === 'founder' ? 'bg-cyan-600/15 border-cyan-500/40 text-cyan-300 shadow-lg shadow-cyan-600/10' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${role === 'founder' ? 'bg-cyan-500/20' : 'bg-white/5'}`}>
                  <Building2 className={`w-4 h-4 ${role === 'founder' ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-xs">Founder</p>
                  <p className="text-[10px] opacity-60">Manage team</p>
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'student' ? 'alex@email.com' : 'sarah@hirepath.io'}
                className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                  className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 pr-11 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all" required />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="button" onClick={() => onNavigate('forgot-password')} className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Forgot password?</button>
            </div>
            <Button type="submit" variant="gradient" className="w-full" size="lg" loading={loading}>
              {!loading && 'Sign In'}{!loading && <ArrowRight className="w-4 h-4" />}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-sm text-slate-400">
              Don't have an account?{' '}
              <button onClick={() => onNavigate('signup')} className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Sign up free</button>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <button onClick={() => onNavigate('role-selection')} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Change workspace type</button>
        </div>
        <p className="text-center text-xs text-slate-600 mt-3">By signing in, you agree to our Terms of Service and Privacy Policy.</p>
      </div>
    </div>
  );
}
