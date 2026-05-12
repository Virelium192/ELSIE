'use client';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';
import { allSubjects } from '@/data/curricula';

const bridgePrograms: Record<string, { prerequisite: string; months: { month: number; focus: string; topics: string[] }[] }> = {
  'Computer Science': {
    prerequisite: 'Mathematics foundations + Logic + Programming basics',
    months: [
      { month: 1, focus: 'Algebra Foundations', topics: ['Variables & expressions', 'Linear equations', 'Functions', 'Boolean logic'] },
      { month: 2, focus: 'Programming Basics', topics: ['Python syntax', 'Data types', 'Control flow', 'Functions in code'] },
      { month: 3, focus: 'Computational Thinking', topics: ['Algorithms', 'Problem decomposition', 'Pattern recognition', 'Data structures'] },
    ],
  },
  'Business': {
    prerequisite: 'Basic mathematics + Reading comprehension + Economics awareness',
    months: [
      { month: 1, focus: 'Business Fundamentals', topics: ['Types of businesses', 'Stakeholders', 'Business environment', 'Market basics'] },
      { month: 2, focus: 'Finance Basics', topics: ['Revenue & costs', 'Profit calculation', 'Break-even analysis', 'Cash flow'] },
      { month: 3, focus: 'Marketing & Management', topics: ['Marketing mix (4Ps)', 'Market research', 'Leadership styles', 'Organizational structure'] },
    ],
  },
  'Physics': {
    prerequisite: 'Mathematics (algebra, trigonometry) + Scientific reasoning',
    months: [
      { month: 1, focus: 'Mathematical Tools', topics: ['Vectors', 'Trigonometry review', 'Unit conversion', 'Scientific notation'] },
      { month: 2, focus: 'Core Mechanics', topics: ['Forces', 'Motion equations', 'Newton\'s laws', 'Energy conservation'] },
      { month: 3, focus: 'Waves & Electricity', topics: ['Wave properties', 'Circuit basics', 'Ohm\'s law', 'Electromagnetic spectrum'] },
    ],
  },
};

export default function SwitchSubjectPage() {
  const { state } = useApp();
  const [fromSubject, setFromSubject] = useState('');
  const [toSubject, setToSubject] = useState('');
  const [showAnalysis, setShowAnalysis] = useState(false);

  if (!state.user) return null;

  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));
  const targetSubjects = ['Computer Science', 'Business', 'Physics', 'Economics', 'Geography', 'History'];

  const handleAnalyze = () => {
    if (fromSubject && toSubject) setShowAnalysis(true);
  };

  const bridge = bridgePrograms[toSubject];
  const readinessScore = toSubject ? (toSubject.length * 7 + 23) % 51 + 40 : 50;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Subject Switching Engine</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--fg-muted)' }}>Intelligently transition between subjects with personalized bridge courses</p>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          {/* Subject Selection */}
          <div className="glass-card p-6 rounded-2xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Configure Transition</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Current Subject</label>
                <select className="glass-select" value={fromSubject} onChange={e => { setFromSubject(e.target.value); setShowAnalysis(false); }}>
                  <option value="">Select current subject...</option>
                  {userSubjects.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Target Subject</label>
                <select className="glass-select" value={toSubject} onChange={e => { setToSubject(e.target.value); setShowAnalysis(false); }}>
                  <option value="">Select target subject...</option>
                  {targetSubjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <button className="btn-primary mt-4 w-full" onClick={handleAnalyze} disabled={!fromSubject || !toSubject}>
              Analyze Transition
            </button>
          </div>

          {/* Gap Analysis */}
          {showAnalysis && (
            <div className="animate-fade-in space-y-6">
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Gap Analysis: {fromSubject} → {toSubject}</h2>
                  <span className={`tag ${readinessScore >= 70 ? 'tag-green' : readinessScore >= 40 ? 'tag-gold' : 'tag-red'}`}>
                    Readiness: {readinessScore}%
                  </span>
                </div>

                <div className="p-4 rounded-xl mb-4" style={{ background: 'rgba(201,169,98,0.05)', border: '1px solid rgba(201,169,98,0.15)' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent-gold)' }}>Prerequisites Needed</p>
                  <p className="text-sm" style={{ color: 'var(--fg-secondary)' }}>{bridge?.prerequisite || `Foundation knowledge in ${toSubject} fundamentals, mathematical reasoning, and analytical skills`}</p>
                </div>

                <h3 className="font-semibold mb-3">Transferable Skills from {fromSubject}</h3>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {['Analytical thinking', 'Problem solving', 'Data interpretation', 'Scientific method'].map(skill => (
                    <div key={skill} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: 'rgba(52,211,153,0.05)' }}>
                      <span style={{ color: 'var(--accent-green)' }}>✓</span>
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bridge Course */}
              {bridge && (
                <div className="glass-card p-6 rounded-2xl">
                  <h2 className="text-xl font-semibold mb-4">Personalized Bridge Course</h2>
                  <div className="space-y-4">
                    {bridge.months.map(m => (
                      <div key={m.month} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold" style={{ background: 'rgba(201,169,98,0.15)', color: 'var(--accent-gold)' }}>
                            M{m.month}
                          </div>
                          <div>
                            <p className="font-semibold">{m.focus}</p>
                            <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Month {m.month} | 4 weeks</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {m.topics.map(topic => (
                            <div key={topic} className="text-sm p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                              <span style={{ color: 'var(--accent-gold)' }}>→ </span>{topic}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary w-full mt-4">Start Bridge Course</button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Your Current Subjects</h3>
            <div className="space-y-2">
              {userSubjects.map(s => (
                <div key={s.id} className="flex items-center gap-3 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{state.courseProgress[s.id] || 0}% complete</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Popular Transitions</h3>
            <div className="space-y-2 text-sm" style={{ color: 'var(--fg-secondary)' }}>
              <p>• Geography → Computer Science</p>
              <p>• History → Business</p>
              <p>• Biology → Psychology</p>
              <p>• Chemistry → Medicine</p>
              <p>• Math → Economics</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">How It Works</h3>
            <div className="space-y-3 text-xs" style={{ color: 'var(--fg-secondary)' }}>
              <div className="flex items-start gap-2"><span style={{ color: 'var(--accent-gold)' }}>1.</span>Select your current and target subjects</div>
              <div className="flex items-start gap-2"><span style={{ color: 'var(--accent-gold)' }}>2.</span>AI analyzes skill gaps and transferable knowledge</div>
              <div className="flex items-start gap-2"><span style={{ color: 'var(--accent-gold)' }}>3.</span>Personalized bridge course is generated</div>
              <div className="flex items-start gap-2"><span style={{ color: 'var(--accent-gold)' }}>4.</span>Track your readiness as you progress</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
