import './globals.css';

export const metadata = {
  title:       'JobHunt AI — Your Personal Job Hunting Agent',
  description: 'Find jobs, analyze fit, generate tailored CVs, and track applications — all powered by AI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
