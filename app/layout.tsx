import React from 'react';
import './globals.css'; // Ensure your Tailwind styles are imported here

export const metadata = {
  title: 'My Project',
  description: 'Built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}