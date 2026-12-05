import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Renders children at a fixed design size and scales them to fit the
 * available width — used to show real, live screens as previews.
 */
export function ScaledFrame({
  width,
  height,
  children,
  className,
  interactive = true,
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cn('relative w-full overflow-hidden', className)} style={{ height: height * scale }}>
      {scale > 0 && (
        <div
          className={cn('absolute left-0 top-0 origin-top-left', !interactive && 'pointer-events-none select-none')}
          style={{ width, height, transform: `scale(${scale})` }}
          aria-hidden={!interactive || undefined}
        >
          {children}
        </div>
      )}
    </div>
  );
}
