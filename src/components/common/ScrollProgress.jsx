import { useEffect, useState } from 'react';
import { useLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const radius = 24;
const circumference = 2 * Math.PI * radius;

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;
        setProgress(scrollableHeight > 0 ? Math.min(scrollPosition / scrollableHeight, 1) : 0);
        setIsVisible(scrollPosition > 40);
        frameId = 0;
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      resizeObserver.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  return <button
    className={`scroll-progress${isVisible ? ' is-visible' : ''}`}
    type="button"
    aria-label={translations[language].common.scrollToTop}
    aria-hidden={!isVisible}
    disabled={!isVisible}
    onClick={scrollToTop}
  >
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <circle className="scroll-progress-track" cx="28" cy="28" r={radius} />
      <circle
        className="scroll-progress-ring"
        cx="28"
        cy="28"
        r={radius}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
      />
      <path className="scroll-progress-arrow" d="M28 34V22m0 0-5 5m5-5 5 5" />
    </svg>
  </button>;
}
