import type { Metadata } from 'next';
import { DM_Mono, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import { SITE_URL } from '@/lib/site';
import { liveDemoCount } from '@/lib/projects';

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Muhammad Usman — AI & Full-Stack Developer · ASAR.', template: '%s · ASAR.' },
  description: 'Explore Muhammad Usman’s AI assistants, machine learning projects and full-stack web applications. Based in Kotli, Pakistan and available for freelance projects.',
  keywords: ['ASAR', 'Muhammad Usman', 'AI Engineer', 'Machine Learning', 'Generative AI', 'RAG', 'Full-Stack Developer', 'Python', 'Freelancer'],
  openGraph: { title: 'Muhammad Usman — AI & Full-Stack Developer', description: 'AI tools, machine learning and full-stack web projects by Muhammad Usman.', type: 'website', siteName: 'ASAR.' },
  twitter: { card: 'summary_large_image' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${mono.variable}`}><body id="top">
    <a className="skip" href="#main">Skip to content</a>
    <ScrollProgress />
    <Navbar liveDemoCount={liveDemoCount} />
    {children}
    <Footer />
  </body></html>;
}
