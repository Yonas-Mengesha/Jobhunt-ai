import Link from 'next/link';

const included = [
  'Unlimited job searches',
  'Search Upwork, LinkedIn, Glassdoor, Ziprecruiter',
  'AI job match analysis',
  'Tailored CV generation',
  'Cover letter generation',
  'Application kanban tracker',
  'Gmail monitoring and auto-status updates',
  'AI email drafting',
  'Interview preparation',
  'Salary intelligence',
  'Follow-up reminders',
  '7-day free trial',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-gray-50">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Simple, honest pricing
        </h2>
        <p className="text-gray-500 mb-10">
          One plan. Everything included. Cancel anytime.
        </p>

        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-6">
            <span className="text-5xl font-bold text-gray-900">$19</span>
            <span className="text-gray-500 ml-1">/ month</span>
          </div>

          <ul className="text-left space-y-3 mb-8">
            {included.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
                  <circle cx="8" cy="8" r="7" fill="#EEF2FF"/>
                  <path d="M5 8l2 2 4-4" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <Link href="/signup"
            className="block w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-center transition-colors">
            Start 7-day free trial
          </Link>
          <p className="text-xs text-gray-400 mt-3">No credit card required to start</p>
        </div>
      </div>
    </section>
  );
}