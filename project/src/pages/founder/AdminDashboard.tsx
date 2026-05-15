import { Users, BookOpen, TrendingUp, Activity, ArrowUpRight, ArrowDownRight, ChevronRight, Star } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { founderAnalytics, mockStudents, mockCourses } from '../../data/mockData';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

function MiniBarChart({ data, color }: { data: { week: string; count: number }[]; color: string }) {
  const max = Math.max(...data.map((d) => d.count));
  return (
    <div className="flex items-end gap-1.5 h-20">
      {data.map((d) => (
        <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
          <div className={`w-full rounded-t ${color} hover:opacity-80 transition-opacity`} style={{ height: `${(d.count / max) * 100}%` }} />
          <span className="text-[9px] text-slate-500">{d.week}</span>
        </div>
      ))}
    </div>
  );
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const atRiskStudents = mockStudents.filter((s) => s.status === 'at-risk').length;
  const publishedCourses = mockCourses.filter((c) => c.status === 'published').length;

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Admin Dashboard</h2>
          <p className="text-slate-400 mt-1">Overview of your HirePath AI platform</p>
        </div>
        <Badge variant="cyan">Founder View</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center"><Users className="w-5 h-5 text-blue-400" /></div>
            <div className="flex items-center gap-1 text-xs text-emerald-400"><ArrowUpRight className="w-3 h-3" />+{founderAnalytics.monthlyGrowth}%</div>
          </div>
          <p className="text-2xl font-bold text-white">{founderAnalytics.totalStudents}</p>
          <p className="text-sm text-slate-400 mt-0.5">Total Students</p>
          <p className="text-xs text-slate-500 mt-1">{founderAnalytics.activeStudents} active</p>
        </Card>
        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center"><BookOpen className="w-5 h-5 text-cyan-400" /></div>
          </div>
          <p className="text-2xl font-bold text-white">{publishedCourses}</p>
          <p className="text-sm text-slate-400 mt-0.5">Published Courses</p>
          <p className="text-xs text-slate-500 mt-1">{mockCourses.length} total</p>
        </Card>
        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center"><TrendingUp className="w-5 h-5 text-emerald-400" /></div>
          </div>
          <p className="text-2xl font-bold text-white">{founderAnalytics.avgReadiness}%</p>
          <p className="text-sm text-slate-400 mt-0.5">Avg. Readiness</p>
          <ProgressBar value={founderAnalytics.avgReadiness} color="green" size="sm" className="mt-2" />
        </Card>
        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><Activity className="w-5 h-5 text-amber-400" /></div>
            <div className="flex items-center gap-1 text-xs text-red-400"><ArrowDownRight className="w-3 h-3" />{atRiskStudents}</div>
          </div>
          <p className="text-2xl font-bold text-white">{founderAnalytics.completionRate}%</p>
          <p className="text-sm text-slate-400 mt-0.5">Completion Rate</p>
          <p className="text-xs text-amber-400 mt-1">{atRiskStudents} at-risk students</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card glass className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div><h3 className="font-semibold text-white">Weekly Signups</h3><p className="text-xs text-slate-400 mt-0.5">New student registrations</p></div>
              <Badge variant="green">+18% MoM</Badge>
            </div>
            <MiniBarChart data={founderAnalytics.weeklySignups} color="bg-blue-500/60" />
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-white/5">
              <div className="text-center"><p className="text-lg font-bold text-white">102</p><p className="text-xs text-slate-400">This Week</p></div>
              <div className="text-center"><p className="text-lg font-bold text-emerald-400">+14.6%</p><p className="text-xs text-slate-400">Growth</p></div>
              <div className="text-center"><p className="text-lg font-bold text-white">71</p><p className="text-xs text-slate-400">Avg/Week</p></div>
            </div>
          </Card>
        </div>
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-5">Top Target Companies</h3>
          <div className="space-y-3">
            {founderAnalytics.topCompanies.map((co, i) => (
              <div key={co.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 w-4">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1"><span className="text-slate-200">{co.name}</span><span className="text-slate-400">{co.count}</span></div>
                  <ProgressBar value={co.count} max={234} color="blue" size="sm" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-5">Readiness Distribution</h3>
          <div className="space-y-3">
            {founderAnalytics.readinessDistribution.map((bucket) => (
              <div key={bucket.range}>
                <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">{bucket.range}</span><span className="text-slate-300">{bucket.count} students</span></div>
                <ProgressBar value={bucket.count} max={312} color="gradient" size="sm" />
              </div>
            ))}
          </div>
        </Card>
        <div className="lg:col-span-2">
          <Card glass className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white">Recent Students</h3>
              <button onClick={() => onNavigate('students')} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">View all <ChevronRight className="w-3 h-3" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Student</th>
                    <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Target</th>
                    <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Readiness</th>
                    <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Score</th>
                    <th className="text-left text-xs text-slate-400 font-medium pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockStudents.slice(0, 5).map((student) => (
                    <tr key={student.id} className="border-b border-white/5 last:border-0">
                      <td className="py-3 pr-4"><div className="flex items-center gap-2.5"><img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover" /><div><p className="text-white font-medium text-xs">{student.name}</p><p className="text-slate-500 text-[10px]">{student.lastActive}</p></div></div></td>
                      <td className="py-3 pr-4 text-slate-300 text-xs">{student.targetCompany}</td>
                      <td className="py-3 pr-4"><div className="flex items-center gap-2"><ProgressBar value={student.readinessScore} size="sm" color={student.readinessScore >= 70 ? 'green' : student.readinessScore >= 40 ? 'yellow' : 'red'} className="w-16" /><span className="text-xs text-slate-400">{student.readinessScore}%</span></div></td>
                      <td className="py-3 pr-4 text-xs text-slate-300">{student.avgScore}%</td>
                      <td className="py-3"><Badge variant={student.status === 'active' ? 'green' : student.status === 'at-risk' ? 'yellow' : 'red'} size="sm">{student.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      <Card glass className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-white">Course Performance</h3>
          <button onClick={() => onNavigate('courses')} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">Manage courses <ChevronRight className="w-3 h-3" /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockCourses.filter(c => c.status === 'published').slice(0, 3).map((course) => (
            <div key={course.id} className="p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center justify-between mb-2"><Badge variant="blue" size="sm">{course.category}</Badge><div className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /><span className="text-xs text-amber-300">{course.avgRating}</span></div></div>
              <p className="text-sm font-medium text-white mb-1">{course.title}</p>
              <div className="flex items-center justify-between text-xs text-slate-400"><span>{course.students} students</span><span>{course.completionRate}% complete</span></div>
              <ProgressBar value={course.completionRate} size="sm" color="cyan" className="mt-2" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
