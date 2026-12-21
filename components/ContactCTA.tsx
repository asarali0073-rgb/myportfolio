import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PHONE_WA } from '@/lib/site';

export default function ContactCTA() {
  return (
    <section id="contact" className="contact-cta">
      <div className="wrap">
        <h2>Have a project in mind?</h2>
        <p>Tell me what you’re building and where you need a hand.</p>
        <div className="actions">
          <Link className="button primary" href="/lets-talk">Start a project <ArrowUpRight size={18} /></Link>
          <a className="button secondary" href={PHONE_WA} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
