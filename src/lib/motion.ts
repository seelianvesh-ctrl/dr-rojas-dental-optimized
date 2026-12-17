import { useEffect } from 'react';

/** Animate elements on entry without ever depending on JS to reveal content. */
export function usePageMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll<HTMLElement>(
      '[data-motion], .treatment-card, main section:not(.revamp-hero):not(#services) h2, #about img, #why-us .why-grid > div, #reviews h3, #faq button, #contact iframe'
    );
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.animate(
          [{ opacity: 0, transform: 'translateY(38px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 750, easing: 'cubic-bezier(.16,1,.3,1)' }
        );
        observer.unobserve(element);
      });
    }, { threshold: 0.12 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}
