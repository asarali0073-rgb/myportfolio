import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import Brand from './Brand';
import { navLinks } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Brand />
        <nav className="footer-links" aria-label="Footer navigation">
          {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/lets-talk">Let’s talk</Link>
        </nav>
        <a className="back-top" href="#top" aria-label="Back to top"><ArrowUp size={18} /></a>
        <small>© {new Date().getFullYear()} Muhammad Usman</small>
      </div>
    </footer>
  );
}
