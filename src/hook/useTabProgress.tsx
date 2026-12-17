'use client';

import { useEffect, useRef, useState } from 'react';

export default function useTabProgress(
  activeIndex: number,
  duration = 1200, // ms
) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    setProgress(0);

    const start = performance.now();

    const animate = (time: number) => {
      const elapsed = time - start;
      const percent = Math.min((elapsed / duration) * 100, 100);
      setProgress(percent);

      if (percent < 100) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [activeIndex, duration]);

  return progress;
}
