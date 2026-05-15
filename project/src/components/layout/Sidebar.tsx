import {
  LayoutDashboard, FileText, Brain, ClipboardCheck, User,
  LogOut, Zap, ChevronRight, Users, BookOpen, BarChart2,
  GraduationCap, Building2, X,
} from 'lucide-react';
import { UserRole } from '../../types';
import { mockUser, mockFounderUser } from '../../data/mockData';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  role: UserRole;
  onClose: () => void;
}

const studentNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'jd-upload', label: 'JD Analyzer', icon: FileText },
  { id: 'ai-learning', label: 'AI Tutor', icon: Brain },
  { id: 'assessment', label: 'Assessments', icon: ClipboardCheck },
  { id: 'profile', label: 'Profile', icon: User },
];

const founderNav = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Sidebar({ activePage, onNavigate, onLogout, role, onClose }: SidebarProps) {
  const navItems = role === 'founder' ? founderNav : studentNav;
  const displayUser = role === 'founder' ? mockFounderUser : mockUser;
  const RoleIcon = role === 'founder' ? Building2 : GraduationCap;
  const activeColor = role === 'founder' ? 'cyan' : 'blue';

  const handleNav = (page: string) => {
    onNavigate(page);
    onClose();
  };

  const handleLogout = () => {
    onLogout();
    onClose();
  };

  return (
    <aside className="h-full w-72 bg-slate-900/98 border-r border-white/5 backdrop-blur-xl flex flex-col shadow-2xl shadow-black/40">
      {/* Header with close button */}
      <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">HirePath AI</span>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-white/5">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5">
          <img
            src={displayUser.avatar}
            alt={displayUser.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/40"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{displayUser.name}</p>
            <div className="flex items-center gap-1.5">
              <RoleIcon className="w-3 h-3 text-slate-400" />
              <p className="text-xs text-slate-400 truncate">
                {role === 'founder' ? 'Founder / Team' : displayUser.targetCompany + ' prep'}
              </p>
            </div>
          </div>
          {role === 'student' && (
            <div className="flex-shrink-0">
              <span className="text-xs font-bold text-blue-400">{displayUser.readinessScore}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Role badge */}
      <div className="px-4 pt-3 pb-1">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
          role === 'founder'
            ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
            : 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
        }`}>
          <RoleIcon className="w-3 h-3" />
          {role === 'founder' ? 'Founder Workspace' : 'Student Workspace'}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? activeColor === 'cyan'
                    ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/30'
                    : 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${
                isActive
                  ? activeColor === 'cyan' ? 'text-cyan-400' : 'text-blue-400'
                  : 'text-slate-500 group-hover:text-slate-300'
              }`} />
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && (
                <ChevronRight className={`w-3 h-3 ${activeColor === 'cyan' ? 'text-cyan-400' : 'text-blue-400'}`} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Student streak badge */}
      {role === 'student' && (
        <div className="px-4 py-3 mx-3 mb-3 rounded-xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20">
          <div className="flex items-center gap-2">
            <span className="text-lg">🔥</span>
            <div>
              <p className="text-xs font-semibold text-orange-300">{displayUser.streak} day streak!</p>
              <p className="text-xs text-slate-500">Keep it up!</p>
            </div>
          </div>
        </div>
      )}

      {/* Founder quick stats */}
      {role === 'founder' && (
        <div className="px-4 py-3 mx-3 mb-3 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
          <div className="grid grid-cols-2 gap-2 text-center">
            <div>
              <p className="text-sm font-bold text-cyan-300">847</p>
              <p className="text-[10px] text-slate-500">Students</p>
            </div>
            <div>
              <p className="text-sm font-bold text-blue-300">6</p>
              <p className="text-[10px] text-slate-500">Courses</p>
            </div>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="px-3 pb-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
