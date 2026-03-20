import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export const metadata: Metadata = {
  title: 'Skillinfy Store | Mini E-Commerce',
  description: 'Premium mini e-commerce platform built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              let theme = localStorage.getItem('theme-storage');
              if (theme) {
                theme = JSON.parse(theme).state.theme;
                document.documentElement.setAttribute('data-theme', theme);
              }
            } catch (e) {}
          `
        }} />
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
