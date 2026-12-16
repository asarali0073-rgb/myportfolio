import type { Metadata } from 'next';
import { DM_Mono, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import CursorGlow from '@/components/CursorGlow';
import { SITE_URL } from '@/lib/site';

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Muhammad Usman — AI & Full-Stack Developer · ASAR.', template: '%s · ASAR.' },
  description: 'The digital universe of Muhammad Usman — Software Engineering undergraduate and freelancer working on AI, machine learning, LLMs, data science and full-stack development.',
  keywords: ['ASAR', 'Muhammad Usman', 'AI Engineer', 'Machine Learning', 'Generative AI', 'RAG', 'Full-Stack Developer', 'Python', 'Freelancer'],
  openGraph: { title: 'Muhammad Usman — AI & Full-Stack Developer', description: 'AI tools, machine learning and full-stack web projects by Muhammad Usman.', type: 'website', siteName: 'ASAR.' },
  twitter: { card: 'summary_large_image' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${mono.variable}`}><body>
    <ScrollProgress />
    <CursorGlow />
    <Navbar />
    {children}
    <Footer />
  </body></html>;
}
