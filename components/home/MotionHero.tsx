'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Pause, Play, X } from 'lucide-react';
import { CV_URL, GITHUB, LINKEDIN, PHONE_WA } from '@/lib/site';
import styles from './motion.module.css';

const filters = ['All', 'Light', 'Physics', 'Fluids', 'Grid', 'Audio', 'Volumes', 'Particles', 'Capture', 'Render'];
const clips = [
  { file: 'lattices', name: 'Lattices', detail: 'Zone', subject: 'Ambient light', type: 'Study',
    tags: ['Particles', 'Audio', 'Light'] },
  { file: 'prism', name: 'Prism', detail: 'Shell', subject: 'Dispersion hero', type: 'Render',
    tags: ['Light', 'Fluids', 'Render'] },
  { file: 'nebular', name: 'Nebular', detail: 'Loop', subject: 'Procedural hero', type: 'Sequence',
    tags: ['Grid', 'Capture', 'Particles'] },
  { file: 'fall', name: 'Fall', detail: 'Forward', subject: 'Dolly track', type: 'Study',
    tags: ['Physics', 'Volumes', 'Render'] },
];
type Clip = typeof clips[number];
type Cloud = ReturnType<typeof import('./particles').createParticles>;
const forms = [
  { name: 'Flux ring', poster: 'cloud' },
  { name: 'Pulse sphere', poster: 'sphere' },
  { name: 'Trefoil', poster: 'trefoil' },
];

