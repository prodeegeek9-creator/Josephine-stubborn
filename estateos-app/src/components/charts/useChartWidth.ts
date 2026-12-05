import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Measures the chart container so the SVG is drawn 1:1 in CSS pixels —
 * text stays legible instead of scaling with the viewBox.
 * (clientWidth ignores CSS transforms, so scaled previews keep proportions.)
 */
export function useChartWidth<T extends HTMLElement>(fallback = 300) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => el.clientWidth && setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}
