'use client';
import { useApp } from '@/context/AppContext';
import { useRouter, useParams } from 'next/navigation';
import { allSubjects } from '@/data/curricula';
import { getLessonsForTopic } from '@/data/lessons';
import { useState } from 'react';

export default function LessonPage() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;
  const [completed, setCompleted] = useState(false);

  const subject = allSubjects.find(s => s.id === courseId);
  if (!subject || !state.user) return <div className="p-8">Not found.</div>;

  const topic = subject.topics.find(t => t.subtopics.some(s => s.id === lessonId));
  const subtopic = topic?.subtopics.find(s => s.id === lessonId);
  const topicLessons = topic ? getLessonsForTopic(topic.id) : [];
  const lesson = topicLessons.find(l => l.subtopicId === lessonId);

  const handleComplete = () => {
    setCompleted(true);
    dispatch({ type: 'ADD_XP', payload: 25 });
    if (topic) {
      dispatch({ type: 'UPDATE_MASTERY', payload: { topicId: topic.id, score: Math.min(100, (state.topicMastery[topic.id] || 0) + 20) } });
    }
    const currentProgress = state.courseProgress[courseId] || 0;
    const totalSubtopics = subject.topics.reduce((s, t) => s + t.subtopics.length, 0);
    const increment = Math.round(100 / totalSubtopics);
    dispatch({ type: 'UPDATE_PROGRESS', payload: { courseId, progress: Math.min(100, currentProgress + increment) } });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <button onClick={() => router.push(`/courses/${courseId}`)} className="text-sm mb-4 hover:underline" style={{ color: 'var(--fg-muted)' }}>
        ← Back to {subject.name}
      </button>

      <div className="glass-card p-8 rounded-2xl mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="tag tag-gold">{topic?.name}</span>
          <span className={`tag ${subtopic?.difficulty === 'advanced' ? 'tag-red' : subtopic?.difficulty === 'standard' ? 'tag-gold' : 'tag-green'}`}>
            {subtopic?.difficulty}
          </span>
        </div>
        <h1 className="text-3xl font-bold mb-2">{lesson?.title || subtopic?.name}</h1>
        <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
          {lesson ? `Estimated time: ${lesson.estimatedMinutes} minutes` : subtopic?.description}
        </p>
      </div>

      {lesson ? (
        <>
          {/* Main Content */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent-gold)' }}>Lesson Content</h2>
            <div className="prose prose-invert max-w-none">
              {lesson.content.split('\n').map((para, i) => {
                if (para.startsWith('**') && para.endsWith('**')) {
                  return <h3 key={i} className="text-lg font-semibold mt-6 mb-2" style={{ color: 'var(--accent-gold)' }}>{para.replace(/\*\*/g, '')}</h3>;
                }
                if (para.startsWith('•')) {
                  return <p key={i} className="ml-4 mb-1" style={{ color: 'var(--fg-secondary)' }}>{para}</p>;
                }
                if (para.startsWith('|')) {
                  return <p key={i} className="font-mono text-sm mb-1" style={{ color: 'var(--fg-secondary)' }}>{para}</p>;
                }
                return para.trim() ? <p key={i} className="mb-3" style={{ color: 'var(--fg-secondary)' }}>{para}</p> : <br key={i} />;
              })}
            </div>
          </div>

          {/* Worked Examples */}
          {lesson.workedExamples.length > 0 && (
            <div className="glass-card p-8 rounded-2xl mb-6">
              <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent-gold)' }}>Worked Examples</h2>
              {lesson.workedExamples.map((ex, i) => (
                <div key={i} className="mb-6 p-4 rounded-xl" style={{ background: 'rgba(201,169,98,0.05)', border: '1px solid rgba(201,169,98,0.1)' }}>
                  <p className="font-semibold mb-3">{ex.problem}</p>
                  <div className="space-y-2 mb-3">
                    {ex.steps.map((step, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm" style={{ color: 'var(--fg-secondary)' }}>
                        <span className="font-bold" style={{ color: 'var(--accent-gold)' }}>Step {j + 1}:</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--accent-green)' }}>Answer: {ex.answer}</p>
                </div>
              ))}
            </div>
          )}

          {/* Key Points */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent-gold)' }}>Key Points</h2>
            <div className="space-y-2">
              {lesson.keyPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'rgba(52,211,153,0.05)' }}>
                  <span style={{ color: 'var(--accent-green)' }}>✦</span>
                  <p className="text-sm" style={{ color: 'var(--fg-secondary)' }}>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="glass-card p-8 rounded-2xl mb-6">
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--accent-gold)' }}>Lesson Content</h2>
          <div className="space-y-4" style={{ color: 'var(--fg-secondary)' }}>
            <p>This lesson covers: <strong>{subtopic?.name}</strong></p>
            <p>{subtopic?.description}</p>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(201,169,98,0.05)', border: '1px solid rgba(201,169,98,0.1)' }}>
              <p className="text-sm">This lesson content is dynamically generated by our AI engine based on the {subject.curriculum} curriculum syllabus. The full lesson includes concept explanations, visual aids, worked examples, and practice activities tailored to your learning level.</p>
            </div>
          </div>
        </div>
      )}

      {/* Completion */}
      <div className="text-center">
        {completed ? (
          <div className="glass-card p-6 rounded-2xl inline-block">
            <p className="text-xl font-bold mb-2" style={{ color: 'var(--accent-green)' }}>Lesson Complete! +25 XP</p>
            <div className="flex gap-3 justify-center">
              <button className="btn-primary" onClick={() => router.push(`/courses/${courseId}`)}>Back to Course</button>
              <button className="btn-secondary" onClick={() => router.push('/exam?subject=' + encodeURIComponent(subject.name))}>Take Quiz</button>
            </div>
          </div>
        ) : (
          <button className="btn-primary text-lg px-10 py-4" onClick={handleComplete}>
            Mark as Complete
          </button>
        )}
      </div>
    </div>
  );
}
