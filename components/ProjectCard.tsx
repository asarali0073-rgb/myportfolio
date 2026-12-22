'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import type { Project } from '@/lib/projects';

function ProjectLinks({ project: p }: { project: Project }) {
  return (
    <div className="project-links">
      <a href={p.repo} target="_blank" rel="noreferrer" aria-label={'View code for ' + p.title}>
        <Github size={16} /> View code
      </a>
      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={'Live demo of ' + p.title}>
        Live demo <ArrowUpRight size={16} />
      </a>}
    </div>
  );
}

export default function ProjectCard({ project: p, compact = false }: { project: Project; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article className="project-card">
      <div className="project-shot">
        <Image src={p.image} alt={p.alt} fill
          sizes={compact ? '(max-width: 700px) 90vw, (max-width: 1410px) 44vw, 590px' : '(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 395px'} />
      </div>
      <div className="project-body">
        {!compact && <span className="label">{p.category}</span>}
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {p.title}<ArrowUpRight size={20} />
          </button>
        </h3>
        {compact ? <p>{p.kind}</p> : (
          <>
            <p>{p.text}</p>
            <div className="tags">{p.stack.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div>
            <ProjectLinks project={p} />
          </>
        )}
      </div>
      <dialog ref={dialog} className="project-detail" aria-labelledby={p.slug + '-title'}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button className="close" type="button" aria-label="Close project" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
          <span className="label">{p.kind}</span>
          <h2 id={p.slug + '-title'}>{p.title}</h2>
          <p>{p.text}</p>
          <ul>{p.points.map(point => <li key={point}>{point}</li>)}</ul>
          <div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
          {p.article && <Link href={'/blog/' + p.article} className="text-link" onClick={() => dialog.current?.close()}>
            Read the case study <ArrowRight />
          </Link>}
          <ProjectLinks project={p} />
        </div>
      </dialog>
    </article>
  );
}
