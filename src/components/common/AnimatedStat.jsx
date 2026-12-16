import { useEffect, useRef, useState } from 'react';

export default function AnimatedStat({ value, suffix = '', label, className = 'about-page-stat', animate = true, useGrouping = false }) {
  const [count, setCount] = useState(animate ? 0 : value);
  const statRef = useRef(null);

  useEffect(() => {
    if (!animate) {
      setCount(value);
      return undefined;
    }

    const element = statRef.current;
    if (!element) return undefined;

    if (!('IntersectionObserver' in window)) {
      setCount(value);
      return undefined;
    }

    let animationFrame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(value);
        return;
      }

      const startTime = performance.now();
      const animateCount = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / 1600, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(value * easedProgress));
        if (progress < 1) animationFrame = window.requestAnimationFrame(animateCount);
      };

      animationFrame = window.requestAnimationFrame(animateCount);
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
    };
  }, [animate, value]);

  return <article className={className} ref={statRef}>
    <strong dir="ltr">{useGrouping ? count.toLocaleString('en-US') : count}{suffix}</strong>
    <span>{label}</span>
  </article>;
}
