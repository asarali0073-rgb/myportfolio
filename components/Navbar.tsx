'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/site';
import Brand from './Brand';

export default function Navbar({ liveDemoCount }: { liveDemoCount: number }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 801px)');
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        {pathname === '/' ? (
          <Link className="motion-brand" href="/" aria-label="ASAR home" onClick={close}>
            <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
              <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <path fill="currentColor" d="M20 4 22.1 14.9 31.3 8.7 25.1 17.9 36 20 25.1 22.1 31.3 31.3 22.1 25.1 20 36 17.9 25.1 8.7 31.3 14.9 22.1 4 20 14.9 17.9 8.7 8.7 17.9 14.9Z" />
            </svg>
            <span>ASAR<small>Developer portfolio</small></span>
          </Link>
        ) : <Brand onClick={close} />}
        <button className="menu-toggle" ref={toggle} type="button" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navLinks.map(([label, href]) => {
            const current = pathname === href || (href !== '/' && pathname.startsWith(href + '/'));
            return (
              <Link key={href} href={href} onClick={close}
                aria-current={current ? pathname === href ? 'page' : 'location' : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        {pathname === '/' ? (
          <Link className="demo-count" href="/projects?demo=1" onClick={close}
            aria-label={`View ${liveDemoCount} live demos`}>
            Live demos <span>{String(liveDemoCount).padStart(2, '0')}</span>
          </Link>
        ) : (
          <Link className="nav-contact" href="/lets-talk" onClick={close}>
            Let’s talk <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </header>
  );
}
