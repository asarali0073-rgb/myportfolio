import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Download, FolderGit2, Github, Linkedin, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { CV_URL, DS_PORTFOLIO, GITHUB, LINKEDIN, PHONE_DISPLAY, PHONE_TEL, PHONE_WA } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact', description: 'Reach Muhammad Usman by phone, WhatsApp or LinkedIn to discuss a freelance project or collaboration.'
};

const channels = [
  { icon: MessageCircle, title: 'WhatsApp', description: 'Start a conversation', url: PHONE_WA },
  { icon: Phone, title: 'Phone', description: PHONE_DISPLAY, url: PHONE_TEL },
  { icon: Linkedin, title: 'LinkedIn', description: 'Muhammad Usman', url: LINKEDIN },
  { icon: Github, title: 'GitHub', description: 'asarali0073-rgb', url: GITHUB },
  { icon: FolderGit2, title: 'Data science', description: 'Browse notebooks on GitHub', url: DS_PORTFOLIO },
  { icon: Download, title: 'Download CV', description: 'Skills, projects and education · PDF', url: CV_URL },
];

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero variant="rings" title="Get in touch" text="I’m available for remote freelance projects and collaborations. If you have a brief in mind, send me a few details.">
        <div className="actions">
          <Link className="button primary" href="/lets-talk">Start a project <ArrowUpRight size={17} /></Link>
          <span className="location"><MapPin size={17} /> Kotli, Pakistan</span>
        </div>
      </PageHero>
      <section aria-label="Contact details and profiles" className="wrap section catalogue channels">
        {channels.map(({ icon: Icon, title, description, url }) => (
          <a key={url} href={url} download={url === CV_URL} target={url.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
            <Icon /><span><strong>{title}</strong>{description}</span><ArrowUpRight size={18} />
          </a>
        ))}
      </section>
    </main>
  );
}
