'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

function formatStatValue(value: number): string {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K+`;
  }
  return `${value}+`;
}

type CountUpProps = {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
};

export function CountUp({
  value,
  duration = 2000,
  delay = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frameId = 0;
    const timeoutId = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * value));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setCount(value);
        }
      };

      frameId = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [isInView, value, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {formatStatValue(count)}
    </span>
  );
}
