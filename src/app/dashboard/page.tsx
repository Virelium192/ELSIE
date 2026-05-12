'use client';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { allSubjects } from '@/data/curricula';
import { examQuestions } from '@/data/examQuestions';

export default function DashboardPage() {
  const { state } = useApp();
  const router = useRouter();
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    if (!state.isOnboarded) router.push('/');
  }, [state.isOnboarded, router]);

  if (!state.user) return null;

  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));
  const totalTopics = userSubjects.reduce((sum, s) => sum + s.topics.length, 0);
  const completedExams = state.examSessions.filter(e => e.completed).length;
  const avgScore = completedExams > 0 ? Math.round(state.examSessions.filter(e => e.completed).reduce((s, e) => s + (e.scoredMarks / e.totalMarks) * 100, 0) / completedExams) : 0;

  const recommendations = [
    { text: 'Complete your first lesson in ' + (userSubjects[0]?.name || 'a subject'), type: 'lesson' },
    { text: 'Take a diagnostic quiz to identify gaps', type: 'quiz' },
    { text: 'Review flashcards for spaced repetition', type: 'flashcards' },
    { text: 'Set up your weekly study plan', type: 'planner' },
  ];

  const weeklyGoals = [
    { label: 'Lessons completed', current: Object.keys(state.courseProgress).length, target: 4 },
    { label: 'Quizzes taken', current: completedExams, target: 2 },
    { label: 'Flashcards reviewed', current: state.flashcards.length, target: 30 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold">Welcome back, {state.user.name}!</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>{state.user.curriculum} | {state.user.grade} | {userSubjects.length} subjects enrolled</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Study Streak', value: `${state.user.streak} days`, icon: '🔥', color: 'var(--accent-red)' },
          { label: 'Total XP', value: `${state.user.xp}`, icon: '⭐', color: 'var(--accent-gold)' },
          { label: 'Topics Available', value: `${totalTopics}`, icon: '📚', color: 'var(--accent-blue)' },
          { label: 'Avg Score', value: `${avgScore}%`, icon: '📊', color: 'var(--accent-green)' },
        ].map(s => (
          <div key={s.label} className="glass-card p-5 rounded-xl animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{s.icon}</span>
              <span className="text-sm" style={{ color: 'var(--fg-secondary)' }}>{s.label}</span>
            </div>
            <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Course Progress */}
        <div className="col-span-2">
          <h2 className="text-lg font-semibold mb-4">Your Courses</h2>
          <div className="space-y-3">
            {userSubjects.map(subject => {
              const progress = state.courseProgress[subject.id] || 0;
              const qCount = examQuestions.filter(q => q.subject === subject.name).length;
              return (
                <div key={subject.id} className="glass-card p-5 rounded-xl cursor-pointer" onClick={() => router.push(`/courses/${subject.id}`)}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{subject.icon}</span>
                      <div>
                        <p className="font-medium">{subject.name}</p>
                        <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{subject.topics.length} topics | {qCount} exam questions</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: 'var(--accent-gold)' }}>{progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Weekly Goals */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-4">Weekly Goals</h3>
            <div className="space-y-4">
              {weeklyGoals.map(g => (
                <div key={g.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: 'var(--fg-secondary)' }}>{g.label}</span>
                    <span style={{ color: 'var(--accent-gold)' }}>{g.current}/{g.target}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${Math.min(100, (g.current / g.target) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-4">AI Recommendations</h3>
            <div className="space-y-2">
              {recommendations.map((r, i) => (
                <button key={i} className="w-full text-left p-3 rounded-lg text-sm hover:bg-white/5 transition-all flex items-center gap-2" style={{ color: 'var(--fg-secondary)' }}
                  onClick={() => r.type === 'flashcards' ? router.push('/flashcards') : r.type === 'planner' ? router.push('/planner') : router.push('/courses')}>
                  <span style={{ color: 'var(--accent-gold)' }}>→</span>
                  {r.text}
                </button>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-4">Badges</h3>
            <div className="flex flex-wrap gap-2">
              {state.user.badges.map(b => (
                <span key={b} className="tag tag-gold">{b}</span>
              ))}
              {state.user.badges.length === 0 && (
                <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Complete activities to earn badges!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
