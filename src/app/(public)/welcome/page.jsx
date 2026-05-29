'use client';
import { useEffect, useState } from 'react';
import { useRouter }           from 'next/navigation';
import axios                   from 'axios';

export default function WelcomePage() {
  const [status, setStatus] = useState('checking');
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await axios.get('/api/auth/me');

        if (data.hasActiveSubscription) {
          setStatus('redirecting');
          setTimeout(() => router.push('/dashboard'), 600);
        } else {
          setStatus('redirecting');
          setTimeout(() => router.push('/pricing'), 600);
        }
      } catch {
        setStatus('redirecting');
        setTimeout(() => router.push('/login'), 600);
      }
    };

    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center">
          <span className="text-white font-bold text-2xl">JH</span>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">JobHunt AI</h1>
          <p className="text-gray-400 text-sm">Your personal job hunting agent</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <span>
            {status === 'checking'    && 'Checking your session...'}
            {status === 'redirecting' && 'Taking you in...'}
          </span>
        </div>
      </div>
    </div>
  );
}