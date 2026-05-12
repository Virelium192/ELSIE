'use client';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';
import { allSubjects } from '@/data/curricula';
import DaysRemaining from '@/components/DaysRemaining';

export default function PlannerPage() {
  const { state, dispatch } = useApp();
  const [selectedDay, setSelectedDay] = useState(0);

  if (!state.user) return null;
  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const generateDailyPlan = (dayIndex: number) => {
    const hoursPerDay = state.user!.studyHoursPerDay || 3;
    const tasks = [];
    const subjectIndex = dayIndex % userSubjects.length;
    const subject = userSubjects[subjectIndex];
    const secondSubject = userSubjects[(subjectIndex + 1) % userSubjects.length];

    if (subject) {
      tasks.push(
        { id: `task-${dayIndex}-1`, title: `${subject.name}: Lesson Review`, type: 'lesson' as const, subject: subject.name, duration: 45, completed: false },
        { id: `task-${dayIndex}-2`, title: `${subject.name}: Practice Questions`, type: 'quiz' as const, subject: subject.name, duration: 30, completed: false },
      );
    }
    if (secondSubject && hoursPerDay >= 2) {
      tasks.push(
        { id: `task-${dayIndex}-3`, title: `${secondSubject.name}: Topic Study`, type: 'lesson' as const, subject: secondSubject.name, duration: 40, completed: false },
      );
    }
    tasks.push(
      { id: `task-${dayIndex}-4`, title: 'Flashcard Review (All Subjects)', type: 'flashcards' as const, subject: 'All', duration: 15, completed: false },
    );
    if (dayIndex >= 5) {
      tasks.push(
        { id: `task-${dayIndex}-5`, title: 'Exam Practice (Timed)', type: 'exam_prep' as const, subject: subject?.name || 'Mixed', duration: 60, completed: false },
      );
    }
    return tasks;
  };

  const toggleTask = (taskId: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: taskId });
    dispatch({ type: 'ADD_XP', payload: 10 });
  };

  const currentDayTasks = generateDailyPlan(selectedDay);
  const totalMinutes = currentDayTasks.reduce((s, t) => s + t.duration, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Study Planner</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--fg-muted)' }}>AI-optimized schedule based on your goals, deadlines, and {state.user.studyHoursPerDay}h/day study time</p>

      <div className="grid grid-cols-4 gap-6">
        {/* Week View */}
        <div className="col-span-3">
          {/* Day Selector */}
          <div className="flex gap-2 mb-6">
            {days.map((day, i) => (
              <button key={day} className="flex-1 p-3 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: i === selectedDay ? 'rgba(201,169,98,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${i === selectedDay ? 'rgba(201,169,98,0.3)' : 'var(--glass-border)'}`,
                  color: i === selectedDay ? 'var(--accent-gold)' : 'var(--fg-secondary)',
                }}
                onClick={() => setSelectedDay(i)}>
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          {/* Day Plan */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">{days[selectedDay]}</h2>
                <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>{currentDayTasks.length} tasks | ~{totalMinutes} minutes</p>
              </div>
              <div className="text-right">
                <p className="text-sm" style={{ color: 'var(--fg-secondary)' }}>Target: {state.user.studyHoursPerDay}h</p>
                <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Scheduled: {Math.round(totalMinutes / 60 * 10) / 10}h</p>
              </div>
            </div>

            <div className="space-y-3">
              {currentDayTasks.map(task => {
                const isCompleted = state.studyTasks.find(t => t.id === task.id)?.completed || false;
                return (
                  <div key={task.id} className={`p-4 rounded-xl flex items-center gap-4 transition-all ${isCompleted ? 'opacity-50' : ''}`}
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                    <button className="w-6 h-6 rounded-lg flex items-center justify-center text-sm transition-all"
                      style={{
                        background: isCompleted ? 'var(--accent-green)' : 'transparent',
                        border: `2px solid ${isCompleted ? 'var(--accent-green)' : 'var(--glass-border)'}`,
                        color: isCompleted ? '#000' : 'transparent',
                      }}
                      onClick={() => {
                        if (!state.studyTasks.find(t => t.id === task.id)) {
                          dispatch({ type: 'ADD_STUDY_TASK', payload: { ...task, completed: true } });
                        }
                        toggleTask(task.id);
                      }}>
                      {isCompleted ? '✓' : ''}
                    </button>
                    <div className="flex-1">
                      <p className={`font-medium ${isCompleted ? 'line-through' : ''}`}>{task.title}</p>
                      <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{task.duration} min | {task.type.replace('_', ' ')}</p>
                    </div>
                    <span className={`tag ${task.type === 'exam_prep' ? 'tag-red' : task.type === 'quiz' ? 'tag-blue' : task.type === 'flashcards' ? 'tag-gold' : 'tag-green'}`}>
                      {task.type.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Goals</h3>
            <div className="space-y-2 text-sm" style={{ color: 'var(--fg-secondary)' }}>
              {state.user.learningGoals.map((g, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span style={{ color: 'var(--accent-gold)' }}>◆</span>
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Exam Countdown</h3>
            {state.user.examDate ? (
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: 'var(--accent-gold)' }}>
                  <DaysRemaining examDate={state.user.examDate} />
                </p>
                <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>days remaining</p>
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>No exam date set</p>
            )}
          </div>

          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Study Tips</h3>
            <div className="space-y-2 text-xs" style={{ color: 'var(--fg-secondary)' }}>
              <p>• Study in 25-min focused blocks (Pomodoro)</p>
              <p>• Review notes within 24 hours of learning</p>
              <p>• Practice past papers under timed conditions</p>
              <p>• Use active recall instead of re-reading</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
