import { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, ChevronRight, X, CheckCircle, Clock, BarChart2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { mockRoadmap } from '../data/mockData';

const sampleJD = `Senior Frontend Engineer — Google

We are looking for a talented Senior Frontend Engineer to join our team.

Requirements:
• 4+ years of experience with React.js and TypeScript
• Strong knowledge of state management (Redux, Zustand, or Context API)
• Experience with RESTful APIs and GraphQL
• Proficiency in CSS-in-JS, Tailwind CSS, or similar
• Knowledge of Web Performance Optimization techniques
• Experience with Node.js and Express for BFF patterns
• Familiarity with Docker and CI/CD pipelines
• Strong understanding of Data Structures & Algorithms
• System design experience for scalable applications
• Experience with SQL databases (PostgreSQL preferred)
• Excellent problem-solving skills and attention to detail

Nice to have:
• Contributions to open-source projects
• Experience with WebSockets and real-time applications
• Knowledge of AWS or GCP services`;

interface ExtractedSkill {
  name: string;
  category: string;
  priority: 'required' | 'nice-to-have';
  match: number;
}

const extractedSkills: ExtractedSkill[] = [
  { name: 'React.js', category: 'Frontend', priority: 'required', match: 75 },
  { name: 'TypeScript', category: 'Language', priority: 'required', match: 60 },
  { name: 'State Management', category: 'Frontend', priority: 'required', match: 65 },
  { name: 'REST APIs / GraphQL', category: 'Backend', priority: 'required', match: 80 },
  { name: 'Node.js / Express', category: 'Backend', priority: 'required', match: 40 },
  { name: 'Data Structures & Algorithms', category: 'CS Fundamentals', priority: 'required', match: 70 },
  { name: 'System Design', category: 'Architecture', priority: 'required', match: 30 },
  { name: 'SQL / PostgreSQL', category: 'Database', priority: 'required', match: 55 },
  { name: 'Docker / CI/CD', category: 'DevOps', priority: 'required', match: 25 },
  { name: 'Web Performance', category: 'Frontend', priority: 'required', match: 50 },
  { name: 'WebSockets', category: 'Backend', priority: 'nice-to-have', match: 20 },
  { name: 'AWS / GCP', category: 'Cloud', priority: 'nice-to-have', match: 15 },
];

interface JDUploadProps {
  onNavigate: (page: string) => void;
}

export function JDUpload({ onNavigate }: JDUploadProps) {
  const [mode, setMode] = useState<'upload' | 'paste'>('paste');
  const [jdText, setJdText] = useState('');
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = () => {
    if (!jdText.trim() && !fileName) return;
    setAnalyzing(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
  clearInterval(interval);

  setAnalyzing(false);
  setAnalyzed(true);

  console.log("JD Analysis Complete");

  return 100;
}
        return p + 8;
      });
    }, 150);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      setMode('upload');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setMode('upload');
    }
  };

  const useSample = () => {
    setJdText(sampleJD);
    setMode('paste');
  };

  const readinessGap = Math.round(
    extractedSkills.reduce((acc, s) => acc + s.match, 0) / extractedSkills.length
  );

  return (
    <div className="space-y-6 max-w-6xl">
      {!analyzed ? (
        <>
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Analyze a Job Description</h2>
            <p className="text-slate-400">Upload or paste a JD to get your personalized learning roadmap.</p>
          </div>

          {/* Mode toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-800/60 border border-white/10 rounded-xl w-fit">
            {(['paste', 'upload'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === m ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {m === 'paste' ? 'Paste Text' : 'Upload File'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {mode === 'paste' ? (
                <Card glass className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-slate-300">Paste Job Description</label>
                    <button onClick={useSample} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                      Use sample JD
                    </button>
                  </div>
                  <textarea
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder="Paste the full job description here..."
                    rows={18}
                    className="w-full bg-slate-700/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none leading-relaxed"
                  />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-slate-500">{jdText.length} characters</span>
                    {jdText.length > 0 && (
                      <button onClick={() => setJdText('')} className="text-xs text-slate-500 hover:text-white flex items-center gap-1">
                        <X className="w-3 h-3" /> Clear
                      </button>
                    )}
                  </div>
                </Card>
              ) : (
                <Card glass className="p-6">
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleFileDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-blue-400 bg-blue-500/10'
                        : fileName
                        ? 'border-emerald-500/40 bg-emerald-500/5'
                        : 'border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5'
                    }`}
                  >
                    <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={handleFileSelect} />
                    {fileName ? (
                      <div>
                        <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                        <p className="font-medium text-white">{fileName}</p>
                        <p className="text-sm text-slate-400 mt-1">File ready for analysis</p>
                      </div>
                    ) : (
                      <div>
                        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                        <p className="font-medium text-white mb-1">Drop your JD here</p>
                        <p className="text-sm text-slate-400">Supports PDF, DOC, DOCX, TXT</p>
                        <p className="text-xs text-slate-500 mt-2">or click to browse</p>
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {/* Analyze button */}
              <div className="mt-4 flex items-center gap-4">
                <Button
                  variant="gradient"
                  size="lg"
                  onClick={handleAnalyze}
                  loading={analyzing}
                  disabled={!jdText.trim() && !fileName}
                  className="flex-1 md:flex-none"
                >
                  {!analyzing && <Sparkles className="w-4 h-4" />}
                  {analyzing ? 'Analyzing...' : 'Analyze with AI'}
                </Button>
                {analyzing && (
                  <div className="flex-1">
                    <ProgressBar value={progress} color="gradient" size="md" animated />
                    <p className="text-xs text-slate-400 mt-1">Extracting skills & generating roadmap...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tips sidebar */}
            <div className="space-y-4">
              <Card glass className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-semibold text-white">AI Analysis Includes</h3>
                </div>
                <ul className="space-y-2">
                  {[
                    'Required vs nice-to-have skills',
                    'Skill gap analysis vs your profile',
                    '6-week personalized roadmap',
                    'Estimated prep time per skill',
                    'Curated learning resources',
                    'Mock questions per topic',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card glass className="p-5">
                <h3 className="text-sm font-semibold text-white mb-3">Tips for best results</h3>
                <ul className="space-y-2">
                  {[
                    'Include the full JD, not just the title',
                    'Add requirements and responsibilities sections',
                    'Include tech stack and tools mentioned',
                  ].map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-400 text-[10px] flex-shrink-0 flex items-center justify-center font-bold">{i + 1}</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </>
      ) : (
        /* Results view */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Analysis Complete!</h2>
              <p className="text-slate-400 mt-1">Google — Senior Frontend Engineer</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setAnalyzed(false)}>
              <FileText className="w-4 h-4" />
              New Analysis
            </Button>
          </div>

          {/* Summary row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Skills Required', value: extractedSkills.filter(s => s.priority === 'required').length, color: 'text-blue-400' },
              { label: 'Current Match', value: `${readinessGap}%`, color: 'text-amber-400' },
              { label: 'Skills to Learn', value: extractedSkills.filter(s => s.match < 70).length, color: 'text-red-400' },
              { label: 'Est. Prep Time', value: '6 weeks', color: 'text-emerald-400' },
            ].map((stat) => (
              <Card key={stat.label} glass className="p-4 text-center">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Extracted skills */}
            <div className="lg:col-span-2">
              <Card glass className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <BarChart2 className="w-5 h-5 text-blue-400" />
                  <h3 className="font-semibold text-white">Extracted Skills & Your Match</h3>
                </div>
                <div className="space-y-3">
                  {extractedSkills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-3">
                      <div className="w-32 flex-shrink-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm text-slate-200 font-medium truncate">{skill.name}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Badge variant={skill.priority === 'required' ? 'blue' : 'slate'} size="sm">
                            {skill.priority === 'required' ? 'Required' : 'Bonus'}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-500">{skill.category}</span>
                          <span className={skill.match >= 70 ? 'text-emerald-400' : skill.match >= 50 ? 'text-amber-400' : 'text-red-400'}>
                            {skill.match}%
                          </span>
                        </div>
                        <ProgressBar
                          value={skill.match}
                          color={skill.match >= 70 ? 'green' : skill.match >= 50 ? 'yellow' : 'red'}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Roadmap preview */}
            <div>
              <Card glass className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-semibold text-white">AI Roadmap (6 Weeks)</h3>
                </div>
                <div className="space-y-3">
                  {mockRoadmap.map((step) => (
                    <div key={step.id} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0 mt-0.5">
                        {step.week}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{step.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{step.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="gradient" className="w-full mt-5" onClick={() => onNavigate('ai-learning')}>
                  Start Learning
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
