import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ProjectsBrowser from '@/components/ProjectsBrowser';
import { notebooks } from '@/lib/projects';
import { GITHUB } from '@/lib/site';

export const metadata: Metadata = { title: 'Projects', description: 'Projects by Muhammad Usman: AI assistants, machine learning, microservices, e-commerce and interactive websites, with live demos and source code.' };

export default function ProjectsPage() {
  return <main>
    <PageHero variant="cube" eyebrow="PROJECTS · SELECTED WORK" title={<>Ideas, turned into<br/><span>working software.</span></>} text="AI tools, machine-learning studies, full-stack platforms and interactive websites. Every project links to its source code, and several can be tried live.">
      <div className="hero-actions"><a className="button button-primary" href="#work">Browse projects <ArrowDown size={16}/></a><a className="button button-ghost" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16}/> GitHub profile</a></div>
    </PageHero>

    <section className="section-pad" id="work">
      <Reveal className="section-heading"><div><span className="section-index">THE WORK</span><h2>What I&apos;ve<br/><em>been building.</em></h2></div><p>Filter by area, open a live demo, or read the code to see how each one is put together.</p></Reveal>
      <ProjectsBrowser />
    </section>

    <section className="technology section-pad" id="notebooks">
      <Reveal className="section-heading"><div><span className="section-index">NOTEBOOKS</span><h2>Data studies,<br/><em>one by one.</em></h2></div><p>The individual projects inside my internship and data science collections. Each opens its folder on GitHub.</p></Reveal>
      <div className="notebook-groups">{notebooks.map(g => <Reveal key={g.group} className="notebook-group"><h3>{g.group}</h3>
        <ul>{g.items.map(n => <li key={n.title}><a href={n.href} target="_blank" rel="noreferrer"><span><strong>{n.title}</strong>{n.text}</span><ArrowUpRight size={16}/></a></li>)}</ul>
      </Reveal>)}</div>
    </section>

    <section className="contact section-pad">
      <Reveal className="contact-inner"><div className="contact-glow" aria-hidden="true"/><h2>Need something<br/><em>like this?</em></h2><p>I&apos;m a freelancer open to new projects. Tell me what you want to build and we can work out the plan together.</p>
        <div className="contact-actions"><Link className="button button-primary" href="/lets-talk">Let&apos;s talk <ArrowUpRight size={16}/></Link></div></Reveal>
    </section>
  </main>;
}
