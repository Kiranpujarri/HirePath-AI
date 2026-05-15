import { useState } from 'react';
import {
  Zap, Brain, Map, MessageSquare, BarChart2, TrendingUp, Mic,
  Star, ArrowRight, Check, ChevronDown, Github, Twitter, Linkedin,
  Play,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { features, testimonials, pricingPlans } from '../data/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain, Map, MessageSquare, BarChart2, TrendingUp, Mic,
};

interface LandingProps {
  onNavigate: (page: string) => void;
}

export function Landing({ onNavigate }: LandingProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    { q: 'How does the JD analyzer work?', a: 'Our AI parses the job description using NLP to extract required skills, experience levels, and technology stacks. It then compares these against your current skill profile to identify gaps.' },
    { q: 'Is HirePath AI suitable for freshers?', a: 'Absolutely! We support all experience levels from fresh graduates to senior engineers. The roadmap adapts to your current skill level.' },
    { q: 'How accurate is the career readiness score?', a: 'The readiness score is calculated based on your assessment results, learning progress, and skill gap analysis — updated in real time as you learn.' },
    { q: 'Can I prepare for multiple companies?', a: 'Yes! You can upload multiple JDs and switch between different company preparation tracks at any time.' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">HirePath AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => onNavigate('login')}>Sign In</Button>
            <Button variant="gradient" size="sm" onClick={() => onNavigate('role-selection')}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-8">
            <Zap className="w-3.5 h-3.5" />
            AI-Powered Career Preparation Platform
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Prepare Smarter for Your  {' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Dream IT Job
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload a job description and get a personalized AI-powered learning roadmap, an interactive tutor, and smart assessments — all tailored to your target company.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button variant="gradient" size="lg" onClick={() => onNavigate('role-selection')} className="w-full sm:w-auto">
              Start Preparing for Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => onNavigate('dashboard')} className="w-full sm:w-auto gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Play className="w-3 h-3 text-blue-400 ml-0.5" />
              </div>
              Watch Demo
            </Button>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { value: '50,000+', label: 'Students Prepared' },
              { value: '95%', label: 'Interview Success Rate' },
              { value: '200+', label: 'Companies Covered' },
              { value: '4.9/5', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Hero product preview */}
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
              <div className="bg-slate-800/80 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 mx-4 bg-slate-700/60 rounded-md px-3 py-1 text-xs text-slate-400 text-left">
                  app.hirepath.ai/dashboard
                </div>
              </div>
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="HirePath AI Dashboard Preview"
                className="w-full h-72 object-cover opacity-40"
              />
              <div className="absolute inset-0 top-12 flex items-center justify-center pointer-events-none">
                <div className="grid grid-cols-3 gap-4 px-8 w-full max-w-3xl">
                  <Card glass className="p-4 text-left">
                    <p className="text-xs text-slate-400 mb-1">Career Readiness</p>
                    <p className="text-2xl font-bold text-blue-400">67%</p>
                    <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                    </div>
                  </Card>
                  <Card glass className="p-4 text-left">
                    <p className="text-xs text-slate-400 mb-1">Skills Analyzed</p>
                    <p className="text-2xl font-bold text-emerald-400">24</p>
                    <p className="text-xs text-emerald-400 mt-1">↑ 3 this week</p>
                  </Card>
                  <Card glass className="p-4 text-left">
                    <p className="text-xs text-slate-400 mb-1">Study Streak</p>
                    <p className="text-2xl font-bold text-orange-400">12 days</p>
                    <p className="text-xs text-orange-400 mt-1">Keep it up!</p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                land the job
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              From skill gap analysis to mock interviews — HirePath AI covers your entire preparation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon] || Brain;
              return (
                <Card key={feature.title} hover className="p-6 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How HirePath AI Works</h2>
            <p className="text-slate-400 text-lg">Three simple steps to your dream job</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload Job Description', desc: 'Paste or upload the JD from LinkedIn, company website, or any job board.', icon: '📄' },
              { step: '02', title: 'Get Your Roadmap', desc: 'AI analyzes required skills and creates a personalized week-by-week learning plan.', icon: '🗺️' },
              { step: '03', title: 'Learn & Get Hired', desc: 'Follow AI-guided lessons, take assessments, and track your readiness score.', icon: '🚀' },
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] border-t border-dashed border-slate-700" />
                )}
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="text-xs font-bold text-blue-400 tracking-widest mb-2">STEP {item.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Students who got{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">hired</span>
            </h2>
            <p className="text-slate-400 text-lg">Real results from real students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.id} glass className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-400 text-lg">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className={`relative rounded-2xl border p-6 transition-all duration-200 ${plan.highlighted ? 'bg-blue-600/10 border-blue-500/40 shadow-xl shadow-blue-600/10' : 'bg-slate-800/60 border-slate-700/50'}`}>
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-600 rounded-full text-xs font-bold text-white">
                    Most Popular
                  </div>
                )}
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-white">${plan.price}</span>
                  {plan.price > 0 && <span className="text-slate-400 text-sm ml-1">/{plan.period}</span>}
                  {plan.price === 0 && <span className="text-slate-400 text-sm ml-1">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.highlighted ? 'gradient' : 'secondary'}
                  className="w-full"
                  onClick={() => onNavigate('role-selection')}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-slate-800/40 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/20 p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-cyan-600/5" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start your journey?</h2>
              <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
                Join 50,000+ students who used HirePath AI to prepare smarter and land their dream tech jobs.
              </p>
              <Button variant="gradient" size="lg" onClick={() => onNavigate('role-selection')}>
                Get Started for Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-white">HirePath AI</span>
            </div>
            <p className="text-sm text-slate-500">
              © 2025 HirePath AI. Built to help you land your dream job.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
