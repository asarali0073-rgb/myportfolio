import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import MotionHero from '@/components/home/MotionHero';
import ProjectCard from '@/components/ProjectCard';
import { featuredProjects, liveDemoCount, notebooks, projects } from '@/lib/projects';
import { posts, readingTime } from '@/lib/blog';

export default function Home() {
  return (
    <main id="main" className="home">
      <MotionHero />

      <section className="wrap section" id="projects">
        <div className="heading">
          <h2>Selected work</h2>
          <Link className="text-link" href="/projects">All {projects.length} projects <ArrowRight /></Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map(p => <ProjectCard key={p.slug} project={p} compact />)}
        </div>
        <div className="work-links">
          <Link className="text-link" href="/projects?demo=1">{liveDemoCount} live demos <ArrowRight /></Link>
          <Link className="text-link" href="/projects#notebooks">
            {notebooks.reduce((n, group) => n + group.items.length, 0)} data notebooks <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="wrap section about" id="about">
        <div className="portrait">
          <Image src="/images/usman.jpg" alt="Muhammad Usman" width={1800} height={2250}
            sizes="(max-width: 760px) 75vw, 390px" />
          <span><MapPin size={16} /> Kotli, Pakistan</span>
        </div>
        <div>
          <h2>About me</h2>
          <p>I’m Usman, a freelance developer based in Kotli, Pakistan. I build AI assistants, mobile apps and web dashboards with Python, TypeScript and React.</p>
          <p>In my study planner, ASAR-AI, students can review a suggested schedule before it goes on their calendar. For KotliMenu, I built a dashboard that lets restaurant staff change a price once and update every menu screen.</p>
          <div className="experience" id="journey">
            <div><GraduationCap /><div><h3>BS in Software Engineering</h3>
              <p>University of Kotli, Azad Jammu &amp; Kashmir · Expected 2027</p>
            </div></div>
          </div>
          <Link className="text-link" href="/tech-stack">Explore my tech stack <ArrowRight /></Link>
        </div>
      </section>

      <section className="wrap section writing">
        <div className="heading">
          <h2>From the blog</h2>
          <Link className="text-link" href="/blog">All posts <ArrowRight /></Link>
        </div>
        {posts.slice(0, 3).map(post => (
          <Link className="story" key={post.slug} href={'/blog/' + post.slug}>
            <span>{post.topic}</span><h3>{post.title}</h3>
            <small>{readingTime(post)}</small><ArrowUpRight />
          </Link>
        ))}
      </section>
      <ContactCTA />
    </main>
  );
}
