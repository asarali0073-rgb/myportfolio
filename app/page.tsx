import Image from 'next/image';
import Link from 'next/link';
import {
  Activity, ArrowRight, ArrowUpRight, BookOpen, FolderGit2, Globe2, GraduationCap, MapPin,
} from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import MotionHero from '@/components/home/MotionHero';
import ProjectCard from '@/components/ProjectCard';
import { featuredProjects, liveDemoCount, notebooks, projects } from '@/lib/projects';
import { posts, readingTime } from '@/lib/blog';

const stats = [
  { icon: FolderGit2, value: projects.length, label: 'Public projects', href: '/projects' },
  { icon: Globe2, value: liveDemoCount, label: 'Live demos', href: '/projects?demo=1' },
  { icon: BookOpen, value: notebooks.reduce((n, g) => n + g.items.length, 0), label: 'Data & ML studies', href: '/projects#notebooks' },
  { icon: Activity, value: '17.5M', label: 'CAN frames analysed', href: '/blog/detecting-car-network-attacks' },
];

export default function Home() {
  return (
    <main id="main" className="home">
      <MotionHero>
        <section className="wrap section about" id="about">
          <div className="portrait">
            <Image src="/images/usman.jpg" alt="Muhammad Usman" width={1800} height={2250}
              sizes="(max-width: 760px) 75vw, 390px" />
            <span><MapPin size={16} /> Kotli, Pakistan</span>
          </div>
          <div>
            <h2>About me</h2>
            <p>I study software engineering at the University of Kotli. Alongside my studies, I work remotely with clients on AI features, data analysis and full-stack applications.</p>
            <p>In ASAR-AI, I gave students the final say over their calendars. The assistant can suggest a new study schedule, but students review each change before the app saves it.</p>
            <div className="experience" id="journey">
              <div><GraduationCap /><div><h3>BS in Software Engineering</h3>
                <p>University of Kotli, Azad Jammu &amp; Kashmir · Expected 2027</p>
              </div></div>
            </div>
            <Link className="text-link" href="/tech-stack">Explore my tech stack <ArrowRight /></Link>
          </div>
        </section>

        <nav className="stats" aria-label="Portfolio at a glance">
          <div className="wrap">
            {stats.map(({ icon: Icon, label, value, href }) => (
              <Link key={label} href={href}>
                <Icon aria-hidden="true" />
                <span><strong>{value}</strong>{label}</span>
              </Link>
            ))}
          </div>
        </nav>

        <section className="wrap section" id="projects">
          <div className="heading">
            <h2>Selected projects</h2>
            <Link className="text-link" href="/projects">All {projects.length} projects <ArrowRight /></Link>
          </div>
          <div className="project-grid">
            {featuredProjects.map(p => <ProjectCard key={p.slug} project={p} />)}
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
      </MotionHero>
    </main>
  );
}
