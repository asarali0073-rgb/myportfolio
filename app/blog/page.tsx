import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { formatDate, posts, readingTime } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog', description: 'Notes by Muhammad Usman on building AI assistants, machine learning models and backend systems.'
};

export default function BlogPage() {
  return (
    <main id="main">
      <PageHero variant="stars" title="Blog"
        text="Decisions, experiments and lessons from my work in AI, machine learning and web development." />
      <section className="wrap section catalogue" aria-label="Latest posts" id="posts">
        {posts.map(post => (
          <article key={post.slug} className="post-row">
            <div className="post-thumb">
              <Image src={post.image} alt={post.alt} fill sizes="(max-width: 700px) 90vw, 340px" />
            </div>
            <div className="post-summary">
              <p className="post-meta"><span>{post.topic}</span><time dateTime={post.date}>{formatDate(post.date)}</time><span>{readingTime(post)}</span></p>
              <h2><Link href={'/blog/' + post.slug}>{post.title}</Link></h2>
              <p>{post.summary}</p>
            </div>
            <ArrowUpRight className="post-arrow" />
          </article>
        ))}
      </section>
    </main>
  );
}
