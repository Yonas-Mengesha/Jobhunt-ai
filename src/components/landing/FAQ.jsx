'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'Do I need a credit card to start?',
    a: 'No. Your 7-day free trial starts the moment you sign up. We only ask for payment details when your trial ends.',
  },
  {
    q: 'Which job boards does it search?',
    a: 'Upwork, LinkedIn, Glassdoor, Ziprecruiter, and Indeed. You can also paste any job URL directly for analysis.',
  },
  {
    q: 'How does the CV generation work?',
    a: 'You build a master profile once — skills, experience, projects. For each job you apply to, the AI generates a new CV that emphasizes your most relevant experience for that specific role.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Your profile, applications, and CVs are private to your account and never shared or sold.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your account settings with one click. No cancellation fees, no questions asked.',
  },
  {
    q: 'Does the Gmail integration read all my emails?',
    a: 'No. It only reads emails related to your tracked job applications — threads where you emailed a company or a recruiter contacted you.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Common questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900 text-sm">{faq.q}</span>
                <svg
                  width="16" height="16" viewBox="0 0 16 16" fill="none"
                  className={`flex-shrink-0 ml-4 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                >
                  <path d="M4 6l4 4 4-4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100">
                  <div className="pt-3">{faq.a}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}