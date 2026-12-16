'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projects, type ProjectCategory } from '@/lib/projects';

const filters: ('All' | ProjectCategory)[] = ['All', 'AI & Data', 'Full-Stack', 'Frontend'];

export default function ProjectsBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const shown = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return <>
    <div className="chips project-filters" role="group" aria-label="Filter projects">
      {filters.map(f => <button key={f} type="button" className={`chip ${f === filter ? 'on' : ''}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>
        {f} <small>{f === 'All' ? projects.length : projects.filter(p => p.category === f).length}</small>
      </button>)}
    </div>
    <div className="project-grid">{shown.map(p => <ProjectCard key={p.slug} project={p}/>)}</div>
  </>;
}
