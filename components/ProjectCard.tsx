import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import Reveal from '@/components/Reveal';
import type { Project } from '@/lib/projects';

export default function ProjectCard({ project: p }: { project: Project }) {
  return <Reveal className="project-card">
    <div className="project-shot"><Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 90vw, 40vw"/></div>
    <div className="project-body">
      <span className="project-kind">{p.kind}</span>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
      <div className="tag-list">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
      <div className="project-links">
        {p.demo && <a className="button button-primary" href={p.demo} target="_blank" rel="noreferrer" aria-label={`Open the live demo of ${p.title}`}>Live demo <ArrowUpRight size={15}/></a>}
        <a className="button button-ghost" href={p.repo} target="_blank" rel="noreferrer" aria-label={`View the code of ${p.title} on GitHub`}><Github size={15}/> View code</a>
      </div>
    </div>
  </Reveal>;
}
