'use client';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { allSubjects } from '@/data/curricula';
import { examQuestions } from '@/data/examQuestions';

export default function CoursesPage() {
  const { state } = useApp();
  const router = useRouter();
  if (!state.user) return null;

  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));
  const otherSubjects = allSubjects.filter(s => !state.user!.subjects.includes(s.id) && s.curriculum === state.user!.curriculum);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">My Courses</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--fg-muted)' }}>AI-generated courses aligned to your {state.user.curriculum} curriculum</p>

      <div className="grid grid-cols-2 gap-6 mb-12">
        {userSubjects.map(subject => {
          const progress = state.courseProgress[subject.id] || 0;
          const totalSubtopics = subject.topics.reduce((sum, t) => sum + t.subtopics.length, 0);
          const qCount = examQuestions.filter(q => q.subject === subject.name).length;
          return (
            <div key={subject.id} className="glass-card p-6 rounded-2xl cursor-pointer" onClick={() => router.push(`/courses/${subject.id}`)}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl glass-gold flex items-center justify-center text-3xl">{subject.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold">{subject.name}</h3>
                    <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>{subject.curriculum} {subject.level}</p>
                  </div>
                </div>
                <span className="tag tag-gold">{progress}%</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-lg font-bold" style={{ color: 'var(--accent-blue)' }}>{subject.topics.length}</p>
                  <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Topics</p>
                </div>
                <div className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-lg font-bold" style={{ color: 'var(--accent-green)' }}>{totalSubtopics}</p>
                  <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Lessons</p>
                </div>
                <div className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-lg font-bold" style={{ color: 'var(--accent-purple)' }}>{qCount}</p>
                  <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Questions</p>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {otherSubjects.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4">Other Available {state.user.curriculum} Courses</h2>
          <div className="grid grid-cols-3 gap-4">
            {otherSubjects.map(subject => (
              <div key={subject.id} className="glass-card p-4 rounded-xl opacity-70 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{subject.icon}</span>
                  <div>
                    <p className="font-medium">{subject.name}</p>
                    <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{subject.topics.length} topics</p>
                  </div>
                </div>
                <button className="btn-secondary w-full text-sm py-2 mt-2">Add to My Courses</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
