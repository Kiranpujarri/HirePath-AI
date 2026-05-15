import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './Sidebar';
import { Bell, Search, Menu, X, Zap } from 'lucide-react';
import { UserRole } from '../../types';
import { mockUser, mockFounderUser } from '../../data/mockData';

interface AppLayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  role: UserRole;
}

const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  'jd-upload': 'JD Analyzer',
  'ai-learning': 'AI Tutor',
  assessment: 'Assessments',
  profile: 'Profile Settings',
  'admin-dashboard': 'Admin Dashboard',
  students: 'Student Management',
  courses: 'Course Management',
  analytics: 'Platform Analytics',
};

export function AppLayout({ children, activePage, onNavigate, onLogout, role }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const displayUser = role === 'founder' ? mockFounderUser : mockUser;

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  // Close sidebar on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSidebar();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [closeSidebar]);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [activePage]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Dark overlay when sidebar is open */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeSidebar}
      />

      {/* Sidebar - slides in from left */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar
          activePage={activePage}
          onNavigate={onNavigate}
          onLogout={onLogout}
          role={role}
          onClose={closeSidebar}
        />
      </div>

      {/* Main content - full width always */}
      <div className="min-h-screen flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 px-4 lg:px-6 py-3 flex items-center gap-4">
          {/* Hamburger menu */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 rounded-xl transition-all duration-200 ${
              sidebarOpen
                ? 'bg-white/10 text-white rotate-90'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Logo / Brand in header */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white tracking-tight hidden sm:inline">HirePath AI</span>
          </div>

          {/* Page title */}
          <h1 className="text-lg font-semibold text-white hidden md:block">
            {pageTitles[activePage] || 'HirePath AI'}
          </h1>

          <div className="flex-1" />

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-48">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-slate-300 placeholder-slate-500 focus:outline-none w-full"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
          </button>

          {/* Avatar */}
          <img
            src={displayUser.avatar}
            alt={displayUser.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40 cursor-pointer hover:ring-blue-400/60 transition-all"
            onClick={() => onNavigate('profile')}
          />
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
