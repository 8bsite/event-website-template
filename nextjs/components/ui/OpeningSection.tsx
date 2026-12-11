'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: gets is-offscreen while its first screen (.op-one) is out of view. */
export default function OpeningSection({ className, ...props }: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const target = ref.current?.querySelector('.op-one');
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={offscreen ? `${className} is-offscreen` : className} />;
}
