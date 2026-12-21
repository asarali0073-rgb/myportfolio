import Image from 'next/image';
import Link from 'next/link';
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Download, FolderGit2, Github, Globe2, GraduationCap, Linkedin, MapPin, MessageCircle,
} from 'lucide-react';
import ContactCTA from '@/components/ContactCTA';
import ProjectCard from '@/components/ProjectCard';
import { featuredProjects, notebooks, projects } from '@/lib/projects';
import { posts, readingTime } from '@/lib/blog';
import { CV_URL, GITHUB, LINKEDIN, PHONE_WA } from '@/lib/site';

const stats = [
  { icon: FolderGit2, value: projects.length, label: 'Public projects', href: '/projects' },
  { icon: Globe2, value: projects.filter(p => p.demo).length, label: 'Live demos', href: '/projects?demo=1' },
  { icon: BookOpen, value: notebooks.reduce((n, g) => n + g.items.length, 0), label: 'Data & ML studies', href: '/projects#notebooks' },
  { icon: Activity, value: '17.5M', label: 'CAN frames analysed', href: '/blog/detecting-car-network-attacks' },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="intro">
        <div className="hero-art" aria-hidden="true">
          <Image src="/images/ai-universe-portal.webp" width={1920} height={1104} alt=""
            priority unoptimized />
        </div>
        <div className="wrap">
          <div className="hero-copy">
            <div className="availability"><span /> Available for freelance work</div>
            <h1 id="intro">Muhammad Usman<span>.</span></h1>
            <p className="role gradient">AI &amp; Full-Stack Developer</p>
            <p className="lead">I build AI assistants, machine learning tools and web apps that help people organise their work and make sense of data.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects <ArrowDown size={18} /></a>
              <a className="button secondary" href={CV_URL} download><Download size={18} /> Download CV</a>
            </div>
            <div className="socials">
              <a href={GITHUB} target="_blank" rel="noreferrer"><Github /> GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
              <a href={PHONE_WA} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a>
            </div>
          </div>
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

      <section className="band" id="about">
        <div className="wrap section about">
          <div className="portrait">
            <Image src="/images/usman.jpg" alt="Muhammad Usman" width={1800} height={2250}
              sizes="(max-width: 760px) 75vw, 390px" />
            <span><MapPin size={16} /> Kotli, Pakistan</span>
          </div>
          <div>
            <h2>About me</h2>
            <p>I’m a software engineering student at the University of Kotli and a freelance developer. I work with clients remotely on AI features, data analysis and full-stack applications.</p>
            <p>I like seeing a project through from the first dataset to the screen people use. For KotliMenu, that meant connecting a restaurant’s dashboard to every menu display so staff only have to make a change once.</p>
            <div className="experience" id="journey">
              <div><GraduationCap /><div><h3>BS in Software Engineering</h3>
                <p>University of Kotli, Azad Jammu &amp; Kashmir · Expected 2027</p>
              </div></div>
              <a href={GITHUB + '/codealpha_tasks'} target="_blank" rel="noreferrer">
                <BriefcaseBusiness /><div><h3>Machine Learning Intern <ArrowUpRight size={16} /></h3>
                  <p>CodeAlpha · Credit scoring, tumour classification and handwriting recognition</p>
                </div>
              </a>
            </div>
            <Link className="text-link" href="/tech-stack">Explore my tech stack <ArrowRight /></Link>
          </div>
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
