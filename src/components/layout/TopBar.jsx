'use client';
import { useState }          from 'react';
import { useSidebarStore }   from '@/lib/stores/sidebarStore';
import { useAuthStore }      from '@/lib/stores/authStore';

export default function TopBar({ right }) {
  const { open, toggle }    = useSidebarStore();
  const { user, logout }    = useAuthStore();
  const [hovering, setHovering] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 h-14 z-50 flex items-center px-3 gap-3 bg-white border-b border-gray-100">
      <button
        onClick={toggle}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
          {hovering ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="2.5"  width="12" height="1.4" rx="0.7" fill="#4F46E5"/>
              <rect x="1" y="6.3"  width="12" height="1.4" rx="0.7" fill="#4F46E5"/>
              <rect x="1" y="10.1" width="12" height="1.4" rx="0.7" fill="#4F46E5"/>
            </svg>
          ) : (
            <span className="text-indigo-700 font-bold text-xs">JH</span>
          )}
        </div>
        <span className="font-semibold text-gray-900 text-sm">JobHunt AI</span>
      </button>

      <div className="ml-auto flex items-center gap-3">
        {right}
        {user && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium text-xs">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-700 hidden sm:block">{user.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}