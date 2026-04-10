import type { Metadata } from 'next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';

import '@/app/globals.css';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { ThemeProvider } from '@/components/theme-provider';

export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL('https://mohamed-chaari.github.io'),
    title: 'Mohamed Chaari — Data Engineer & Cloud Architect',
    description:
      'Senior Data Engineer and Cloud Architect focused on reliable backend systems, scalable pipelines, and operational simplicity.',
    openGraph: {
      title: 'Mohamed Chaari — Data Engineer & Cloud Architect',
      description:
        'Senior Data Engineer and Cloud Architect focused on reliable backend systems, scalable pipelines, and operational simplicity.',
      images: ['/og-image.png']
    }
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
