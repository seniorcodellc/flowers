import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import ScrollProgress from '../common/ScrollProgress';
import { businessContact } from '../../data/siteData';
import { LanguageProvider } from '../../data/LanguageContext';

function ImageLoadingState() {
  useEffect(() => {
    const updateImageState = (image, state) => {
      image.classList.remove('image-loading', 'image-ready', 'image-error');
      image.classList.add(state);

      const frame = image.closest('.animated-image-frame');
      if (frame) {
        frame.classList.remove('image-loading', 'image-ready', 'image-error');
        frame.classList.add(state);
      }
    };

    const inspectImage = (image) => {
      if (!(image instanceof HTMLImageElement)) return;
      if (!image.src) return;
      if (image.complete) {
        updateImageState(image, image.naturalWidth > 0 ? 'image-ready' : 'image-error');
      } else {
        updateImageState(image, 'image-loading');
      }
    };

    const inspectNode = (node) => {
      if (!(node instanceof Element)) return;
      if (node instanceof HTMLImageElement) inspectImage(node);
      node.querySelectorAll('img').forEach(inspectImage);
    };

    const handleImageEvent = (event) => {
      if (!(event.target instanceof HTMLImageElement)) return;
      updateImageState(event.target, event.type === 'load' && event.target.naturalWidth > 0 ? 'image-ready' : 'image-error');
    };

    document.addEventListener('load', handleImageEvent, true);
    document.addEventListener('error', handleImageEvent, true);
    document.querySelectorAll('img').forEach(inspectImage);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes') {
          inspectImage(mutation.target);
        } else {
          mutation.addedNodes.forEach(inspectNode);
        }
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['src', 'srcset'],
      childList: true,
      subtree: true,
    });

    return () => {
      document.removeEventListener('load', handleImageEvent, true);
      document.removeEventListener('error', handleImageEvent, true);
      observer.disconnect();
    };
  }, []);

  return null;
}

function SiteFrame({ children, showFooter, showFloatingWhatsapp, chrome }) {
  return <>
    <ImageLoadingState />
    <Header variant={chrome} />
    <main className={`route-transition${chrome === 'aes' ? ' aes-main' : ''}`}>{children}</main>
    {showFooter && <Footer variant={chrome} />}
    {showFloatingWhatsapp && <a className="floating-whatsapp" href={businessContact.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer">◔</a>}
    <ScrollProgress />
  </>;
}

export default function SiteLayout({ children, showFooter = true, showFloatingWhatsapp = true, chrome = 'default' }) {
  return <LanguageProvider><SiteFrame showFooter={showFooter} showFloatingWhatsapp={showFloatingWhatsapp} chrome={chrome}>{children}</SiteFrame></LanguageProvider>;
}
