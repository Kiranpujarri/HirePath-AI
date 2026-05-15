import { useState } from 'react';
import { BookOpen, Plus, Search, Star, CreditCard as Edit3, Eye, Users } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Button } from '../../components/ui/Button';
import { mockCourses } from '../../data/mockData';

export function Courses() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNewCourse, setShowNewCourse] = useState(false);

  const filtered = mockCourses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = { all: mockCourses.length, published: mockCourses.filter(c => c.status === 'published').length, draft: mockCourses.filter(c => c.status === 'draft').length, archived: mockCourses.filter(c => c.status === 'archived').length };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Course Management</h2><p className="text-slate-400 mt-1">Create, edit, and manage learning content</p></div>
        <Button variant="gradient" onClick={() => setShowNewCourse(!showNewCourse)}><Plus className="w-4 h-4" />New Course</Button>
      </div>

      {showNewCourse && (
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-4">Create New Course</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Course Title</label><input type="text" placeholder="e.g. Advanced System Design" className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" /></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><select className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="cs">CS Fundamentals</option><option value="architecture">Architecture</option><option value="database">Database</option><option value="cloud">Cloud</option></select></div>
          </div>
          <div className="mt-4"><label className="block text-sm font-medium text-slate-300 mb-2">Description</label><textarea placeholder="Describe what students will learn..." rows={3} className="w-full bg-slate-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none" /></div>
          <div className="flex items-center gap-3 mt-4"><Button variant="gradient" size="sm">Create Course</Button><Button variant="ghost" size="sm" onClick={() => setShowNewCourse(false)}>Cancel</Button></div>
        </Card>
      )}

      <Card glass className="p-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-slate-700/30 border border-white/10 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-500" /><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses..." className="bg-transparent text-sm text-slate-300 placeholder-slate-500 focus:outline-none w-full" />
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'published', 'draft', 'archived'] as const).map((status) => (
              <button key={status} onClick={() => setStatusFilter(status)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${statusFilter === status ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}<span className="ml-1 opacity-60">({statusCounts[status]})</span>
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((course) => (
          <Card key={course.id} glass hover className="p-5 group">
            <div className="flex items-center justify-between mb-3">
              <Badge variant={course.status === 'published' ? 'green' : course.status === 'draft' ? 'yellow' : 'slate'}>{course.status}</Badge>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"><Eye className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <h3 className="text-base font-semibold text-white mb-1">{course.title}</h3>
            <Badge variant="blue" size="sm">{course.category}</Badge>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs"><span className="text-slate-400 flex items-center gap-1"><Users className="w-3 h-3" />{course.students} students</span><span className="text-slate-400">{course.modules} modules</span></div>
              {course.status !== 'draft' && (<>
                <div><div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Completion Rate</span><span className="text-slate-300">{course.completionRate}%</span></div><ProgressBar value={course.completionRate} color="cyan" size="sm" /></div>
                <div className="flex items-center justify-between"><div className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /><span className="text-xs text-amber-300">{course.avgRating}</span></div><span className="text-[10px] text-slate-500">Updated {course.lastUpdated}</span></div>
              </>)}
            </div>
            {course.status === 'draft' && <div className="mt-4 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 text-center">Draft — not visible to students</div>}
          </Card>
        ))}
      </div>
      {filtered.length === 0 && <div className="text-center py-12"><BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-400">No courses found.</p></div>}
    </div>
  );
}
