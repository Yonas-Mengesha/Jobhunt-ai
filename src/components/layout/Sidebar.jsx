'use client';
import Link                from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSidebarStore } from '@/lib/stores/sidebarStore';
import { useAuthStore }    from '@/lib/stores/authStore';

const navLinks = [
  { href: '/dashboard',    label: 'Dashboard',    icon: '📊' },
  { href: '/jobs',         label: 'Find jobs',    icon: '🔍' },
  { href: '/applications', label: 'Applications', icon: '📋' },
  { href: '/cv',           label: 'My CVs',       icon: '📄' },
  { href: '/emails',       label: 'Emails',       icon: '📬' },
  { href: '/interview',    label: 'Interview prep',icon: '🎤' },
  { href: '/profile',      label: 'My profile',   icon: '👤' },
  { href: '/settings',     label: 'Settings',     icon: '⚙️' },
];

export default function Sidebar() {
  const { open, toggle }  = useSidebarStore();
  const { user, logout }  = useAuthStore();
  const pathname          = usePathname();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-black/20 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggle}
      />

      {/* Sidebar panel */}
      <aside className={`
        fixed top-0 left-0 h-screen w-56 z-40
        bg-white border-r border-gray-100
        flex flex-col
        transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>

        {/* Header */}
        <div className="h-14 flex items-center px-3 border-b border-gray-100 gap-2">
          <button
            onClick={toggle}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="3"    width="14" height="1.5" rx="0.75" fill="#6B7280"/>
              <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="#6B7280"/>
              <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="#6B7280"/>
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              JH
            </div>
            <span className="font-semibold text-gray-900 text-sm">JobHunt AI</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
          {navLinks.map(link => {
            const active = pathname === link.href ||
              (link.href !== '/dashboard' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                  ${active
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <span className="text-base w-5">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          {user && (
            <>
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-400 mb-3 truncate">{user.email}</p>
            </>
          )}
          <button
            onClick={logout}
            className="text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}