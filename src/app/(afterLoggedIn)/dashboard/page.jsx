'use client';
import { useAuthStore } from '@/lib/stores/authStore';

export default function DashboardPage() {
  const { user, subscription } = useAuthStore();

  const trialDaysLeft = subscription?.trialEndsAt
    ? Math.max(0, Math.ceil(
        (new Date(subscription.trialEndsAt) - new Date()) / (1000 * 60 * 60 * 24)
      ))
    : 0;

  return (
    <div className="p-8">

      {/* Trial banner */}
      {subscription?.status === 'trialing' && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-indigo-600 text-sm font-medium">
              {trialDaysLeft} days left in your free trial
            </span>
            <span className="text-indigo-400 text-sm">·</span>
            <span className="text-indigo-500 text-sm">No credit card required yet</span>
          </div>
          <a href="/settings" className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">
            Upgrade now
          </a>
        </div>
      )}

      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 text-sm">
          Your job hunting agent is ready. Start by building your profile or searching for jobs.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { href: '/profile',  icon: '👤', title: 'Build your profile',  desc: 'Add skills, experience, and preferences',    color: 'bg-indigo-50 border-indigo-200' },
          { href: '/jobs',     icon: '🔍', title: 'Find jobs',           desc: 'Search Upwork, LinkedIn, and more',           color: 'bg-blue-50 border-blue-200'     },
          { href: '/applications', icon: '📋', title: 'Track applications', desc: 'See where your applications stand',        color: 'bg-green-50 border-green-200'   },
        ].map((action, i) => (
          <a key={i} href={action.href}
            className={`block p-5 rounded-2xl border transition-all hover:shadow-sm ${action.color}`}>
            <div className="text-2xl mb-3">{action.icon}</div>
            <div className="font-medium text-gray-900 text-sm mb-1">{action.title}</div>
            <div className="text-xs text-gray-500">{action.desc}</div>
          </a>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Jobs found',       value: '0' },
          { label: 'Applications',     value: '0' },
          { label: 'Interviews',       value: '0' },
          { label: 'CVs generated',    value: '0' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200 p-4">
            <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}