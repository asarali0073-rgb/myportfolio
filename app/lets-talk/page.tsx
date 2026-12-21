import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Linkedin, Phone } from 'lucide-react';
import TalkForm from '@/components/TalkForm';
import { LINKEDIN, PHONE_DISPLAY, PHONE_TEL, WA_NUMBER } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Let’s talk',
  description: 'Discuss an AI assistant, machine learning project, data analysis or web application with Muhammad Usman.'
};

export default function LetsTalkPage() {
  return (
    <main className="wrap section talk" id="main">
      <div className="page-title">
        <div className="availability"><span /> Available for freelance work</div>
        <h1>Let’s talk<span>.</span></h1>
        <p className="lead">Tell me who will use your project and what you’d like them to do. We can work out the scope and timeline together.</p>
        <div className="talk-links">
          <a href={PHONE_TEL}><Phone size={17} /> {PHONE_DISPLAY}</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} /> Message on LinkedIn</a>
          <Link href="/contact">All contact options <ArrowRight size={17} /></Link>
        </div>
      </div>
      <TalkForm number={WA_NUMBER} />
    </main>
  );
}
