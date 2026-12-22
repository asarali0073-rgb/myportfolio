'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Pause, Play } from 'lucide-react';
import { createSky } from './sky';
import styles from './motion.module.css';

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit',
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className={styles.time}>{time}</span>;
}

export default function NightSky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const motion = useRef<(play: boolean) => void>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    const hero = element?.closest('section');
    if (!element || !hero || !context) return;

    const sky = createSky(element, context);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let enabled = !reduce.matches;
    let visible = false;
    let frame = 0;
    let last = 0;

    function animate(now: number) {
      if (now - last >= 1000 / 32) {
        sky.draw(Math.min(0.08, (now - last) / 1000));
        last = now;
      }
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (enabled && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function setMotion(play: boolean) {
      enabled = play;
      setPlaying(play);
      sync();
    }
    motion.current = setMotion;
    const preference = () => setMotion(!reduce.matches);
    preference();

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    viewport.observe(element);
    const size = new ResizeObserver(sky.resize);
    size.observe(element);

    const move = (event: PointerEvent) => {
      if (enabled && event.pointerType === 'mouse') {
        const rect = hero.getBoundingClientRect();
        sky.aim((event.clientX - rect.left) / rect.width - 0.5, (event.clientY - rect.top) / rect.height - 0.5);
      }
    };
    const reset = () => sky.aim(0, 0);
    const shoot = (event: MouseEvent) => {
      if (!enabled || (event.target as Element).closest('a, button')) return;
      const rect = element.getBoundingClientRect();
      const y = (event.clientY - rect.top) / rect.height;
      if (y < 0.9) sky.shoot((event.clientX - rect.left) / rect.width, y);
    };

    reduce.addEventListener('change', preference);
    document.addEventListener('visibilitychange', sync);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    hero.addEventListener('click', shoot);
    return () => {
      motion.current = null;
      viewport.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', sync);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      hero.removeEventListener('click', shoot);
    };
  }, []);

  const label = playing ? 'Pause sky animation' : 'Play sky animation';
  return (
    <>
      <canvas ref={canvas} className={styles.sky} aria-hidden="true" />
      <div className={styles.local}>
        <span className={styles.place}><MapPin size={15} /> Kotli, Pakistan</span>
        <LocalTime />
        {playing !== null && (
          <button type="button" aria-label={label} title={label} onClick={() => motion.current?.(!playing)}>
            {playing ? <Pause /> : <Play />}
          </button>
        )}
      </div>
    </>
  );
}
