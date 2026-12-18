import React, { useEffect, useRef, useState } from 'react';

/** Small explanatory animations, not footage of clinical procedures. */
const scenes: Record<string, React.ReactNode> = {
  'clear-aligners': <><path className="motion-base" d="M20 69 Q50 91 80 69"/><g className="motion-aligner"><path d="M16 37 Q50 60 84 37 L79 53 Q50 71 21 53 Z" className="motion-glass"/><path d="M30 45v13m13-9v14m14-14v14m13-18v13" className="motion-line"/></g><path className="motion-arrow" d="M50 22v12m-5-5 5 5 5-5"/></>,
  implants: <><g className="motion-implant"><path d="M38 49h24l-4 24-8 10-8-10z" className="motion-metal"/><path d="m40 55 20 5m-19 3 18 5m-16 2 14 4" className="motion-line"/></g><path className="motion-crown" d="M31 24c-8 4-8 15-4 24 3 8 5 17 10 17 5 0 7-10 13-10s8 10 13 10c5 0 7-9 10-17 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><path className="motion-arrow" d="M50 8v12m-5-5 5 5 5-5"/></>,
  rct: <><path className="motion-tooth" d="M31 24c-8 4-8 15-4 24 3 8 5 17 10 27 4 8 7 8 9-3l4-18 4 18c2 11 5 11 9 3 5-10 7-19 10-27 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><path d="M50 40v26m-5-20 5-6 5 6" className="motion-canal"/><g className="motion-drill"><path d="M50 5v27" className="motion-tool"/><path d="M46 8h8v13h-8z" className="motion-metal"/></g></>,
  whitening: <><path className="motion-tooth" d="M31 24c-8 4-8 15-4 24 3 8 5 17 10 24 4 6 7 3 9-6l4-13 4 13c2 9 5 12 9 6 5-7 7-16 10-24 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><path className="motion-shine shine-one" d="m77 12 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path className="motion-shine shine-two" d="m19 48 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></>,
  'dentures-bridges': <><path className="motion-base" d="M16 70 Q50 88 84 70"/><g className="motion-bridge"><path className="motion-tooth" d="M18 39q7-8 14 0v18q-7 10-14 0zm19-5q7-8 14 0v23q-7 10-14 0zm19 0q7-8 14 0v23q-7 10-14 0zm19 5q7-8 14 0v18q-7 10-14 0z"/></g></>,
  scaling: <><path className="motion-tooth" d="M31 25c-8 4-8 15-4 24 3 8 5 17 10 24 4 6 7 3 9-6l4-13 4 13c2 9 5 12 9 6 5-7 7-16 10-24 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><path className="motion-scaler motion-tool" d="M86 13 66 38 57 44"/><path className="motion-shine shine-one" d="m20 18 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></>,
  fillings: <><path className="motion-tooth" d="M31 25c-8 4-8 15-4 24 3 8 5 17 10 24 4 6 7 3 9-6l4-13 4 13c2 9 5 12 9 6 5-7 7-16 10-24 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><ellipse className="motion-filling" cx="50" cy="34" rx="9" ry="4"/><path className="motion-scaler motion-tool" d="M83 10 61 27 54 31"/></>,
  extraction: <><path className="motion-base" d="M19 71 Q50 84 81 71"/><g className="motion-extract"><path className="motion-tooth" d="M33 31c-7 3-7 12-3 20 3 6 5 14 8 20 3 6 6 3 8-5l4-12 4 12c2 8 5 11 8 5 3-6 5-14 8-20 4-8 4-17-3-20-6-3-11 0-17 3-6-3-11-6-17-3Z"/></g><path className="motion-arrow-up" d="M50 22V9m-5 5 5-5 5 5"/></>,
  pediatric: <><path className="motion-tooth" d="M31 24c-8 4-8 15-4 24 3 8 5 17 10 24 4 6 7 3 9-6l4-13 4 13c2 9 5 12 9 6 5-7 7-16 10-24 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><circle cx="41" cy="42" r="2.5" fill="#141b45"/><circle cx="59" cy="42" r="2.5" fill="#141b45"/><path d="M43 51q7 7 14 0" className="motion-line"/><path className="motion-scaler motion-tool" d="M85 19 70 31 64 31"/></>,
  bonding: <><path className="motion-tooth" d="M27 30q0-12 12-10l11 4 11-4q12-2 12 10l-3 36q-2 12-20 12T30 66Z"/><path className="motion-veneer" d="M34 31q0-5 6-5l10 4 10-4q6 0 6 5l-2 29q-1 7-14 7t-14-7Z"/><path className="motion-shine shine-one" d="m80 18 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></>,
  checkups: <><path className="motion-tooth" d="M31 25c-8 4-8 15-4 24 3 8 5 17 10 24 4 6 7 3 9-6l4-13 4 13c2 9 5 12 9 6 5-7 7-16 10-24 4-9 4-20-4-24-7-4-12 0-19 3-7-3-12-7-19-3Z"/><g className="motion-mirror"><circle cx="65" cy="44" r="13" fill="#d1f5f0" stroke="#16809f" strokeWidth="3"/><path d="m74 54 10 14" className="motion-tool"/></g></>,
};

export const TreatmentMotion: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`treatment-motion ${visible ? 'motion-visible' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" focusable="false">{scenes[serviceId]}</svg>
    </div>
  );
};
