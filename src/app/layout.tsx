import type { Metadata } from 'next';
import '@/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Jyoti Jha · COSMIC SIGNAL — Data Science, AI & Software Portfolio',
  description:
    'Personal portfolio of Jyoti Jha — B.E. CSE (Data Science) student, AI Intern at The Entrepreneurship Network, and aspiring Data Analyst building with Python, SQL, Power BI, React, and FastAPI.',
  keywords: [
    'Jyoti Jha',
    'Data Science Portfolio',
    'Aspiring Data Analyst',
    'AI Intern',
    'Python',
    'SQL',
    'Power BI',
    'Next.js Portfolio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
