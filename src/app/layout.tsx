import type { Metadata } from 'next';
import { Inter as FontSans } from 'next/font/google';
// import { SpeedInsights } from '@vercel/speed-insights/next';
import '@/styles/globals.css';
import { cn } from '@/lib/utils';
import Provider from '@/providers';
import { BaseLayout } from '@/components/layouts';

const fontSans = FontSans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    template: '%s - Dashboard Operational',
    default: 'Dashboard Operational',
  },
  description: 'Cazh Dashboard Admin',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable,
        )}
      >
        <Provider>
          <BaseLayout>{children}</BaseLayout>
        </Provider>
        {/* <SpeedInsights /> */}
      </body>
    </html>
  );
}
