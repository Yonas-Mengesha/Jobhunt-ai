'use client';
import { useEffect }       from 'react';
import { useSidebarStore } from '@/lib/stores/sidebarStore';
import { useAuthStore }    from '@/lib/stores/authStore';
import Sidebar             from './Sidebar';
import TopBar              from './TopBar';

export default function PageShell({ children, topBarRight }) {
  const { init, loading } = useAuthStore();

  useEffect(() => { init(); }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex gap-1.5">
          {[0,1,2].map(i => (
            <div key={i}
              className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <TopBar right={topBarRight} />
      <main className="pt-14">
        {children}
      </main>
    </div>
  );
}