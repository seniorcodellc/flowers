import { useEffect, useRef } from 'react';

export default function AnimatedImage({ src, alt, frameClassName = '', imageClassName = '', loading = 'lazy' }) {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return undefined;

    if (!('IntersectionObserver' in window)) {
      image.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      image.classList.add('is-visible');
      observer.unobserve(image);
    }, { threshold: 0.15 });

    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  return <div className={`animated-image-frame ${frameClassName}`}>
    <img ref={imageRef} className={`animated-image ${imageClassName}`} src={src} alt={alt} loading={loading} />
  </div>;
}
