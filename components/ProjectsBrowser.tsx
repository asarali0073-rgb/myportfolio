'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Globe2, Search } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects, type ProjectCategory } from '@/lib/projects';

const filters: ('All' | ProjectCategory)[] = ['All', 'AI & Data', 'Full-Stack', 'Frontend'];

export default function ProjectsBrowser() {
  const params = useSearchParams();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const demos = params.get('demo') === '1';
  function showDemos(enabled: boolean) {
    const url = new URL(window.location.href);
    if (enabled) url.searchParams.set('demo', '1');
    else url.searchParams.delete('demo');
    window.history.replaceState(null, '', url);
  }

  const terms = query.trim().toLowerCase().split(/\s+/);
  const shown = projects.filter(p => {
    if (filter !== 'All' && p.category !== filter) return false;
    if (demos && !p.demo) return false;
    const keywords = [p.title, p.kind, p.category, p.text, ...p.stack, ...p.points].join(' ').toLowerCase();
    return terms.every(term => keywords.includes(term));
  });

  return (
    <>
      <div className="filter-bar">
        <div className="filters" role="group" aria-label="Filter by area">
          {filters.map(f => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input aria-label="Search by project or technology" placeholder="Search projects or tools" type="search"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="results">
        <span role="status">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</span>
        <button type="button" aria-pressed={demos} onClick={() => showDemos(!demos)}>
          <Globe2 size={15} /> Live demos only <span className="switch" />
        </button>
      </div>
      {shown.length ? (
        <div className="project-grid">
          {shown.map(p => <ProjectCard key={p.slug} project={p} />)}
        </div>
      ) : (
        <div className="empty">
          <h3>No matching projects</h3>
          <button type="button" className="text-link"
            onClick={() => { setQuery(''); setFilter('All'); showDemos(false); }}>
            Clear search and filters
          </button>
        </div>
      )}
    </>
  );
}
