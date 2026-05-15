import { TrendingUp, BookOpen, Target, Flame, Calendar, ChevronRight, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CircularProgress } from '../components/ui/CircularProgress';
import { Button } from '../components/ui/Button';
import { mockUser, mockSkills, mockRoadmap, performanceData } from '../data/mockData';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

function MiniBarChart() {
  const maxScore = Math.max(...performanceData.map((d) => d.score));
  return (
    <div className="flex items-end gap-1.5 h-16">
      {performanceData.map((d) => (
        <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-t bg-blue-500/60 hover:bg-blue-400 transition-colors"
            style={{ height: `${(d.score / maxScore) * 100}%` }}
          />
          <span className="text-[9px] text-slate-500">{d.week.replace('Week ', 'W')}</span>
        </div>
      ))}
    </div>
  );
}

const upcomingTests = [
  { title: 'React Advanced Patterns', time: 'Today, 3:00 PM', difficulty: 'Medium', questions: 15 },
  { title: 'Node.js & REST APIs', time: 'Tomorrow, 10:00 AM', difficulty: 'Hard', questions: 20 },
  { title: 'System Design Basics', time: 'Fri, 2:00 PM', difficulty: 'Hard', questions: 10 },
];

const recentActivity = [
  { action: 'Completed React Hooks module', time: '2 hours ago', type: 'complete' },
  { action: 'Scored 78% on TypeScript Quiz', time: '1 day ago', type: 'test' },
  { action: 'Started Node.js learning path', time: '2 days ago', type: 'start' },
  { action: 'New JD analyzed: Google SWE', time: '3 days ago', type: 'upload' },
];

