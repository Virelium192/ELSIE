'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/courses', label: 'My Courses', icon: '📚' },
  { href: '/exam', label: 'Exam Prep', icon: '📝' },
  { href: '/tutor', label: 'AI Tutor', icon: '🤖' },
  { href: '/analytics', label: 'Analytics', icon: '📈' },
  { href: '/flashcards', label: 'Flashcards', icon: '🃏' },
  { href: '/planner', label: 'Study Planner', icon: '📅' },
  { href: '/switch-subject', label: 'Switch Subject', icon: '🔄' },
  { href: '/focus', label: 'Focus Mode', icon: '🎯' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { state } = useApp();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 glass border-r border-[var(--glass-border)] z-50 flex flex-col">
      <div className="p-6 border-b border-[var(--glass-border)]">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center text-xl font-bold" style={{ color: 'var(--accent-gold)' }}>E</div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: 'var(--accent-gold)' }}>ELSIE</h1>
            <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>AI Learning Platform</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-link ${pathname === item.href || pathname?.startsWith(item.href + '/') ? 'active' : ''}`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {state.user && (
        <div className="p-4 border-t border-[var(--glass-border)]">
          <div className="glass-card p-3 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-gold)] to-[var(--accent-warm)] flex items-center justify-center text-sm font-bold text-black">
                {state.user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium">{state.user.name}</p>
                <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>{state.user.curriculum} - {state.user.grade}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--fg-secondary)' }}>
              <span>🔥 {state.user.streak} days</span>
              <span>⭐ {state.user.xp} XP</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
