'use client';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useCallback, useRef } from 'react';
import { ExamSession } from '@/lib/types';

export default function ExamSessionPage() {
  const { dispatch } = useApp();
  const router = useRouter();
  const [session, setSession] = useState<ExamSession | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [elapsed, setElapsed] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [textAnswer, setTextAnswer] = useState('');

  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const saved = localStorage.getItem('current-exam');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Use ref + requestAnimationFrame to avoid synchronous setState
      requestAnimationFrame(() => setSession(parsed));
    } else {
      router.push('/exam');
    }
  }, [router]);

  useEffect(() => {
    if (!session || showReview) return;
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, [session, showReview]);

  const submitExam = useCallback(() => {
    if (!session) return;
    let scored = 0;
    session.questions.forEach(q => {
      const userAnswer = answers[q.id] || '';
      if (q.type === 'mcq') {
        if (userAnswer === q.correctAnswer) scored += q.marks;
      } else {
        const keywords = q.correctAnswer.toLowerCase().split(/[\s,]+/);
        const matchCount = keywords.filter(k => userAnswer.toLowerCase().includes(k)).length;
        const ratio = matchCount / keywords.length;
        scored += Math.round(q.marks * Math.min(1, ratio));
      }
    });

    const completed: ExamSession = { ...session, answers, endTime: Date.now(), scoredMarks: scored, completed: true };
    dispatch({ type: 'ADD_EXAM_SESSION', payload: completed });
    dispatch({ type: 'ADD_XP', payload: 50 });
    localStorage.setItem('completed-exam-' + session.id, JSON.stringify(completed));
    localStorage.removeItem('current-exam');
    setSession(completed);
    setShowReview(true);
  }, [session, answers, dispatch]);

  if (!session) return <div className="p-8">Loading exam...</div>;

  const question = session.questions[currentQ];
  const totalTime = session.questions.reduce((s, q) => s + q.timeMinutes * 60, 0);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;

  if (showReview) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="glass-card p-8 rounded-2xl mb-6 text-center">
          <h1 className="text-3xl font-bold mb-2">Exam Complete!</h1>
          <div className="text-6xl font-bold my-4" style={{ color: (session.scoredMarks / session.totalMarks) >= 0.7 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
            {Math.round((session.scoredMarks / session.totalMarks) * 100)}%
          </div>
          <p className="text-lg" style={{ color: 'var(--fg-secondary)' }}>
            {session.scoredMarks}/{session.totalMarks} marks | Time: {mins}m {secs}s
          </p>
          <div className="flex gap-3 justify-center mt-6">
            <button className="btn-primary" onClick={() => router.push('/exam')}>New Exam</button>
            <button className="btn-secondary" onClick={() => router.push('/analytics')}>View Analytics</button>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Question Review</h2>
        <div className="space-y-4">
          {session.questions.map((q, i) => {
            const userAnswer = answers[q.id] || 'No answer';
            const isCorrect = q.type === 'mcq' ? userAnswer === q.correctAnswer : userAnswer.length > 0;
            return (
              <div key={q.id} className="glass-card p-6 rounded-xl">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: 'var(--accent-gold)' }}>Q{i + 1}</span>
                    <span className={`tag ${q.difficulty === 'hard' ? 'tag-red' : q.difficulty === 'medium' ? 'tag-gold' : 'tag-green'}`}>{q.difficulty}</span>
                    <span className="tag tag-blue">{q.marks} mark{q.marks > 1 ? 's' : ''}</span>
                  </div>
                  <span className={`tag ${isCorrect && q.type === 'mcq' ? 'tag-green' : 'tag-red'}`}>
                    {q.type === 'mcq' ? (userAnswer === q.correctAnswer ? 'Correct' : 'Incorrect') : 'Reviewed'}
                  </span>
                </div>
                <p className="mb-3 whitespace-pre-wrap">{q.question}</p>
                <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                  <div className="p-3 rounded-lg" style={{ background: 'rgba(248,113,113,0.05)', border: '1px solid rgba(248,113,113,0.15)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--fg-muted)' }}>Your Answer</p>
                    <p>{userAnswer}</p>
                  </div>
                  <div className="p-3 rounded-lg" style={{ background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.15)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--fg-muted)' }}>Correct Answer</p>
                    <p>{q.correctAnswer}</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'rgba(201,169,98,0.05)', border: '1px solid rgba(201,169,98,0.1)' }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: 'var(--accent-gold)' }}>AI Explanation</p>
                  <p className="text-sm whitespace-pre-wrap" style={{ color: 'var(--fg-secondary)' }}>{q.aiExplanation}</p>
                </div>
                <div className="mt-3 p-3 rounded-lg text-xs" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="font-semibold mb-1" style={{ color: 'var(--fg-muted)' }}>Mark Scheme</p>
                  <p style={{ color: 'var(--fg-muted)' }}>{q.markScheme}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Timer Bar */}
      <div className="glass-card p-4 rounded-xl mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm" style={{ color: 'var(--fg-secondary)' }}>Question {currentQ + 1}/{session.questions.length}</span>
          <div className="progress-bar w-40">
            <div className="progress-fill" style={{ width: `${((currentQ + 1) / session.questions.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className={`font-mono text-lg font-bold ${elapsed > totalTime ? '' : ''}`} style={{ color: elapsed > totalTime ? 'var(--accent-red)' : 'var(--accent-gold)' }}>
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
          <button className="btn-secondary text-sm py-2 px-4" onClick={submitExam}>Submit Exam</button>
        </div>
      </div>

      {/* Question */}
      <div className="glass-card p-8 rounded-2xl animate-fade-in" key={question.id}>
        <div className="flex items-center gap-2 mb-4">
          <span className={`tag ${question.difficulty === 'hard' ? 'tag-red' : question.difficulty === 'medium' ? 'tag-gold' : 'tag-green'}`}>{question.difficulty}</span>
          <span className="tag tag-blue">{question.marks} mark{question.marks > 1 ? 's' : ''}</span>
          <span className="tag tag-gold">{question.topic}</span>
          {question.paper && <span className="text-xs" style={{ color: 'var(--fg-muted)' }}>{question.paper}</span>}
        </div>

        <p className="text-lg mb-6 whitespace-pre-wrap">{question.question}</p>

        {question.type === 'mcq' && question.options ? (
          <div className="space-y-3">
            {question.options.map((opt, i) => (
              <button key={i} onClick={() => setAnswers({ ...answers, [question.id]: opt })}
                className="w-full text-left p-4 rounded-xl border transition-all"
                style={{
                  background: answers[question.id] === opt ? 'rgba(201,169,98,0.1)' : 'rgba(255,255,255,0.03)',
                  borderColor: answers[question.id] === opt ? 'var(--accent-gold)' : 'var(--glass-border)',
                }}>
                <span className="font-medium mr-3" style={{ color: 'var(--accent-gold)' }}>{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <textarea
            className="glass-input min-h-[150px]"
            placeholder="Type your answer here..."
            value={textAnswer}
            onChange={e => {
              setTextAnswer(e.target.value);
              setAnswers({ ...answers, [question.id]: e.target.value });
            }}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button className="btn-secondary" disabled={currentQ === 0} onClick={() => { setCurrentQ(currentQ - 1); setTextAnswer(answers[session.questions[currentQ - 1]?.id] || ''); }}>
          Previous
        </button>
        <div className="flex gap-2">
          {session.questions.map((_, i) => (
            <button key={i} className="w-8 h-8 rounded-lg text-xs font-bold transition-all"
              style={{
                background: i === currentQ ? 'var(--accent-gold)' : answers[session.questions[i].id] ? 'rgba(52,211,153,0.2)' : 'rgba(255,255,255,0.05)',
                color: i === currentQ ? '#0a0a0f' : 'var(--fg-secondary)',
                border: `1px solid ${i === currentQ ? 'var(--accent-gold)' : 'var(--glass-border)'}`,
              }}
              onClick={() => { setCurrentQ(i); setTextAnswer(answers[session.questions[i].id] || ''); }}>
              {i + 1}
            </button>
          ))}
        </div>
        {currentQ < session.questions.length - 1 ? (
          <button className="btn-primary" onClick={() => { setCurrentQ(currentQ + 1); setTextAnswer(answers[session.questions[currentQ + 1]?.id] || ''); }}>
            Next
          </button>
        ) : (
          <button className="btn-primary" onClick={submitExam}>Submit</button>
        )}
      </div>
    </div>
  );
}
