import { useState } from 'react';
import { Search, Eye, Mail, Users } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Button } from '../../components/ui/Button';
import { mockStudents } from '../../data/mockData';
import { StudentRecord } from '../../types';

export function Students() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);

  const filtered = mockStudents.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()) || s.targetCompany.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = { all: mockStudents.length, active: mockStudents.filter(s => s.status === 'active').length, 'at-risk': mockStudents.filter(s => s.status === 'at-risk').length, inactive: mockStudents.filter(s => s.status === 'inactive').length };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Student Management</h2><p className="text-slate-400 mt-1">View and manage all enrolled students</p></div>
        <div className="flex items-center gap-2"><Badge variant="blue">{mockStudents.length} total</Badge><Badge variant="green">{statusCounts.active} active</Badge></div>
      </div>

      <Card glass className="p-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-slate-700/30 border border-white/10 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-500" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, or company..." className="bg-transparent text-sm text-slate-300 placeholder-slate-500 focus:outline-none w-full" />
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'active', 'at-risk', 'inactive'] as const).map((status) => (
              <button key={status} onClick={() => setStatusFilter(status)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${statusFilter === status ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}<span className="ml-1 opacity-60">({statusCounts[status]})</span>
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`${selectedStudent ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <Card glass className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/3">
                    <th className="text-left text-xs text-slate-400 font-medium px-5 py-3">Student</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Target</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Level</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Readiness</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Avg Score</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Streak</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Status</th>
                    <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((student) => (
                    <tr key={student.id} className={`border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors cursor-pointer ${selectedStudent?.id === student.id ? 'bg-blue-500/5' : ''}`} onClick={() => setSelectedStudent(student)}>
                      <td className="px-5 py-3"><div className="flex items-center gap-3"><img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover" /><div><p className="text-white font-medium text-xs">{student.name}</p><p className="text-slate-500 text-[10px]">{student.email}</p></div></div></td>
                      <td className="px-4 py-3 text-slate-300 text-xs">{student.targetCompany}</td>
                      <td className="px-4 py-3"><Badge variant={student.skillLevel === 'advanced' ? 'green' : student.skillLevel === 'intermediate' ? 'blue' : 'slate'} size="sm">{student.skillLevel}</Badge></td>
                      <td className="px-4 py-3"><div className="flex items-center gap-2"><ProgressBar value={student.readinessScore} size="sm" color={student.readinessScore >= 70 ? 'green' : student.readinessScore >= 40 ? 'yellow' : 'red'} className="w-14" /><span className="text-xs text-slate-400">{student.readinessScore}%</span></div></td>
                      <td className="px-4 py-3 text-xs text-slate-300">{student.avgScore}%</td>
                      <td className="px-4 py-3 text-xs text-slate-300">{student.streak}d</td>
                      <td className="px-4 py-3"><Badge variant={student.status === 'active' ? 'green' : student.status === 'at-risk' ? 'yellow' : 'red'} size="sm">{student.status}</Badge></td>
                      <td className="px-4 py-3"><div className="flex items-center gap-1">
                        <button onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"><Mail className="w-3.5 h-3.5" /></button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && <div className="text-center py-12"><Users className="w-10 h-10 text-slate-600 mx-auto mb-3" /><p className="text-slate-400">No students found.</p></div>}
          </Card>
        </div>

        {selectedStudent && (
          <div className="lg:col-span-1">
            <Card glass className="p-5 sticky top-20">
              <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-white">Student Details</h3><button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-white text-xs transition-colors">Close</button></div>
              <div className="text-center mb-5">
                <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-16 h-16 rounded-2xl object-cover mx-auto ring-2 ring-blue-500/30 mb-3" />
                <p className="font-bold text-white">{selectedStudent.name}</p>
                <p className="text-xs text-slate-400">{selectedStudent.email}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Badge variant={selectedStudent.status === 'active' ? 'green' : selectedStudent.status === 'at-risk' ? 'yellow' : 'red'}>{selectedStudent.status}</Badge>
                  <Badge variant="blue">{selectedStudent.skillLevel}</Badge>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs"><span className="text-slate-400">Target Company</span><span className="text-white font-medium">{selectedStudent.targetCompany}</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Readiness Score</span><span className={`font-medium ${selectedStudent.readinessScore >= 70 ? 'text-emerald-400' : selectedStudent.readinessScore >= 40 ? 'text-amber-400' : 'text-red-400'}`}>{selectedStudent.readinessScore}%</span></div>
                <ProgressBar value={selectedStudent.readinessScore} color={selectedStudent.readinessScore >= 70 ? 'green' : selectedStudent.readinessScore >= 40 ? 'yellow' : 'red'} size="sm" />
                <div className="flex justify-between text-xs"><span className="text-slate-400">Average Test Score</span><span className="text-white font-medium">{selectedStudent.avgScore}%</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Courses Completed</span><span className="text-white font-medium">{selectedStudent.coursesCompleted}</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Learning Streak</span><span className="text-orange-400 font-medium">{selectedStudent.streak} days</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Last Active</span><span className="text-slate-300">{selectedStudent.lastActive}</span></div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                <Button variant="secondary" className="w-full" size="sm"><Mail className="w-3.5 h-3.5" />Send Message</Button>
                <Button variant="ghost" className="w-full" size="sm"><Eye className="w-3.5 h-3.5" />View Full Profile</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