function MotionIndex({ playing, open }: { playing: boolean; open: (clip: Clip) => void }) {
  const [tag, setTag] = useState('All');
  const list = useRef<HTMLDivElement>(null);
  const matches = clips.filter(clip => tag === 'All' || clip.tags.includes(tag));
  useEffect(() => {
    list.current?.querySelectorAll('video').forEach(video => {
      if (playing) video.play().catch(() => { /* Autoplay may be blocked. Keep the poster visible. */ });
      else video.pause();
    });
  }, [playing, tag]);

  return (
    <aside className={styles.index} aria-label="Motion references">
      <h2 className={styles.label}>[Motion references]</h2>
      <div className={styles.tags} role="group" aria-label="Filter motion references">
        {filters.map(item => (
          <button key={item} type="button" aria-pressed={tag === item}
            onClick={() => { setTag(item); list.current?.scrollTo(0, 0); }}>{item}</button>
        ))}
      </div>
      <span className="sr-only" role="status">{matches.length} motion references</span>
      <div className={styles.clips} ref={list}>
        {matches.map(clip => (
          <button type="button" key={clip.file} onClick={() => open(clip)} aria-haspopup="dialog"
            aria-label={'Watch ' + clip.name + ' / ' + clip.detail}>
            <video src={`/motion/${clip.file}.mp4`} poster={`/motion/${clip.file}.webp`}
              muted playsInline loop autoPlay={playing} preload="metadata" aria-hidden="true" />
            <span className={styles.meta}>
              <span>{clip.name} /<br />{clip.detail}</span>
              <span>{clip.subject} /<br />{clip.type}</span>
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default function MotionHero({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const profile = useRef<HTMLDialogElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [reading, setReading] = useState(false);
  const [shape, setShape] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);
  const [mobile, setMobile] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [cloud, setCloud] = useState<Cloud>();
  const playing = visible && !paused && !clip && !reading;
  const form = forms[shape];
  // Load Three.js on first play. Keep the current frame when playback stops.
  const loadCloud = playing || cloud !== undefined;

  useEffect(() => {
    const small = matchMedia('(max-width: 760px)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const resize = () => setMobile(small.matches);
    const motion = () => setPaused(reduce.matches);
    resize();
    motion();
    small.addEventListener('change', resize);
    reduce.addEventListener('change', motion);

    let inView = false;
    const check = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; check(); });
    observer.observe(hero.current!);
    document.addEventListener('visibilitychange', check);
    return () => {
      small.removeEventListener('change', resize);
      reduce.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', check);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!loadCloud || mobile === undefined) return;
    let disposed = false;
    let instance: Cloud = null;
    const element = mount.current!;
    const bounds = frame.current!;
    import('./particles').then(({ createParticles }) => {
      if (disposed) return;
      instance = createParticles(element, bounds, mobile);
      setCloud(instance);
    }).catch(() => { if (!disposed) setCloud(null); });
    return () => {
      disposed = true;
      instance?.dispose();
    };
  }, [mobile, loadCloud]);

  useEffect(() => {
    // Keep existing links to the former homepage sections working.
    function showSection() {
      const id = location.hash.slice(1);
      if (!['about', 'journey', 'projects', 'contact'].includes(id)) return;
      const section = document.getElementById(id);
      if (!section || !profile.current) return;
      profile.current.showModal();
      setReading(true);
      section.scrollIntoView({ behavior: 'instant' });
    }
    showSection();
    window.addEventListener('hashchange', showSection);
    return () => window.removeEventListener('hashchange', showSection);
  }, []);

  useEffect(() => {
    cloud?.setShape(shape);
  }, [cloud, shape]);

  useEffect(() => {
    if (playing) cloud?.play();
    else cloud?.pause();
  }, [playing, cloud]);

  return (
    <section ref={hero} className={`hero ${styles.hero}`} aria-labelledby="intro">
      <div className={styles.background} ref={mount} aria-hidden="true" />
      <div className={styles.stage}>
        <div className={styles.frame} ref={frame} aria-hidden="true"
          style={cloud ? undefined : { backgroundImage: `url(/motion/${form.poster}.webp)` }} />
      </div>

      <div className={styles.profile}>
        <div className={styles.byline}>
          <span className={styles.label}>[Info]</span>
          <button type="button" className={styles.link} aria-haspopup="dialog" onClick={() => {
            profile.current?.showModal();
            profile.current?.scrollTo(0, 0);
            setReading(true);
          }}>Full profile <ArrowUpRight /></button>
        </div>
        <h1 id="intro">Muhammad <span>Usman.</span></h1>
        <p className={styles.role}>AI Engineer &amp; Full-Stack Developer</p>

        <section className={styles.bio}>
          <h2 className={styles.label}>[Aims]</h2>
          <p>I’m a freelance developer based in Kotli, Pakistan. I build AI assistants, mobile apps and live dashboards with Python and React.</p>
        </section>
        <section className={styles.exploring}>
          <h2 className={styles.label}>[Exploring]</h2>
          <ul>
            <li>AI agents &amp; document search</li>
            <li>Real-time 3D on the web</li>
          </ul>
        </section>
        <section className={styles.connect}>
          <h2 className={styles.label}>[Connect]</h2>
          <div>
            <a className={styles.link} href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
            <a className={styles.link} href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            <a className={styles.link} href={PHONE_WA} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a>
          </div>
        </section>
        <div className={styles.actions}>
          <Link href="/projects">View projects <ArrowUpRight /></Link>
          <a href={CV_URL} download>Download CV <Download /></a>
        </div>
      </div>

      {mobile === false && <MotionIndex playing={playing} open={item => {
        setClip(item);
        dialog.current?.showModal();
      }} />}

      <div className={styles.controls} role="group" aria-label="3D artwork controls">
        <button type="button" aria-label="Previous artwork"
          onClick={() => setShape((shape + forms.length - 1) % forms.length)}><ArrowLeft /></button>
        <span className={styles.formName} aria-live="polite" aria-atomic="true">
          <span>0{shape + 1}</span> / {form.name}
        </span>
        <button type="button" aria-label="Next artwork"
          onClick={() => setShape((shape + 1) % forms.length)}><ArrowRight /></button>
        {(cloud !== null || !mobile) && (
          <button type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play motion' : 'Pause motion'} title={paused ? 'Play motion' : 'Pause motion'}>
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>

      <dialog ref={profile} className={styles.details} aria-label="Full profile" onClose={() => {
        setReading(false);
        if (location.hash && profile.current?.contains(document.getElementById(location.hash.slice(1)))) {
          history.replaceState(history.state, '', location.pathname + location.search);
        }
      }}>
        <div className={styles.caption}>
          <span>ASAR / Muhammad Usman</span>
          <button type="button" onClick={() => profile.current?.close()} aria-label="Close profile"><X /></button>
        </div>
        {children}
      </dialog>
      <dialog ref={dialog} className={styles.viewer} aria-label="Motion reference"
        onClose={() => setClip(null)} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        {clip && <div>
          <div className={styles.caption}>
            <span>Motion reference / {clip.name} / {clip.detail}</span>
            <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <video src={`/motion/${clip.file}.mp4`} autoPlay muted playsInline loop controls />
        </div>}
      </dialog>
    </section>
  );
}
