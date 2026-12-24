import { useEffect, useRef } from 'react';

export default function AnimatedImage({ src, alt, frameClassName = '', imageClassName = '', loading = 'lazy', frameStyle, srcSet, width, height }) {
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

  return <div className={`animated-image-frame ${frameClassName}`} style={frameStyle}>
    <img ref={imageRef} className={`animated-image ${imageClassName}`} src={src} srcSet={srcSet} width={width} height={height} alt={alt} loading={loading} decoding="async" draggable="false" />
  </div>;
}
