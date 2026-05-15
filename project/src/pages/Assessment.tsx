import { useState, useEffect, useCallback } from 'react';
import {
  Timer, ChevronRight, ChevronLeft, CheckCircle, XCircle,
  Trophy, TrendingUp, RotateCcw, Sparkles, AlertCircle, Code,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CircularProgress } from '../components/ui/CircularProgress';
import { mockQuestions } from '../data/mockData';
import { TestResult } from '../types';

const TOTAL_TIME = 20 * 60; // 20 minutes

type Phase = 'intro' | 'test' | 'results';

function TimerDisplay({ seconds }: { seconds: number }) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isUrgent = seconds < 120;
  return (
    <div className={`flex items-center gap-1.5 font-mono text-sm font-bold ${isUrgent ? 'text-red-400' : 'text-white'}`}>
      <Timer className={`w-4 h-4 ${isUrgent ? 'text-red-400 animate-pulse' : 'text-slate-400'}`} />
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  );
}

interface AssessmentProps {
  onNavigate: (page: string) => void;
}

export function Assessment({ onNavigate }: AssessmentProps) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [results, setResults] = useState<TestResult[]>([]);
  const [selected, setSelected] = useState<string | number | null>(null);
  const [codeAnswer, setCodeAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [answered, setAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const mcqQuestions = mockQuestions.filter((q) => q.type === 'mcq');
  const codingQuestions = mockQuestions.filter((q) => q.type === 'coding');

  const finishTest = useCallback(() => {
    setPhase('results');
  }, []);

  useEffect(() => {
    if (phase !== 'test') return;
    if (timeLeft <= 0) { finishTest(); return; }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [phase, timeLeft, finishTest]);

  const question = mockQuestions[currentQ];
  const isMCQ = question?.type === 'mcq';

  const handleSelect = (option: number) => {
    if (answered) return;
    setSelected(option);
  };

  const handleSubmitAnswer = () => {
    if (selected === null && !codeAnswer.trim()) return;
    const isCorrect = isMCQ ? selected === question.correctAnswer : codeAnswer.trim().length > 20;
    const result: TestResult = {
      questionId: question.id,
      selected: isMCQ ? selected : codeAnswer,
      isCorrect,
      timeSpent: TOTAL_TIME - timeLeft,
    };
    setResults((prev) => [...prev, result]);
    setAnswered(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQ < mockQuestions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setCodeAnswer('');
      setAnswered(false);
      setShowExplanation(false);
    } else {
      finishTest();
    }
  };

  const handleRestart = () => {
    setPhase('intro');
    setCurrentQ(0);
    setResults([]);
    setSelected(null);
    setCodeAnswer('');
    setTimeLeft(TOTAL_TIME);
    setAnswered(false);
    setShowExplanation(false);
  };

  const score = results.filter((r) => r.isCorrect).length;
  const scorePct = results.length > 0 ? Math.round((score / results.length) * 100) : 0;

  const topicPerformance = [
    { topic: 'React Hooks', correct: 2, total: 2 },
    { topic: 'TypeScript', correct: 1, total: 1 },
    { topic: 'REST APIs', correct: 1, total: 1 },
    { topic: 'Data Structures', correct: 0, total: 1 },
    { topic: 'Software Design', correct: 0, total: 1 },
  ];

  if (phase === 'intro') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Mock Assessment</h2>
          <p className="text-slate-400">Test your knowledge across your target skill areas</p>
        </div>

        <Card glass className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Google SWE Prep — Full Stack Assessment</h3>
              <p className="text-slate-400 text-sm">Based on your JD analysis</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Questions', value: mockQuestions.length.toString() },
              { label: 'MCQ', value: mcqQuestions.length.toString() },
              { label: 'Coding', value: codingQuestions.length.toString() },
              { label: 'Time Limit', value: '20 min' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">Topics Covered</h4>
            <div className="flex flex-wrap gap-2">
              {['React Hooks', 'TypeScript', 'REST APIs', 'Software Design', 'Data Structures'].map((t) => (
                <Badge key={t} variant="blue">{t}</Badge>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3 mb-6">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/80 leading-relaxed">
              The test is timed. You have 20 minutes to answer all questions. The coding section can be answered with pseudocode. You'll get detailed AI feedback after submission.
            </p>
          </div>

          <Button variant="gradient" size="lg" className="w-full" onClick={() => setPhase('test')}>
            Start Assessment
            <ChevronRight className="w-4 h-4" />
          </Button>
        </Card>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Previous Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'React Fundamentals', score: 80, date: '3 days ago', badge: 'green' as const },
              { title: 'JavaScript Async', score: 65, date: '1 week ago', badge: 'yellow' as const },
              { title: 'TypeScript Basics', score: 55, date: '2 weeks ago', badge: 'red' as const },
            ].map((prev) => (
              <Card key={prev.title} glass hover className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white">{prev.title}</p>
                  <Badge variant={prev.badge}>{prev.score}%</Badge>
                </div>
                <p className="text-xs text-slate-500">{prev.date}</p>
                <ProgressBar value={prev.score} color={prev.badge === 'green' ? 'green' : prev.badge === 'yellow' ? 'yellow' : 'red'} size="sm" className="mt-2" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Assessment Results</h2>
            <p className="text-slate-400 mt-1">Google SWE Prep — Full Stack Assessment</p>
          </div>
          <Button variant="secondary" onClick={handleRestart}>
            <RotateCcw className="w-4 h-4" />
            Retake
          </Button>
        </div>

        {/* Score card */}
        <Card glass className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <CircularProgress
                value={scorePct}
                size={150}
                strokeWidth={10}
                color={scorePct >= 70 ? '#10b981' : scorePct >= 50 ? '#f59e0b' : '#ef4444'}
                label={`${scorePct}%`}
                sublabel="Score"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-bold text-white">
                    {scorePct >= 70 ? 'Great performance!' : scorePct >= 50 ? 'Good effort!' : 'Keep practicing!'}
                  </h3>
                  <Badge variant={scorePct >= 70 ? 'green' : scorePct >= 50 ? 'yellow' : 'red'}>
                    {scorePct >= 70 ? 'Passed' : 'Needs Work'}
                  </Badge>
                </div>
                <p className="text-slate-400 text-sm">
                  You answered {score} out of {results.length} questions correctly.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-xl font-bold text-emerald-400">{score}</p>
                  <p className="text-xs text-slate-400">Correct</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                  <p className="text-xl font-bold text-red-400">{results.length - score}</p>
                  <p className="text-xs text-slate-400">Incorrect</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xl font-bold text-blue-400">{Math.round((TOTAL_TIME - timeLeft) / 60)}m</p>
                  <p className="text-xs text-slate-400">Time Used</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* AI Feedback */}
        <Card glass className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">AI Feedback & Recommendations</h3>
          </div>
          <div className="space-y-3">
            {[
              { type: 'strength', text: 'Strong understanding of React Hooks and REST API concepts.' },
              { type: 'weakness', text: 'Review Software Design Principles (SOLID) — this is frequently asked at Google.' },
              { type: 'weakness', text: 'Practice more Data Structures problems, especially HashMap-based solutions.' },
              { type: 'recommendation', text: 'Recommended: Complete the "Data Structures Deep Dive" roadmap step before retaking.' },
            ].map((fb, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${
                fb.type === 'strength' ? 'bg-emerald-500/10 border border-emerald-500/20' :
                fb.type === 'weakness' ? 'bg-red-500/10 border border-red-500/20' :
                'bg-blue-500/10 border border-blue-500/20'
              }`}>
                {fb.type === 'strength' && <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />}
                {fb.type === 'weakness' && <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />}
                {fb.type === 'recommendation' && <TrendingUp className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />}
                <p className={`text-sm ${fb.type === 'strength' ? 'text-emerald-200' : fb.type === 'weakness' ? 'text-red-200' : 'text-blue-200'}`}>
                  {fb.text}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Topic breakdown */}
        <Card glass className="p-6">
          <h3 className="font-semibold text-white mb-4">Topic Performance Breakdown</h3>
          <div className="space-y-3">
            {topicPerformance.map((tp) => {
              const pct = Math.round((tp.correct / tp.total) * 100);
              return (
                <div key={tp.topic}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-200">{tp.topic}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-xs">{tp.correct}/{tp.total}</span>
                      <Badge variant={pct >= 70 ? 'green' : pct >= 50 ? 'yellow' : 'red'}>{pct}%</Badge>
                    </div>
                  </div>
                  <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 50 ? 'yellow' : 'red'} size="sm" />
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex gap-3">
          <Button variant="gradient" className="flex-1" onClick={() => onNavigate('ai-learning')}>
            <Sparkles className="w-4 h-4" />
            Study Weak Areas
          </Button>
          <Button variant="secondary" onClick={handleRestart}>
            <RotateCcw className="w-4 h-4" />
            Retake Test
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Test header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">
            Question {currentQ + 1} of {mockQuestions.length}
          </span>
          <Badge variant={question.difficulty === 'easy' ? 'green' : question.difficulty === 'medium' ? 'yellow' : 'red'}>
            {question.difficulty}
          </Badge>
          <Badge variant="blue">{question.topic}</Badge>
        </div>
        <div className="flex items-center gap-4">
          <TimerDisplay seconds={timeLeft} />
          <button onClick={finishTest} className="text-xs text-slate-500 hover:text-white transition-colors">
            End Test
          </button>
        </div>
      </div>

      {/* Progress */}
      <ProgressBar value={currentQ + 1} max={mockQuestions.length} color="gradient" size="sm" />

      {/* Question card */}
      <Card glass className="p-6">
        {isMCQ ? (
          <>
            <div className="flex items-start gap-3 mb-6">
              <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold">
                {currentQ + 1}
              </span>
              <p className="text-lg font-medium text-white leading-relaxed">{question.question}</p>
            </div>
            <div className="space-y-3">
              {question.options?.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = answered && i === question.correctAnswer;
                const isWrong = answered && isSelected && i !== question.correctAnswer;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={answered}
                    className={`w-full text-left p-4 rounded-xl border transition-all text-sm ${
                      isCorrect
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                        : isWrong
                        ? 'bg-red-500/15 border-red-500/40 text-red-200'
                        : isSelected
                        ? 'bg-blue-500/15 border-blue-500/40 text-blue-200'
                        : 'bg-white/3 border-white/10 text-slate-200 hover:bg-white/8 hover:border-white/20'
                    } disabled:cursor-default`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isCorrect ? 'border-emerald-400 text-emerald-400' :
                        isWrong ? 'border-red-400 text-red-400' :
                        isSelected ? 'border-blue-400 text-blue-400' :
                        'border-slate-600 text-slate-500'
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span>{opt}</span>
                      {isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 ml-auto" />}
                      {isWrong && <XCircle className="w-4 h-4 text-red-400 ml-auto" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-white">Coding Challenge</span>
              <Badge variant="cyan">TypeScript</Badge>
            </div>
            <p className="text-base text-white mb-4 leading-relaxed">{question.question}</p>
            {question.code && (
              <div className="rounded-xl overflow-hidden border border-white/10 mb-4">
                <div className="px-4 py-2 bg-slate-800/80 border-b border-white/5 text-xs text-slate-400 font-mono">
                  starter code
                </div>
                <pre className="p-4 text-xs text-slate-200 font-mono leading-relaxed bg-slate-900/60 overflow-x-auto">
                  <code>{question.code}</code>
                </pre>
              </div>
            )}
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Solution</label>
            <textarea
              value={codeAnswer}
              onChange={(e) => setCodeAnswer(e.target.value)}
              disabled={answered}
              placeholder="Write your solution here... (pseudocode is fine)"
              rows={8}
              className="w-full bg-slate-700/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none leading-relaxed"
            />
          </>
        )}

        {/* Explanation */}
        {showExplanation && (
          <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-blue-300">AI Explanation</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { if (currentQ > 0) { setCurrentQ((q) => q - 1); setSelected(null); setAnswered(false); setShowExplanation(false); } }}
          disabled={currentQ === 0}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-3">
          {!answered ? (
            <Button
              variant="gradient"
              onClick={handleSubmitAnswer}
              disabled={selected === null && !codeAnswer.trim()}
            >
              Submit Answer
            </Button>
          ) : (
            <Button variant="gradient" onClick={handleNext}>
              {currentQ < mockQuestions.length - 1 ? 'Next Question' : 'Finish Test'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
