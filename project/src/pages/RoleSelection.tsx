import { GraduationCap, Building2, ArrowRight, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { UserRole } from '../types';

interface RoleSelectionProps {
  onNavigate: (page: string) => void;
  onSelectRole: (role: UserRole) => void;
}

export function RoleSelection({ onNavigate, onSelectRole }: RoleSelectionProps) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2.5 cursor-pointer group mb-8" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-2xl text-white tracking-tight">HirePath AI</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">Workspace</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
            Select how you'd like to use HirePath AI. You can switch anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <button
            onClick={() => onSelectRole('student')}
            className="group relative p-6 rounded-2xl border border-white/10 bg-slate-800/40 backdrop-blur-sm text-left transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/5 hover:shadow-xl hover:shadow-blue-600/10 hover:-translate-y-1"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-blue-400" />
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-500/20 group-hover:border-blue-500/40 transition-all duration-300">
              <GraduationCap className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Continue as Student</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Access AI-powered learning, upload JDs, track your career readiness, and prepare for your dream IT job.
            </p>
            <div className="space-y-2">
              {['AI-powered JD analysis', 'Personalized learning roadmaps', 'AI tutor & voice assistant', 'Mock tests & assessments', 'Career readiness tracking'].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                  <div className="w-1 h-1 rounded-full bg-blue-400" />
                  {feat}
                </div>
              ))}
            </div>
          </button>

          <button
            onClick={() => onSelectRole('founder')}
            className="group relative p-6 rounded-2xl border border-white/10 bg-slate-800/40 backdrop-blur-sm text-left transition-all duration-300 hover:border-cyan-500/50 hover:bg-cyan-500/5 hover:shadow-xl hover:shadow-cyan-600/10 hover:-translate-y-1"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all duration-300">
              <Building2 className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Continue as Founder / Team</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Manage students, monitor analytics, create learning content, and oversee your team's performance.
            </p>
            <div className="space-y-2">
              {['Admin dashboard & analytics', 'View & manage all students', 'Create & edit courses', 'Monitor performance ratings', 'Team progress overview'].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                  <div className="w-1 h-1 rounded-full bg-cyan-400" />
                  {feat}
                </div>
              ))}
            </div>
          </button>
        </div>

        <div className="text-center space-y-3">
          <p className="text-sm text-slate-500">
            Already have an account?{' '}
            <button onClick={() => onNavigate('login')} className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Sign in</button>
          </p>
          <button onClick={() => onNavigate('landing')} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Back to homepage</button>
        </div>
      </div>
    </div>
  );
}
