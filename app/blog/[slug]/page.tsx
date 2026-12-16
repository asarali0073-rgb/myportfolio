import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { formatDate, getPost, posts, readingTime, type Block } from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.summary, openGraph: { title: post.title, description: post.summary, type: 'article', publishedTime: post.date, authors: ['Muhammad Usman'], images: [post.image] } };
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2': return <h2>{block.text}</h2>;
    case 'p': return <p>{block.text}</p>;
    case 'list': return <ul>{block.items.map(x => <li key={x}>{x}</li>)}</ul>;
    case 'code': return <pre tabIndex={0}><code>{block.text}</code></pre>;
  }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter(x => x.slug !== post.slug);
  return <main>
    <article className="article">
      <Link className="article-back" href="/blog"><ArrowLeft size={16}/> All posts</Link>
      <h1>{post.title}</h1>
      <p className="article-lead">{post.summary}</p>
      <p className="post-meta"><span>{post.topic}</span><span>Muhammad Usman</span><time dateTime={post.date}>{formatDate(post.date)}</time><span>{readingTime(post)}</span></p>
      <div className="article-image"><Image src={post.image} alt={post.alt} fill priority sizes="(max-width: 860px) 90vw, 760px"/></div>
      <div className="article-body">{post.body.map((b, i) => <BlockView key={i} block={b}/>)}</div>
      <div className="article-end"><p>This post is about <strong>{post.project.name}</strong>. The source code is public.</p><a className="button button-primary" href={post.project.href} target="_blank" rel="noreferrer"><Github size={15}/> View code</a></div>
      <nav className="article-more" aria-label="More posts"><h2>More posts</h2>{more.map(x => <Link key={x.slug} href={`/blog/${x.slug}`}>{x.title} <ArrowUpRight size={16}/></Link>)}</nav>
    </article>
  </main>;
}
