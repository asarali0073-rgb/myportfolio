'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '@/lib/projects';

export default function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const total = featuredProjects.length;
  const p = featuredProjects[index];
  const move = (step: number) => setIndex(i => (i + step + total) % total);
  return <aside className="hero-showcase" aria-label="Featured projects">
    <div className="showcase-top"><span>Featured work</span><div>
      <button type="button" onClick={() => move(-1)} aria-label="Previous project"><ArrowLeft size={15}/></button>
      <button type="button" onClick={() => move(1)} aria-label="Next project"><ArrowRight size={15}/></button>
    </div></div>
    <a href={p.demo ?? p.repo} target="_blank" rel="noreferrer">
      <div className="showcase-shot"><Image key={p.slug} src={p.image} alt={p.alt} fill sizes="320px"/></div>
      <div className="showcase-text" aria-live="polite"><div><strong>{p.title}</strong><span>{p.kind}</span></div><span className="showcase-go">{p.demo ? 'Live demo' : 'View code'} <ArrowUpRight size={14}/></span></div>
    </a>
  </aside>;
}
