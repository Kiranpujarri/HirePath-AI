import { Users, BookOpen, TrendingUp, Target, Award, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { CircularProgress } from '../../components/ui/CircularProgress';
import { founderAnalytics, mockStudents, mockCourses } from '../../data/mockData';

function BarChart({ data, colorClass }: { data: { label: string; value: number }[]; colorClass: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-2 h-28">
      {data.map((d) => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-[9px] text-slate-400">{d.value}</span>
          <div className={`w-full rounded-t ${colorClass} hover:opacity-80 transition-opacity`} style={{ height: `${(d.value / max) * 100}%` }} />
          <span className="text-[9px] text-slate-500 text-center leading-tight">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Analytics() {
  const avgScore = Math.round(mockStudents.reduce((a, s) => a + s.avgScore, 0) / mockStudents.length);
  const avgReadiness = Math.round(mockStudents.reduce((a, s) => a + s.readinessScore, 0) / mockStudents.length);
  const publishedCourses = mockCourses.filter(c => c.status === 'published');
  const avgCompletion = Math.round(publishedCourses.reduce((a, c) => a + c.completionRate, 0) / publishedCourses.length);
  const avgRating = (publishedCourses.reduce((a, c) => a + c.avgRating, 0) / publishedCourses.length).toFixed(1);

  const signupData = founderAnalytics.weeklySignups.map(w => ({ label: w.week, value: w.count }));
  const companyData = founderAnalytics.topCompanies.map(c => ({ label: c.name.slice(0, 4), value: c.count }));
  const skillLevelDistribution = [
    { label: 'Beginner', value: mockStudents.filter(s => s.skillLevel === 'beginner').length },
    { label: 'Intermediate', value: mockStudents.filter(s => s.skillLevel === 'intermediate').length },
    { label: 'Advanced', value: mockStudents.filter(s => s.skillLevel === 'advanced').length },
  ];
  const coursePerformance = publishedCourses.map(c => ({ label: c.title.split(' ').slice(0, 2).join(' '), value: c.completionRate })).slice(0, 5);

  return (
    <div className="space-y-6 max-w-7xl">
      <div><h2 className="text-2xl font-bold text-white">Platform Analytics</h2><p className="text-slate-400 mt-1">Monitor performance, engagement, and growth metrics</p></div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { icon: Users, label: 'Total Students', value: founderAnalytics.totalStudents.toString(), change: '+18%', up: true },
          { icon: Target, label: 'Avg Readiness', value: `${avgReadiness}%`, change: '+5%', up: true },
          { icon: Award, label: 'Avg Score', value: `${avgScore}%`, change: '+3%', up: true },
          { icon: BookOpen, label: 'Completion', value: `${avgCompletion}%`, change: '-2%', up: false },
          { icon: TrendingUp, label: 'Avg Rating', value: avgRating, change: '+0.2', up: true },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} glass className="p-4">
              <div className="flex items-start justify-between mb-2">
                <Icon className="w-4 h-4 text-blue-400" />
                <div className={`flex items-center gap-0.5 text-[10px] ${metric.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {metric.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{metric.change}
                </div>
              </div>
              <p className="text-xl font-bold text-white">{metric.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{metric.label}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-5">Readiness Overview</h3>
          <div className="flex justify-center mb-5">
            <CircularProgress value={avgReadiness} size={140} strokeWidth={10} color={avgReadiness >= 70 ? '#10b981' : avgReadiness >= 50 ? '#f59e0b' : '#ef4444'} label={`${avgReadiness}%`} sublabel="Average" />
          </div>
          <div className="space-y-2">
            {founderAnalytics.readinessDistribution.map((bucket) => (
              <div key={bucket.range}><div className="flex justify-between text-xs mb-1"><span className="text-slate-400">{bucket.range}</span><span className="text-slate-300">{bucket.count}</span></div><ProgressBar value={bucket.count} max={312} color="gradient" size="sm" /></div>
            ))}
          </div>
        </Card>

        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-2">Weekly Signups</h3>
          <BarChart data={signupData} colorClass="bg-blue-500/60" />
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <div><p className="text-sm font-bold text-white">427</p><p className="text-xs text-slate-400">Last 6 weeks</p></div>
            <Badge variant="green">+18% MoM</Badge>
          </div>
        </Card>

        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-2">Target Companies</h3>
          <BarChart data={companyData} colorClass="bg-cyan-500/60" />
          <div className="mt-4 pt-4 border-t border-white/5"><p className="text-xs text-slate-400">Top 5 companies by student count</p></div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-5">Skill Level Distribution</h3>
          <div className="space-y-4">
            {skillLevelDistribution.map((level) => {
              const pct = Math.round((level.value / mockStudents.length) * 100);
              return (
                <div key={level.label} className="flex items-center gap-4">
                  <div className="w-24 text-sm text-slate-200 font-medium">{level.label}</div>
                  <div className="flex-1"><ProgressBar value={pct} color={level.label === 'Advanced' ? 'green' : level.label === 'Intermediate' ? 'blue' : 'yellow'} size="md" /></div>
                  <div className="w-16 text-right"><span className="text-sm font-bold text-white">{level.value}</span><span className="text-xs text-slate-400 ml-1">({pct}%)</span></div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-5">Course Completion Rates</h3>
          <div className="space-y-3">
            {coursePerformance.map((course) => (
              <div key={course.label}><div className="flex justify-between text-xs mb-1"><span className="text-slate-200">{course.label}</span><span className="text-slate-400">{course.value}%</span></div><ProgressBar value={course.value} color="cyan" size="sm" /></div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
            <div><p className="text-sm font-bold text-white">{avgCompletion}%</p><p className="text-xs text-slate-400">Average completion</p></div>
          </div>
        </Card>
      </div>

      <Card glass className="p-6">
        <h3 className="font-semibold text-white mb-5">Student Performance Rankings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">#</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Student</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Target</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Readiness</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Avg Score</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">Courses</th>
                <th className="text-left text-xs text-slate-400 font-medium pb-3">Streak</th>
              </tr>
            </thead>
            <tbody>
              {[...mockStudents].sort((a, b) => b.readinessScore - a.readinessScore).map((student, i) => (
                <tr key={student.id} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4"><span className={`text-xs font-bold ${i < 3 ? 'text-amber-400' : 'text-slate-500'}`}>{i + 1}</span></td>
                  <td className="py-3 pr-4"><div className="flex items-center gap-2.5"><img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover" /><span className="text-white font-medium text-xs">{student.name}</span></div></td>
                  <td className="py-3 pr-4 text-slate-300 text-xs">{student.targetCompany}</td>
                  <td className="py-3 pr-4"><div className="flex items-center gap-2"><ProgressBar value={student.readinessScore} size="sm" color={student.readinessScore >= 70 ? 'green' : student.readinessScore >= 40 ? 'yellow' : 'red'} className="w-16" /><span className="text-xs text-slate-400">{student.readinessScore}%</span></div></td>
                  <td className="py-3 pr-4 text-xs text-slate-300">{student.avgScore}%</td>
                  <td className="py-3 pr-4 text-xs text-slate-300">{student.coursesCompleted}</td>
                  <td className="py-3 text-xs text-orange-400">{student.streak}d</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
