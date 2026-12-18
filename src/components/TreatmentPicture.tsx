import React, { useEffect, useRef, useState } from 'react';

/** The original illustration is separated into a background and a moving part. */
export const TreatmentPicture: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const isCheckup = serviceId === 'checkups';
  const src = `/treatments/${serviceId}.${isCheckup ? 'svg' : 'webp'}`;
  return (
    <div ref={ref} className={`treatment-picture treatment-picture--${serviceId}${visible ? ' is-visible' : ''}`}>
      {isCheckup ? (
        <img className="treatment-picture-original" src={src} alt="" loading="lazy" decoding="async" />
      ) : (
        <>
          <img className="treatment-picture-fallback" src={src} alt="" loading="lazy" decoding="async" />
          <img className="treatment-picture-base" src={`/treatments/animated/${serviceId}-base.webp`} alt="" loading="lazy" decoding="async" />
          <img className="treatment-picture-subject" src={`/treatments/animated/${serviceId}-subject.webp`} alt="" loading="lazy" decoding="async" />
        </>
      )}
    </div>
  );
};