export function Dashboard({ onNavigate }: DashboardProps) {
  const weakSkills = mockSkills.filter((s) => s.status === 'weak');
  const strongSkills = mockSkills.filter((s) => s.status === 'strong');

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Good morning, {mockUser.name.split(' ')[0]}! 👋</h2>
          <p className="text-slate-400 mt-1">You're preparing for <span className="text-blue-400 font-medium">{mockUser.targetCompany}</span> — keep going!</p>
        </div>
        <Button variant="gradient" onClick={() => onNavigate('jd-upload')}>
          Analyze New JD
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Top stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <Badge variant="blue">+5%</Badge>
          </div>
          <p className="text-2xl font-bold text-white">{mockUser.readinessScore}%</p>
          <p className="text-sm text-slate-400 mt-0.5">Career Readiness</p>
          <ProgressBar value={mockUser.readinessScore} color="gradient" size="sm" className="mt-3" />
        </Card>

        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{mockUser.streak}</p>
          <p className="text-sm text-slate-400 mt-0.5">Day Streak</p>
          <p className="text-xs text-orange-400 mt-2">Personal best: 18 days</p>
        </Card>

        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>
            <Badge variant="green">Week 2</Badge>
          </div>
          <p className="text-2xl font-bold text-white">4/6</p>
          <p className="text-sm text-slate-400 mt-0.5">Modules Complete</p>
          <ProgressBar value={67} color="green" size="sm" className="mt-3" />
        </Card>

        <Card glass className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">87%</p>
          <p className="text-sm text-slate-400 mt-0.5">Avg. Test Score</p>
          <p className="text-xs text-cyan-400 mt-2">Top 15% of learners</p>
        </Card>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Readiness + Performance */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance chart */}
          <Card glass className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-semibold text-white">Performance Over Time</h3>
                <p className="text-xs text-slate-400 mt-0.5">Assessment scores over 6 weeks</p>
              </div>
              <Badge variant="blue">+29 pts</Badge>
            </div>
            <MiniBarChart />
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
              <div className="text-center">
                <p className="text-lg font-bold text-white">74</p>
                <p className="text-xs text-slate-400">Latest</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-emerald-400">+29</p>
                <p className="text-xs text-slate-400">Growth</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">59</p>
                <p className="text-xs text-slate-400">Average</p>
              </div>
            </div>
          </Card>

          {/* Learning Roadmap preview */}
          <Card glass className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-semibold text-white">Learning Roadmap</h3>
                <p className="text-xs text-slate-400 mt-0.5">Google SWE Intern — 6 Week Plan</p>
              </div>
              <button
                onClick={() => onNavigate('jd-upload')}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
              >
                View full <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-3">
              {mockRoadmap.slice(0, 4).map((step) => (
                <div key={step.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    step.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                    step.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                    'bg-slate-700/60 text-slate-500 border border-slate-600/30'
                  }`}>
                    {step.status === 'completed' ? '✓' : step.week}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{step.title}</p>
                    <p className="text-xs text-slate-400 truncate">{step.duration} • {step.skills.join(', ')}</p>
                  </div>
                  <Badge variant={step.status === 'completed' ? 'green' : step.status === 'in-progress' ? 'blue' : 'slate'} size="sm">
                    {step.status === 'in-progress' ? 'Active' : step.status === 'completed' ? 'Done' : 'Soon'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Readiness score */}
          <Card glass className="p-6">
            <h3 className="font-semibold text-white mb-4">Career Readiness</h3>
            <div className="flex flex-col items-center">
              <CircularProgress
                value={mockUser.readinessScore}
                size={130}
                strokeWidth={9}
                color="#3b82f6"
                label={`${mockUser.readinessScore}%`}
                sublabel="Readiness"
              />
              <div className="mt-4 w-full space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Target: {mockUser.targetCompany}</span>
                  <span className="text-blue-400">Need 85%</span>
                </div>
                <ProgressBar value={mockUser.readinessScore} max={85} color="gradient" size="sm" />
              </div>
            </div>
          </Card>

          {/* Upcoming Tests */}
          <Card glass className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Upcoming Tests</h3>
              <Calendar className="w-4 h-4 text-slate-400" />
            </div>
            <div className="space-y-3">
              {upcomingTests.map((test, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/3 border border-white/5">
                  <p className="text-sm font-medium text-white leading-tight">{test.title}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      {test.time}
                    </div>
                    <Badge variant={test.difficulty === 'Hard' ? 'red' : 'yellow'} size="sm">
                      {test.difficulty}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="secondary" className="w-full mt-4" size="sm" onClick={() => onNavigate('assessment')}>
              Take a Test Now
            </Button>
          </Card>

          {/* Weak skills */}
          <Card glass className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h3 className="font-semibold text-white">Weak Skills to Focus On</h3>
            </div>
            <div className="space-y-3">
              {weakSkills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-amber-400">{skill.proficiency}% / {skill.required}%</span>
                  </div>
                  <ProgressBar value={skill.proficiency} max={100} color="yellow" size="sm" />
                </div>
              ))}
            </div>
            <Button variant="gradient" className="w-full mt-4" size="sm" onClick={() => onNavigate('ai-learning')}>
              Start Learning
            </Button>
          </Card>
        </div>
      </div>

      {/* Recent activity */}
      <Card glass className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-white">Recent Activity</h3>
          <span className="text-xs text-slate-400">Last 7 days</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                item.type === 'complete' ? 'bg-emerald-500/10' :
                item.type === 'test' ? 'bg-blue-500/10' :
                item.type === 'start' ? 'bg-cyan-500/10' : 'bg-slate-500/10'
              }`}>
                {item.type === 'complete' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                {item.type === 'test' && <Target className="w-4 h-4 text-blue-400" />}
                {item.type === 'start' && <BookOpen className="w-4 h-4 text-cyan-400" />}
                {item.type === 'upload' && <TrendingUp className="w-4 h-4 text-slate-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{item.action}</p>
                <p className="text-xs text-slate-500">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Skill overview */}
      <Card glass className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-white">Skill Overview</h3>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>Strong ({strongSkills.length})</span>
            <span className="flex items-center gap-1.5 text-amber-400"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>Weak ({weakSkills.length})</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mockSkills.map((skill) => (
            <div key={skill.id}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-slate-300 font-medium">{skill.name}</span>
                  <Badge variant={skill.status === 'strong' ? 'green' : skill.status === 'weak' ? 'red' : 'yellow'} size="sm">
                    {skill.category}
                  </Badge>
                </div>
                <span className="text-slate-400">{skill.proficiency}%</span>
              </div>
              <ProgressBar
                value={skill.proficiency}
                color={skill.status === 'strong' ? 'green' : skill.status === 'weak' ? 'yellow' : 'blue'}
                size="sm"
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
