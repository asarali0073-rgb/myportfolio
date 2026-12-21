import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactCTA from '@/components/ContactCTA';
import { TechScene } from '@/components/Scenes';
import { sphereTech, techCategories } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tech Stack',
  description: 'The languages, libraries and tools Muhammad Usman uses for AI, data analysis and full-stack development.'
};

export default function TechStackPage() {
  return (
    <main id="main">
      <PageHero title="Tech stack" text="I use Python for data and AI, and React and TypeScript for web and mobile interfaces. These are the tools I work with and the topics I’m studying."
        aside={<TechScene items={sphereTech} />}>
        <div className="actions">
          <Link className="text-link" href="/projects">See them in projects <ArrowRight /></Link>
        </div>
      </PageHero>
      <section className="wrap section catalogue" id="stack" aria-label="Tools and skills">
        <div className="skills">
          {techCategories.map(({ icon: Icon, title, text, items }) => (
            <article key={title}>
              <Icon size={26} />
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="tags">{items.map(t => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
      <ContactCTA />
    </main>
  );
}
