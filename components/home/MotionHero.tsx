'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MousePointer2, Pause, Play, X } from 'lucide-react';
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
  const dialog = useRef<HTMLDialogElement>(null);
  const [clip, setClip] = useState<Clip | null>(null);
  const [mobile, setMobile] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [cloud, setCloud] = useState<Cloud>();
  const playing = visible && !paused && !clip;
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
    if (playing) cloud?.play();
    else cloud?.pause();
  }, [playing, cloud]);

  return (
    <section ref={hero} className={`hero ${styles.hero}`} aria-labelledby="intro">
      {mobile === false && <MotionIndex playing={playing} open={item => {
        setClip(item);
        dialog.current?.showModal();
      }} />}
      <div className={styles.stage} aria-hidden="true">
        <div ref={mount} className={styles.cloud} />
      </div>
      <div className={styles.profile}>{children}</div>
      <div className={styles.controls}>
        <a href="#projects"><ArrowDown size={16} /> Scroll to explore</a>
        {playing && cloud && <span><MousePointer2 size={14} /> Move cursor to interact</span>}
        {(!mobile || cloud !== null) && (
          <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}{paused ? 'Play motion' : 'Pause motion'}
          </button>
        )}
      </div>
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
