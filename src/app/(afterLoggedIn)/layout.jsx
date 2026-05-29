'use client';
import { useEffect }    from 'react';
import { useRouter }    from 'next/navigation';
import { useAuthStore } from '@/lib/stores/authStore';
import PageShell        from '@/components/layout/PageShell';

export default function AppLayout({ children }) {
  const { user, loading, hasSubscription, init } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    init();
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login');
        return;
      }
      if (!hasSubscription()) {
        router.push('/pricing');
      }
    }
  }, [user, loading]);

  return (
    <PageShell>
      {children}
    </PageShell>
  );
}