const features = [
  {
    icon: '🔍',
    title: 'Smart job search',
    description: 'Tell it where to look and what you want. It searches Upwork, LinkedIn, Glassdoor, and more — returning only relevant results with a match score.',
    color: 'bg-blue-50 border-blue-100',
  },
  {
    icon: '🎯',
    title: 'Profile vs job analysis',
    description: 'For every job, see exactly what you have, what you are missing, and how critical each gap is. Know before you apply.',
    color: 'bg-indigo-50 border-indigo-100',
  },
  {
    icon: '📝',
    title: 'Tailored CV in 3 minutes',
    description: 'AI generates a CV that highlights your most relevant experience for each specific job. Not a generic template — a targeted document.',
    color: 'bg-purple-50 border-purple-100',
  },
  {
    icon: '📊',
    title: 'Application tracker',
    description: 'A visual kanban board showing every application — applied, phone screen, interview, offer, rejected. Always know where you stand.',
    color: 'bg-green-50 border-green-100',
  },
  {
    icon: '📬',
    title: 'Email monitoring',
    description: 'Connects to your Gmail. Detects recruiter replies, updates application status automatically, and drafts responses for your approval.',
    color: 'bg-amber-50 border-amber-100',
  },
  {
    icon: '🎤',
    title: 'Interview preparation',
    description: 'Generates likely interview questions based on the job description and your background. Practice before the real thing.',
    color: 'bg-rose-50 border-rose-100',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything your job search needs
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            From finding the right jobs to landing the offer — one tool handles the entire process.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`rounded-2xl border p-6 ${f.color}`}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}