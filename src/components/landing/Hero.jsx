import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-white pt-20 pb-24 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-indigo-700 text-sm font-medium">AI-powered job hunting</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Stop spending hours on
          <span className="text-indigo-600"> job applications.</span>
          <br />Let AI do the work.
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          JobHunt AI finds relevant jobs, scores them against your profile, generates
          tailored CVs, and tracks your applications — automatically.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/signup"
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-lg transition-colors shadow-lg shadow-indigo-200">
            Start free trial — 7 days free
          </Link>
          <Link href="#features"
            className="px-8 py-3.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-medium text-lg transition-colors">
            See how it works
          </Link>
        </div>

        <p className="text-sm text-gray-400 mt-4">No credit card required · Cancel anytime</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16 pt-10 border-t border-gray-100">
          {[
            { value: '10x',    label: 'faster job search'    },
            { value: '3 min',  label: 'to generate a CV'     },
            { value: '100%',   label: 'tailored applications' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}