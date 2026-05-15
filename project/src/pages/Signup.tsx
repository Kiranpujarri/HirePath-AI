import { useState } from 'react';
import { Zap, Eye, EyeOff, ArrowRight, Check, GraduationCap, Building2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { UserRole } from '../types';

interface SignupProps {
  onNavigate: (page: string) => void;
  preselectedRole: UserRole | null;
  onSignup: (name: string, email: string, password: string, role: UserRole) => void;
}

export function Signup({ onNavigate, preselectedRole, onSignup }: SignupProps) {
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>(preselectedRole || 'student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onSignup(form.name, form.email, form.password, role); }, 1400);
  };

  const passwordStrength = form.password.length < 6 ? 'weak' : form.password.length < 10 ? 'moderate' : 'strong';
  const strengthColor = { weak: 'bg-red-500', moderate: 'bg-amber-500', strong: 'bg-emerald-500' }[passwordStrength];
  const strengthWidth = { weak: 'w-1/3', moderate: 'w-2/3', strong: 'w-full' }[passwordStrength];

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center"><Zap className="w-4.5 h-4.5 text-white" /></div>
            <span className="font-bold text-xl text-white">HirePath AI</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-6 mb-2">Create your account</h2>
          <p className="text-slate-400">Start your AI-powered job preparation for free</p>
        </div>

        <div className="bg-slate-800/60 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <div className="flex flex-wrap gap-2 mb-6">
            {['Free forever plan', 'No credit card', 'AI roadmap in minutes'].map((b) => (
              <div key={b} className="flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2.5 py-1"><Check className="w-3 h-3" />{b}</div>
            ))}
          </div>

          {/* Role toggle */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-300 mb-3">Sign up as</label>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setRole('student')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  role === 'student' ? 'bg-blue-600/15 border-blue-500/40 text-blue-300 shadow-lg shadow-blue-600/10' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${role === 'student' ? 'bg-blue-500/20' : 'bg-white/5'}`}>
                  <GraduationCap className={`w-4 h-4 ${role === 'student' ? 'text-blue-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-left"><p className="font-semibold text-xs">Student</p><p className="text-[10px] opacity-60">Learn & prepare</p></div>
              </button>
              <button type="button" onClick={() => setRole('founder')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  role === 'founder' ? 'bg-cyan-600/15 border-cyan-500/40 text-cyan-300 shadow-lg shadow-cyan-600/10' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${role === 'founder' ? 'bg-cyan-500/20' : 'bg-white/5'}`}>
                  <Building2 className={`w-4 h-4 ${role === 'founder' ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-left"><p className="font-semibold text-xs">Founder</p><p className="text-[10px] opacity-60">Manage team</p></div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={role === 'student' ? 'Alex Johnson' : 'Sarah Mitchell'}
                className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder={role === 'student' ? 'alex@email.com' : 'sarah@hirepath.io'}
                className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" required />
            </div>
            {(role === 'student' || role === 'founder') && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{role === 'student' ? 'Target Company' : 'Organization Name'}</label>
                <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={role === 'student' ? 'Google, Microsoft, Amazon...' : 'HirePath Academy, TechBootcamp...'}
                  className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min. 8 characters"
                  className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 pr-11 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" required minLength={8} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div className="mt-2">
                  <div className="h-1 bg-slate-700 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${strengthColor} ${strengthWidth}`} /></div>
                  <p className="text-xs text-slate-500 mt-1 capitalize">Password strength: {passwordStrength}</p>
                </div>
              )}
            </div>
            <Button type="submit" variant="gradient" className="w-full mt-2" size="lg" loading={loading}>
              {!loading && 'Create Account'}{!loading && <ArrowRight className="w-4 h-4" />}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-sm text-slate-400">Already have an account?{' '}
              <button onClick={() => onNavigate('login')} className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Sign in</button>
            </p>
          </div>
        </div>
        <div className="text-center mt-6">
          <button onClick={() => onNavigate('role-selection')} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Change workspace type</button>
        </div>
      </div>
    </div>
  );
}
