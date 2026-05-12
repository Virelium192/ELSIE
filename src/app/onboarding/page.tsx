'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { curricula } from '@/data/curricula';

export default function OnboardingPage() {
  const router = useRouter();
  const { dispatch } = useApp();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', age: '', curriculum: '' as 'IB' | 'Cambridge' | 'CBC' | '',
    grade: '', subjects: [] as string[], learningGoals: '',
    examDate: '', studyHours: '', preferences: [] as string[],
  });

  const selectedCurriculum = curricula.find(c => c.code === form.curriculum);
  const preferenceOptions = ['Visual learner', 'Reading/Writing', 'Hands-on practice', 'Video explanations', 'Step-by-step examples', 'Real-world applications'];

  const steps = [
    {
      title: 'Welcome to ELSIE',
      subtitle: 'Let\'s personalize your learning journey',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Your Name</label>
            <input className="glass-input" placeholder="Enter your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Your Age</label>
            <input className="glass-input" type="number" placeholder="16" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
          </div>
        </div>
      ),
      valid: form.name.length > 0 && form.age.length > 0,
    },
    {
      title: 'Select Your Curriculum',
      subtitle: 'Choose your academic system',
      content: (
        <div className="grid grid-cols-1 gap-4">
          {curricula.map(c => (
            <button key={c.code} onClick={() => setForm({ ...form, curriculum: c.code, grade: '', subjects: [] })}
              className={`glass-card p-5 rounded-xl text-left transition-all ${form.curriculum === c.code ? 'border-[var(--accent-gold)]' : ''}`}
              style={form.curriculum === c.code ? { borderColor: 'var(--accent-gold)', boxShadow: '0 0 20px rgba(201,169,98,0.15)' } : {}}>
              <p className="font-semibold text-lg">{c.name}</p>
              <p className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>Grades: {c.grades.join(', ')}</p>
              <p className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>{c.subjects.length} subjects available</p>
            </button>
          ))}
        </div>
      ),
      valid: form.curriculum.length > 0,
    },
    {
      title: 'Grade & Subjects',
      subtitle: 'Select your current grade and subjects',
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Grade/Year</label>
            <select className="glass-select" value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })}>
              <option value="">Select grade...</option>
              {selectedCurriculum?.grades.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Subjects (select all that apply)</label>
            <div className="grid grid-cols-2 gap-2">
              {selectedCurriculum?.subjects.map(s => (
                <button key={s.id} onClick={() => {
                  const subs = form.subjects.includes(s.id) ? form.subjects.filter(x => x !== s.id) : [...form.subjects, s.id];
                  setForm({ ...form, subjects: subs });
                }}
                  className={`glass-card p-3 rounded-xl text-left text-sm flex items-center gap-2 ${form.subjects.includes(s.id) ? '' : ''}`}
                  style={form.subjects.includes(s.id) ? { borderColor: 'var(--accent-gold)', background: 'rgba(201,169,98,0.1)' } : {}}>
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
      valid: form.grade.length > 0 && form.subjects.length > 0,
    },
    {
      title: 'Learning Goals',
      subtitle: 'Tell us about your goals and schedule',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Learning Goals</label>
            <textarea className="glass-input min-h-[100px]" placeholder="e.g., Score 7 in Chemistry, Get into Oxford..." value={form.learningGoals} onChange={e => setForm({ ...form, learningGoals: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Exam Date</label>
            <input className="glass-input" type="month" value={form.examDate} onChange={e => setForm({ ...form, examDate: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Study Hours Per Day</label>
            <input className="glass-input" type="number" min="1" max="12" placeholder="3" value={form.studyHours} onChange={e => setForm({ ...form, studyHours: e.target.value })} />
          </div>
        </div>
      ),
      valid: form.learningGoals.length > 0 && form.studyHours.length > 0,
    },
    {
      title: 'Learning Preferences',
      subtitle: 'How do you learn best?',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {preferenceOptions.map(p => (
              <button key={p} onClick={() => {
                const prefs = form.preferences.includes(p) ? form.preferences.filter(x => x !== p) : [...form.preferences, p];
                setForm({ ...form, preferences: prefs });
              }}
                className="glass-card p-4 rounded-xl text-sm text-left"
                style={form.preferences.includes(p) ? { borderColor: 'var(--accent-gold)', background: 'rgba(201,169,98,0.1)' } : {}}>
                {p}
              </button>
            ))}
          </div>
        </div>
      ),
      valid: form.preferences.length > 0,
    },
  ];

  const handleComplete = () => {
    const user = {
      id: 'user-' + Date.now(),
      name: form.name,
      age: parseInt(form.age),
      curriculum: form.curriculum as 'IB' | 'Cambridge' | 'CBC',
      grade: form.grade,
      subjects: form.subjects,
      learningGoals: form.learningGoals.split(',').map(s => s.trim()),
      examDate: form.examDate,
      studyHoursPerDay: parseInt(form.studyHours),
      learningPreferences: form.preferences,
      xp: 0,
      streak: 1,
      badges: ['Early Adopter'],
      joinDate: new Date().toISOString(),
    };
    dispatch({ type: 'SET_USER', payload: user });
    dispatch({ type: 'SET_ONBOARDED', payload: true });
    router.push('/dashboard');
  };

  const currentStep = steps[step];

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full animate-fade-in">
        <div className="flex items-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full" style={{ background: i <= step ? 'var(--accent-gold)' : 'rgba(255,255,255,0.1)' }} />
          ))}
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--accent-gold)' }}>{currentStep.title}</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--fg-muted)' }}>{currentStep.subtitle}</p>
          {currentStep.content}
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <button className="btn-secondary" onClick={() => setStep(step - 1)}>Back</button>
            ) : <div />}
            {step < steps.length - 1 ? (
              <button className="btn-primary" disabled={!currentStep.valid} onClick={() => setStep(step + 1)}>Continue</button>
            ) : (
              <button className="btn-primary" disabled={!currentStep.valid} onClick={handleComplete}>Complete Setup</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
