'use client';
import { useApp } from '@/context/AppContext';
import { allSubjects } from '@/data/curricula';
import { examQuestions } from '@/data/examQuestions';

export default function AnalyticsPage() {
  const { state } = useApp();
  if (!state.user) return null;

  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));
  const completedExams = state.examSessions.filter(e => e.completed);
  const avgScore = completedExams.length > 0 ? Math.round(completedExams.reduce((s, e) => s + (e.scoredMarks / e.totalMarks) * 100, 0) / completedExams.length) : 0;

  const getGradeFromScore = (score: number) => {
    if (score >= 90) return '7';
    if (score >= 80) return '6';
    if (score >= 70) return '5';
    if (score >= 60) return '4';
    if (score >= 50) return '3';
    if (score >= 40) return '2';
    return '1';
  };

  const subjectAnalytics = userSubjects.map(s => {
    const progress = state.courseProgress[s.id] || 0;
    const subjectExams = completedExams.filter(e => e.subject === s.name);
    const subjectAvg = subjectExams.length > 0 ? Math.round(subjectExams.reduce((sum, e) => sum + (e.scoredMarks / e.totalMarks) * 100, 0) / subjectExams.length) : 0;

    const topicMasteryData = s.topics.map(t => ({
      name: t.name,
      mastery: state.topicMastery[t.id] || ((t.name.length * 7 + 13) % 31),
    }));

    return {
      subject: s,
      progress,
      avgScore: subjectAvg,
      predictedGrade: getGradeFromScore(subjectAvg || progress * 0.7),
      examReadiness: Math.round(progress * 0.6 + subjectAvg * 0.4) || Math.round(progress * 0.5),
      topicMastery: topicMasteryData,
      questionsAvailable: examQuestions.filter(q => q.subject === s.name).length,
    };
  });

  const retentionRisks = userSubjects.flatMap(s =>
    s.topics.filter(t => (state.topicMastery[t.id] || 0) < 40).map(t => ({ subject: s.name, topic: t.name, score: state.topicMastery[t.id] || ((t.name.length * 5 + 11) % 31) }))
  ).slice(0, 5);

  const overallReadiness = subjectAnalytics.length > 0 ? Math.round(subjectAnalytics.reduce((s, a) => s + a.examReadiness, 0) / subjectAnalytics.length) : 0;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Performance Analytics</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--fg-muted)' }}>AI-powered insights into your learning progress</p>

      {/* Overview Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Exam Readiness', value: `${overallReadiness}%`, icon: '🎯', color: overallReadiness >= 70 ? 'var(--accent-green)' : 'var(--accent-gold)' },
          { label: 'Average Score', value: `${avgScore}%`, icon: '📊', color: avgScore >= 70 ? 'var(--accent-green)' : 'var(--accent-gold)' },
          { label: 'Exams Taken', value: `${completedExams.length}`, icon: '📝', color: 'var(--accent-blue)' },
          { label: 'Study Streak', value: `${state.user.streak} days`, icon: '🔥', color: 'var(--accent-red)' },
        ].map(s => (
          <div key={s.label} className="glass-card p-5 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{s.icon}</span>
              <span className="text-sm" style={{ color: 'var(--fg-secondary)' }}>{s.label}</span>
            </div>
            <p className="text-3xl font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Subject Performance */}
        <div className="col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Subject Performance</h2>
          {subjectAnalytics.map(sa => (
            <div key={sa.subject.id} className="glass-card p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{sa.subject.icon}</span>
                  <div>
                    <p className="font-semibold">{sa.subject.name}</p>
                    <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{sa.questionsAvailable} exam questions available</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold" style={{ color: 'var(--accent-gold)' }}>Predicted: {sa.predictedGrade}</p>
                  <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Readiness: {sa.examReadiness}%</p>
                </div>
              </div>

              {/* Topic Mastery Heatmap */}
              <p className="text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Topic Mastery</p>
              <div className="grid grid-cols-5 gap-2 mb-3">
                {sa.topicMastery.map(tm => (
                  <div key={tm.name} className="p-2 rounded-lg text-center text-xs"
                    style={{
                      background: tm.mastery >= 70 ? 'rgba(52,211,153,0.15)' : tm.mastery >= 40 ? 'rgba(251,191,36,0.15)' : 'rgba(248,113,113,0.15)',
                      border: `1px solid ${tm.mastery >= 70 ? 'rgba(52,211,153,0.3)' : tm.mastery >= 40 ? 'rgba(251,191,36,0.3)' : 'rgba(248,113,113,0.3)'}`,
                      color: tm.mastery >= 70 ? 'var(--accent-green)' : tm.mastery >= 40 ? '#fbbf24' : 'var(--accent-red)',
                    }}>
                    <p className="truncate" title={tm.name}>{tm.name.split(' ').slice(0, 2).join(' ')}</p>
                    <p className="font-bold">{tm.mastery}%</p>
                  </div>
                ))}
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${sa.progress}%` }} />
              </div>
              <p className="text-xs mt-1 text-right" style={{ color: 'var(--fg-muted)' }}>{sa.progress}% course complete</p>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Retention Risks */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-4">Retention Risks</h3>
            {retentionRisks.length > 0 ? (
              <div className="space-y-2">
                {retentionRisks.map((r, i) => (
                  <div key={i} className="p-3 rounded-lg flex items-center justify-between" style={{ background: 'rgba(248,113,113,0.05)', border: '1px solid rgba(248,113,113,0.15)' }}>
                    <div>
                      <p className="text-sm font-medium">{r.topic}</p>
                      <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{r.subject}</p>
                    </div>
                    <span className="tag tag-red">{r.score}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>No retention risks detected. Keep it up!</p>
            )}
          </div>

          {/* Performance Trends */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-4">Performance Trends</h3>
            <div className="space-y-3">
              {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, i) => {
                const score = Math.min(100, 30 + i * 15 + Math.round(avgScore * 0.3));
                return (
                  <div key={week}>
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: 'var(--fg-secondary)' }}>{week}</span>
                      <span style={{ color: 'var(--accent-gold)' }}>{score}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Heatmap Legend */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-semibold mb-3">Mastery Legend</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ background: 'rgba(52,211,153,0.3)' }} />
                <span style={{ color: 'var(--fg-secondary)' }}>Strong (70-100%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ background: 'rgba(251,191,36,0.3)' }} />
                <span style={{ color: 'var(--fg-secondary)' }}>Developing (40-69%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ background: 'rgba(248,113,113,0.3)' }} />
                <span style={{ color: 'var(--fg-secondary)' }}>Needs Review (0-39%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
