import Hero     from '@/components/landing/Hero';
import Problem  from '@/components/landing/Problem';
import Features from '@/components/landing/Features';
import Pricing  from '@/components/landing/Pricing';
import FAQ      from '@/components/landing/FAQ';
import Chatbot  from '@/components/landing/Chatbot';
import Link     from 'next/link';

export default function LandingPage() {
  return (
    <main>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">JH</span>
            </div>
            <span className="font-semibold text-gray-900">JobHunt AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#features" className="text-sm text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
              Pricing
            </Link>
            <Link href="/login" className="text-sm text-gray-700 hover:text-gray-900 transition-colors">
              Log in
            </Link>
            <Link href="/signup"
              className="text-sm px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium">
              Start free trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Page sections */}
      <div className="pt-16">
        <Hero />
        <Problem />
        <Features />
        <Pricing />
        <FAQ />
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">JH</span>
            </div>
            <span className="text-sm font-medium text-gray-700">JobHunt AI</span>
          </div>
          <p className="text-xs text-gray-400">© 2025 JobHunt AI. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-gray-400 hover:text-gray-600">Privacy</a>
            <a href="#" className="text-xs text-gray-400 hover:text-gray-600">Terms</a>
            <a href="mailto:support@jobhuntai.com" className="text-xs text-gray-400 hover:text-gray-600">Support</a>
          </div>
        </div>
      </footer>

      {/* Floating chatbot */}
      <Chatbot />
    </main>
  );
}