'use client';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import Sidebar from './Sidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useApp();
  const isOnboarding = pathname === '/' || pathname === '/onboarding';
  const showSidebar = state.isOnboarded && !isOnboarding;

  return (
    <>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="grid-bg" />
      {showSidebar && <Sidebar />}
      <main className={showSidebar ? 'ml-64' : ''}>
        {children}
      </main>
    </>
  );
}
