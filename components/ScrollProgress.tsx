'use client';

import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const fraction = root.scrollTop / Math.max(1, root.scrollHeight - root.clientHeight);
      if (ref.current) ref.current.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
