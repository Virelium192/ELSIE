'use client';
import { useApp } from '@/context/AppContext';
import { useState, useEffect, useCallback } from 'react';

export default function FocusPage() {
  const { state, dispatch } = useApp();
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [duration, setDuration] = useState(25);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [isBreak, setIsBreak] = useState(false);

  const handleComplete = useCallback(() => {
    if (!isBreak) {
      setSessionsCompleted(s => s + 1);
      dispatch({ type: 'ADD_XP', payload: 30 });
      setIsBreak(true);
      setTimeLeft(5 * 60);
    } else {
      setIsBreak(false);
      setTimeLeft(duration * 60);
      setIsActive(false);
    }
  }, [isBreak, duration, dispatch]);

  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setTimeout(() => handleComplete(), 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, handleComplete]);

  if (!state.user) return null;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = isBreak ? ((5 * 60 - timeLeft) / (5 * 60)) * 100 : ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">{isBreak ? 'Break Time' : 'Focus Mode'}</h1>
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
            {isBreak ? 'Take a short break. You\'ve earned it!' : 'Minimize distractions. Maximize learning.'}
          </p>
        </div>

        {/* Timer Display */}
        <div className="glass-card p-12 rounded-3xl mb-8">
          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
              <circle cx="50" cy="50" r="45" fill="none"
                stroke={isBreak ? 'var(--accent-green)' : 'var(--accent-gold)'}
                strokeWidth="3" strokeLinecap="round" strokeDasharray={`${progress * 2.83} 283`}
                style={{ transition: 'stroke-dasharray 1s ease' }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-6xl font-bold font-mono" style={{ color: isBreak ? 'var(--accent-green)' : 'var(--accent-gold)' }}>
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </p>
              <p className="text-sm mt-2" style={{ color: 'var(--fg-muted)' }}>{isBreak ? 'Break' : 'Focus'}</p>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button className={isActive ? 'btn-secondary' : 'btn-primary'} onClick={() => setIsActive(!isActive)}>
              {isActive ? 'Pause' : 'Start'}
            </button>
            <button className="btn-secondary" onClick={() => { setIsActive(false); setTimeLeft(duration * 60); setIsBreak(false); }}>
              Reset
            </button>
          </div>
        </div>

        {/* Duration Selector */}
        {!isActive && !isBreak && (
          <div className="glass-card p-6 rounded-2xl mb-6">
            <p className="text-sm mb-3" style={{ color: 'var(--fg-secondary)' }}>Session Duration</p>
            <div className="flex justify-center gap-3">
              {[15, 25, 45, 60].map(d => (
                <button key={d} className="px-6 py-3 rounded-xl font-semibold transition-all"
                  style={{
                    background: duration === d ? 'rgba(201,169,98,0.15)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${duration === d ? 'rgba(201,169,98,0.3)' : 'var(--glass-border)'}`,
                    color: duration === d ? 'var(--accent-gold)' : 'var(--fg-secondary)',
                  }}
                  onClick={() => { setDuration(d); setTimeLeft(d * 60); }}>
                  {d}m
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <p className="text-2xl font-bold" style={{ color: 'var(--accent-gold)' }}>{sessionsCompleted}</p>
            <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Sessions Today</p>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <p className="text-2xl font-bold" style={{ color: 'var(--accent-green)' }}>{sessionsCompleted * duration}m</p>
            <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>Total Focus Time</p>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <p className="text-2xl font-bold" style={{ color: 'var(--accent-blue)' }}>{sessionsCompleted * 30}</p>
            <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>XP Earned</p>
          </div>
        </div>
      </div>
    </div>
  );
}
