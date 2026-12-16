import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { formatDate, posts, readingTime } from '@/lib/blog';

export const metadata: Metadata = { title: 'Blog', description: 'Notes by Muhammad Usman on building AI assistants, machine learning models and backend systems.' };

export default function BlogPage() {
  return <main>
    <PageHero variant="stars" eyebrow="BLOG · NOTES FROM THE BUILD" title={<>What I learn<br/><span>while building.</span></>} text="Short write-ups of the decisions, problems and lessons behind my projects in AI, machine learning and web development.">
      <div className="hero-actions"><a className="button button-primary" href="#posts">Read the posts <ArrowDown size={16}/></a></div>
    </PageHero>
    <section className="section-pad" id="posts">
      <h2 className="blog-heading">Latest posts</h2>
      <div className="post-list">{posts.map(post => <Reveal key={post.slug} className="post-row">
        <div className="post-thumb"><Image src={post.image} alt={post.alt} fill sizes="(max-width: 650px) 86vw, 360px"/></div>
        <div className="post-summary"><p className="post-meta"><span>{post.topic}</span><time dateTime={post.date}>{formatDate(post.date)}</time><span>{readingTime(post)}</span></p>
          <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.summary}</p></div>
      </Reveal>)}</div>
    </section>
  </main>;
}
