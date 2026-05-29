const pains = [
  {
    icon: '😩',
    title: 'Hours wasted on job boards',
    description: 'You open LinkedIn, Indeed, Upwork — scroll for an hour — and find three jobs that might be relevant. Maybe.',
  },
  {
    icon: '📄',
    title: 'Generic CVs get ignored',
    description: 'Sending the same CV to every job is why you get no responses. Tailoring takes an hour per application.',
  },
  {
    icon: '🤷',
    title: 'No idea where your applications stand',
    description: 'Did you follow up on that company from two weeks ago? Did they ever reply? You have no idea.',
  },
  {
    icon: '📧',
    title: 'Recruiter emails get buried',
    description: 'A recruiter replied three days ago but it got lost in your inbox. The opportunity is gone.',
  },
];

export default function Problem() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Job hunting is broken
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            The average job search takes 5 months and hundreds of hours.
            Most of that time is wasted on tasks AI should be doing for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pains.map((pain, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="text-3xl mb-3">{pain.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{pain.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{pain.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}