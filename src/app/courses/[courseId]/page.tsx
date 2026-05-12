'use client';
import { useApp } from '@/context/AppContext';
import { useRouter, useParams } from 'next/navigation';
import { allSubjects } from '@/data/curricula';
import { getLessonsForTopic } from '@/data/lessons';
import { examQuestions } from '@/data/examQuestions';

export default function CourseDetailPage() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;

  const subject = allSubjects.find(s => s.id === courseId);
  if (!subject || !state.user) return <div className="p-8">Course not found.</div>;

  const subjectQuestions = examQuestions.filter(q => q.subject === subject.name);
  const progress = state.courseProgress[courseId] || 0;

  const handleStartLesson = (topicId: string, subtopicId: string) => {
    const newProgress = Math.min(100, progress + Math.round(100 / subject.topics.reduce((s, t) => s + t.subtopics.length, 0)));
    dispatch({ type: 'UPDATE_PROGRESS', payload: { courseId, progress: newProgress } });
    dispatch({ type: 'ADD_XP', payload: 15 });
    router.push(`/courses/${courseId}/lessons/${subtopicId}`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <button onClick={() => router.push('/courses')} className="text-sm mb-4 hover:underline" style={{ color: 'var(--fg-muted)' }}>← Back to Courses</button>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl glass-gold flex items-center justify-center text-4xl">{subject.icon}</div>
        <div>
          <h1 className="text-3xl font-bold">{subject.name}</h1>
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>{subject.curriculum} {subject.level} | {subject.topics.length} topics | {subjectQuestions.length} exam questions</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-2xl font-bold" style={{ color: 'var(--accent-gold)' }}>{progress}%</p>
          <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Complete</p>
        </div>
      </div>

      <div className="progress-bar mb-8">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex gap-3 mb-8">
        <button className="btn-primary" onClick={() => router.push('/exam?subject=' + encodeURIComponent(subject.name))}>Practice Exam</button>
        <button className="btn-secondary" onClick={() => router.push('/tutor')}>Ask AI Tutor</button>
      </div>

      {/* Syllabus Roadmap */}
      <h2 className="text-xl font-semibold mb-4">Syllabus Roadmap</h2>
      <div className="space-y-4">
        {subject.topics.map((topic, i) => {
          const topicLessons = getLessonsForTopic(topic.id);
          const mastery = state.topicMastery[topic.id] || 0;
          const masteryClass = mastery >= 70 ? 'mastery-green' : mastery >= 40 ? 'mastery-yellow' : mastery > 0 ? 'mastery-red' : '';

          return (
            <div key={topic.id} className={`glass-card p-5 rounded-xl ${masteryClass}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'rgba(201,169,98,0.15)', color: 'var(--accent-gold)' }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{topic.name}</h3>
                  <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{topic.subtopics.length} subtopics{topicLessons.length > 0 ? ` | ${topicLessons.length} lessons available` : ''}</p>
                </div>
                {mastery > 0 && (
                  <span className={`tag ${mastery >= 70 ? 'tag-green' : mastery >= 40 ? 'tag-gold' : 'tag-red'}`}>
                    {mastery}% mastery
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {topic.subtopics.map(sub => (
                  <button key={sub.id} className="text-left p-3 rounded-lg text-sm hover:bg-white/5 transition-all border border-transparent hover:border-[var(--glass-border)]"
                    onClick={() => handleStartLesson(topic.id, sub.id)}>
                    <p className="font-medium">{sub.name}</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--fg-muted)' }}>{sub.description}</p>
                    <span className={`tag mt-2 text-xs ${sub.difficulty === 'advanced' ? 'tag-red' : sub.difficulty === 'standard' ? 'tag-gold' : 'tag-green'}`}>
                      {sub.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
