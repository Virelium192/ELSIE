'use client';
import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  const id = setInterval(callback, 60000);
  return () => clearInterval(id);
}

function getSnapshot() {
  return Date.now();
}

export default function DaysRemaining({ examDate }: { examDate: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const days = Math.max(0, Math.ceil((new Date(examDate).getTime() - now) / (1000 * 60 * 60 * 24)));
  return <>{days}</>;
}
