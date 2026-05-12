'use client';
import { useApp } from '@/context/AppContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback, Suspense } from 'react';
import { examQuestions } from '@/data/examQuestions';
import { allSubjects } from '@/data/curricula';

function ExamContent() {
  const { state } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedSubject = searchParams.get('subject') || '';
  const [selectedSubject, setSelectedSubject] = useState(preselectedSubject);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);

  const userSubjects = allSubjects.filter(s => state.user?.subjects.includes(s.id) ?? false);
  const subjectNames = [...new Set(examQuestions.map(q => q.subject))];
  const filteredQuestions = examQuestions.filter(q => {
    if (selectedSubject && q.subject !== selectedSubject) return false;
    if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const startExam = useCallback(() => {
    const selected = filteredQuestions.slice(0, questionCount);
    if (selected.length === 0 || !state.user) return;
    const now = Date.now();
    const examId = 'exam-' + now;
    const session = {
      id: examId,
      subject: selectedSubject || 'Mixed',
      curriculum: state.user.curriculum,
      questions: selected,
      answers: {},
      startTime: now,
      totalMarks: selected.reduce((s, q) => s + q.marks, 0),
      scoredMarks: 0,
      completed: false,
    };
    localStorage.setItem('current-exam', JSON.stringify(session));
    router.push(`/exam/${examId}`);
  }, [filteredQuestions, questionCount, selectedSubject, state.user, router]);

  const pastExams = state.examSessions.filter(e => e.completed);

  if (!state.user) return null;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Exam Preparation</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--fg-muted)' }}>Practice with {examQuestions.length}+ curriculum-aligned questions with AI explanations</p>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="glass-card p-6 rounded-2xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Configure Your Exam</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Subject</label>
                <select className="glass-select" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}>
                  <option value="">All Subjects</option>
                  {subjectNames.map(s => (
                    <option key={s} value={s}>{s} ({examQuestions.filter(q => q.subject === s).length} questions)</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Difficulty</label>
                <select className="glass-select" value={selectedDifficulty} onChange={e => setSelectedDifficulty(e.target.value)}>
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Number of Questions</label>
                <select className="glass-select" value={questionCount} onChange={e => setQuestionCount(parseInt(e.target.value))}>
                  <option value="5">5 Questions</option>
                  <option value="10">10 Questions</option>
                  <option value="15">15 Questions</option>
                  <option value="20">20 Questions</option>
                  <option value="30">30 Questions</option>
                </select>
              </div>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(201,169,98,0.05)', border: '1px solid rgba(201,169,98,0.1)' }}>
                <p className="text-sm" style={{ color: 'var(--fg-secondary)' }}>
                  {filteredQuestions.length} questions available matching your filters.
                  Estimated time: ~{filteredQuestions.slice(0, questionCount).reduce((s, q) => s + q.timeMinutes, 0)} minutes.
                </p>
              </div>
              <button className="btn-primary w-full py-3 text-lg" onClick={startExam} disabled={filteredQuestions.length === 0}>
                Start Timed Exam
              </button>
            </div>
          </div>

          {/* Quick Practice by Topic */}
          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Quick Practice by Subject</h2>
            <div className="grid grid-cols-2 gap-3">
              {userSubjects.map(s => {
                const count = examQuestions.filter(q => q.subject === s.name).length;
                return (
                  <button key={s.id} className="glass-card p-4 rounded-xl text-left" onClick={() => { setSelectedSubject(s.name); }}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{s.icon}</span>
                      <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{count} questions</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Past Results */}
        <div>
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold mb-4">Past Results</h3>
            {pastExams.length > 0 ? (
              <div className="space-y-3">
                {pastExams.slice(-5).reverse().map(exam => (
                  <div key={exam.id} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <p className="text-sm font-medium">{exam.subject}</p>
                    <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--fg-muted)' }}>
                      <span>{exam.scoredMarks}/{exam.totalMarks} marks</span>
                      <span style={{ color: (exam.scoredMarks / exam.totalMarks) >= 0.7 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                        {Math.round((exam.scoredMarks / exam.totalMarks) * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>No exams taken yet. Start your first practice exam!</p>
            )}
          </div>

          <div className="glass-card p-6 rounded-2xl mt-4">
            <h3 className="font-semibold mb-4">Exam Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--fg-secondary)' }}>Total Questions Available</span>
                <span className="font-bold" style={{ color: 'var(--accent-gold)' }}>{examQuestions.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--fg-secondary)' }}>Exams Completed</span>
                <span className="font-bold" style={{ color: 'var(--accent-green)' }}>{pastExams.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--fg-secondary)' }}>Curricula Covered</span>
                <span className="font-bold" style={{ color: 'var(--accent-blue)' }}>3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ExamContent />
    </Suspense>
  );
}
