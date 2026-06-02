import type { Metadata } from 'next';
import './globals.css';
import NavHeader from '@/components/ui/nav-header';
import { ThemeProvider } from 'next-themes';

export const metadata: Metadata = {
  title: 'Revaan Interiors – Crafting Elegant Living Spaces',
  description: 'Revaan Interiors is a Pune-based interior design studio specializing in residential and commercial interiors. Book a free consultation today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <NavHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

