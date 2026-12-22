'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Pause, Play, X } from 'lucide-react';
import { GITHUB, LINKEDIN } from '@/lib/site';
import styles from './motion.module.css';

const filters = ['All', 'Light', 'Physics', 'Glass', 'Grid', 'Motion', 'Volumes', 'Particles', 'Capture', 'Render'];
const clips = [
  { file: 'lattices', name: 'Lattices', detail: 'Zone', tags: ['Particles', 'Motion', 'Volumes'] },
  { file: 'prism', name: 'Prism', detail: 'Shell', tags: ['Glass', 'Light', 'Render'] },
  { file: 'nebular', name: 'Nebular', detail: 'Loop', tags: ['Grid', 'Capture', 'Motion'] },
  { file: 'fall', name: 'Fall', detail: 'Forward', tags: ['Physics', 'Volumes', 'Render'] },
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
      <div className={styles.indexHeading}>
        <h2>Motion references</h2>
        <span aria-live="polite">{String(matches.length).padStart(2, '0')}</span>
      </div>
      <div className={styles.tags} role="group" aria-label="Filter motion references">
        {filters.map(item => (
          <button key={item} type="button" aria-pressed={tag === item}
            onClick={() => { setTag(item); list.current?.scrollTo(0, 0); }}>{item}</button>
        ))}
      </div>
      <div className={styles.clips} ref={list}>
        {matches.map(clip => (
          <button type="button" key={clip.file} onClick={() => open(clip)} aria-haspopup="dialog"
            aria-label={'Watch ' + clip.name + ' / ' + clip.detail}>
            <video src={`/motion/${clip.file}.mp4`} poster={`/motion/${clip.file}.webp`}
              muted playsInline loop autoPlay={playing} preload="metadata" aria-hidden="true" />
            <span>{clip.name} <small>/ {clip.detail}</small><ArrowUpRight size={15} /></span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default function MotionHero({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const lab = useRef<HTMLDialogElement>(null);
  const labMount = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [shape, setShape] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);
  const [mobile, setMobile] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [cloud, setCloud] = useState<Cloud>();
  const playing = visible && !paused && !clip;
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
    import('./particles').then(({ createParticles }) => {
      if (disposed) return;
      instance = createParticles(element, mobile);
      setCloud(instance);
    }).catch(() => { if (!disposed) setCloud(null); });
    return () => {
      disposed = true;
      instance?.dispose();
    };
  }, [mobile, loadCloud]);

  useEffect(() => {
    cloud?.attach(expanded ? labMount.current! : mount.current!);
  }, [cloud, expanded]);

  useEffect(() => {
    cloud?.setShape(shape);
  }, [cloud, shape]);

  useEffect(() => {
    if (playing) cloud?.play();
    else cloud?.pause();
  }, [playing, cloud]);

  const poster = { backgroundImage: `url(/motion/${form.poster}.webp)` };
  const controls = (inLab: boolean) => (
    <div className={styles.controls} role="group" aria-label="3D artwork controls">
      <button type="button" aria-label="Previous artwork"
        onClick={() => setShape((shape + forms.length - 1) % forms.length)}><ArrowLeft /></button>
      <span className={styles.formName} aria-live="polite" aria-atomic="true">
        <span>0{shape + 1}</span> {form.name}
      </span>
      <button type="button" aria-label="Next artwork"
        onClick={() => setShape((shape + 1) % forms.length)}><ArrowRight /></button>
      {(cloud !== null || (inLab && !mobile)) && (
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play motion' : 'Pause motion'} title={paused ? 'Play motion' : 'Pause motion'}>
          {paused ? <Play /> : <Pause />}
        </button>
      )}
      {!inLab && (
        <button type="button" className={styles.expand} aria-haspopup="dialog"
          onClick={() => { lab.current?.showModal(); setExpanded(true); }}>
          <Expand /> Motion lab
        </button>
      )}
    </div>
  );

  return (
    <section ref={hero} className={`hero ${styles.hero}`} aria-labelledby="intro">
      <div className={styles.profile}>{children}</div>
      <div className={styles.stage}>
        <div ref={mount} className={styles.cloud} style={poster} aria-hidden="true" />
        {controls(false)}
      </div>
      <dialog ref={lab} className={styles.lab} aria-label="Motion lab" onClose={() => setExpanded(false)}>
        <header>
          <h2><span aria-hidden="true">✳</span> ASAR / Motion lab</h2>
          <button type="button" onClick={() => lab.current?.close()} aria-label="Close motion lab">
            Back <X size={18} />
          </button>
        </header>
        {expanded && mobile === false && <MotionIndex playing={playing} open={item => {
          setClip(item);
          dialog.current?.showModal();
        }} />}
        <div className={styles.labStage}>
          <div ref={labMount} className={styles.cloud} style={poster} aria-hidden="true" />
          {expanded && controls(true)}
        </div>
        <div className={styles.notes}>
          <h3>[Intro]</h3>
          <p>Muhammad Usman<br />AI engineer &amp; full-stack developer<br />Kotli, Pakistan</p>
          <h3>[{form.name}]</h3>
          <p>{playing && cloud ? 'Move your cursor or swipe across the particles to stir them. Watch the surface settle back into shape.'
            : 'Use the arrows to explore the three shapes.'}</p>
          <h3>[Exploring]</h3>
          <p>Particle motion, fluid simulation and real-time rendering with Three.js.</p>
          <h3>[Connect]</h3>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
        </div>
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
