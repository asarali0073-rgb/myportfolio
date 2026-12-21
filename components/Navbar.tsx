'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/site';
import Brand from './Brand';

export default function Navbar() {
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
        <Brand onClick={close} />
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
        <Link className="nav-contact" href="/lets-talk" onClick={close}>
          Let’s talk <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
