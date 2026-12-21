import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactCTA from '@/components/ContactCTA';
import ProjectCard from '@/components/ProjectCard';
import ProjectsBrowser from '@/components/ProjectsBrowser';
import { projects, notebooks } from '@/lib/projects';
import { GITHUB } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore Muhammad Usman’s AI assistants, machine learning studies and web apps. Search by technology, try live demos and browse the source code.'
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero variant="cube" title="Projects" text="Explore my web apps, AI assistants and data projects. Select a project for technical details and case studies.">
        <div className="actions">
          <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer"><Github /> GitHub profile <ArrowUpRight /></a>
          <a className="text-link" href="#notebooks">Data studies <ArrowDown /></a>
        </div>
      </PageHero>
      <section className="wrap section catalogue" id="work" aria-label="Project library">
        <h2 className="sr-only">Project library</h2>
        <Suspense fallback={<div className="project-grid">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}</div>}>
          <ProjectsBrowser />
        </Suspense>
      </section>

      <section className="band" id="notebooks">
        <div className="wrap section">
          <div className="heading"><h2>Data &amp; ML studies</h2></div>
          <div className="notebook-groups">
            {notebooks.map(group => (
              <div key={group.group} className="notebook-group">
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map(item => (
                    <li key={item.title}>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        <span><strong>{item.title}</strong>{item.text}</span><ArrowUpRight size={17} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
