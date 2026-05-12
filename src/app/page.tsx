'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function Home() {
  const router = useRouter();
  const { state } = useApp();

  useEffect(() => {
    if (state.isOnboarded) {
      router.push('/dashboard');
    }
  }, [state.isOnboarded, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center animate-fade-in">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto rounded-2xl glass-gold flex items-center justify-center text-4xl font-bold mb-6" style={{ color: 'var(--accent-gold)' }}>E</div>
          <h1 className="text-6xl font-bold mb-4" style={{ background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-warm))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ELSIE
          </h1>
          <p className="text-xl mb-2" style={{ color: 'var(--fg-secondary)' }}>AI-Powered Learning Revolution</p>
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>Master any subject with personalized, curriculum-aligned learning journeys</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: 'IB', desc: 'International Baccalaureate' },
            { label: 'Cambridge', desc: 'A Level & IGCSE' },
            { label: 'CBC', desc: 'Competency-Based' },
          ].map((c) => (
            <div key={c.label} className="glass-card p-4 rounded-xl">
              <p className="font-semibold" style={{ color: 'var(--accent-gold)' }}>{c.label}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--fg-muted)' }}>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-10 text-sm">
          {[
            { icon: '🧠', label: 'AI Course Generator' },
            { icon: '📝', label: '200+ Exam Questions' },
            { icon: '🤖', label: '24/7 AI Tutor' },
            { icon: '📊', label: 'Smart Analytics' },
          ].map((f) => (
            <div key={f.label} className="glass-card p-3 rounded-xl text-center">
              <span className="text-2xl">{f.icon}</span>
              <p className="mt-2 text-xs" style={{ color: 'var(--fg-secondary)' }}>{f.label}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.push('/onboarding')}
          className="btn-primary text-lg px-10 py-4"
        >
          Start Learning Journey
        </button>
        <p className="mt-4 text-xs" style={{ color: 'var(--fg-muted)' }}>Free to use. No credit card required.</p>
      </div>
    </div>
  );
}
