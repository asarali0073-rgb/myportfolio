import Image from 'next/image';
import Link from 'next/link';
import { Instrument_Serif } from 'next/font/google';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MessageCircle } from 'lucide-react';
import { CV_URL, GITHUB, LINKEDIN, PHONE_WA } from '@/lib/site';
import NightSky from './NightSky';
import styles from './motion.module.css';

const display = Instrument_Serif({ weight: '400', style: 'italic', subsets: ['latin'] });

const profiles = [
  { name: 'GitHub', href: GITHUB, icon: Github },
  { name: 'LinkedIn', href: LINKEDIN, icon: Linkedin },
  { name: 'WhatsApp', href: PHONE_WA, icon: MessageCircle },
];

export default function MotionHero() {
  return (
    <section className={styles.hero} aria-labelledby="intro">
      <picture className={styles.landscape}>
        <source media="(max-aspect-ratio: 4/5)" srcSet="/images/horizon-mobile.webp" />
        <source media="(min-aspect-ratio: 19/10)" srcSet="/images/horizon-wide.webp" />
        <Image src="/images/horizon.webp" alt="" unoptimized fetchPriority="high" loading="eager" fill />
      </picture>
      <div className={styles.intro}>
        <p className={styles.status}>Available for freelance work</p>
        <h1 id="intro">Muhammad <em className={display.className}>Usman</em></h1>
        <p className={styles.role}>AI Engineer &amp; Full-Stack Developer</p>
        <div className={styles.actions}>
          <Link className="button primary" href="/projects">View projects <ArrowUpRight /></Link>
          <a className="button secondary" href={CV_URL} download>Download CV <Download /></a>
        </div>
      </div>
      <div className={styles.profiles} role="group" aria-label="Social profiles">
        {profiles.map(({ name, href, icon: Icon }) => (
          <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}>
            <Icon />
          </a>
        ))}
      </div>
      <a className={styles.scroll} href="#projects" aria-label="Scroll to selected work">
        <ArrowDown size={19} />
      </a>
      <NightSky />
    </section>
  );
}
