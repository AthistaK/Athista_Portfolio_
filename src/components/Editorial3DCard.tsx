import React, { useEffect, useRef } from 'react';

interface Editorial3DCardProps {
  side: 'left' | 'right' | 'center';
  phase: 'visible' | 'exiting';
  expanded?: boolean;
  reducedMotion: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable interactive editorial 3D card wrapper:
 * - Fixed screen-space alternating slot (left or right edge, leaving center viewport open)
 * - Smooth rAF spring-lerped mouse perspective tilt (±3.8deg max, never shakes/floats)
 * - Multi-layer parallax via CSS variables (--px, --py) on backplate & media frames
 * - Subtle cursor-following warm cream specular highlight sheen
 * - Automatically disabled on touch devices and reduced-motion preference
 */
export const Editorial3DCard: React.FC<Editorial3DCardProps> = ({
  side,
  phase,
  expanded,
  reducedMotion,
  className = '',
  children,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ rx: 0, ry: 0, px: 0, py: 0, mx: 50, my: 50, active: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, px: 0, py: 0, mx: 50, my: 50, active: 0 });
  const rafRef = useRef<number | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    enabledRef.current = fine && !reducedMotion;

    const tick = () => {
      const t = targetRef.current;
      const c = currentRef.current;
      const ease = 0.14;
      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.px += (t.px - c.px) * ease;
      c.py += (t.py - c.py) * ease;
      c.mx += (t.mx - c.mx) * ease;
      c.my += (t.my - c.my) * ease;
      c.active += (t.active - c.active) * 0.1;

      const el = cardRef.current;
      if (el) {
        el.style.setProperty('--rx', `${c.rx.toFixed(3)}deg`);
        el.style.setProperty('--ry', `${c.ry.toFixed(3)}deg`);
        el.style.setProperty('--px', c.px.toFixed(3));
        el.style.setProperty('--py', c.py.toFixed(3));
        el.style.setProperty('--mx', `${c.mx.toFixed(1)}%`);
        el.style.setProperty('--my', `${c.my.toFixed(1)}%`);
        el.style.setProperty('--sheen', c.active.toFixed(3));
      }

      const settled =
        Math.abs(t.rx - c.rx) < 0.004 &&
        Math.abs(t.ry - c.ry) < 0.004 &&
        Math.abs(t.active - c.active) < 0.004;

      if (!settled) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const node = cardRef.current;
    if (!node) return;

    const onMove = (e: PointerEvent) => {
      if (!enabledRef.current || e.pointerType !== 'mouse') return;
      const rect = node.getBoundingClientRect();
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      targetRef.current = {
        rx: -ny * 3.8,
        ry: nx * 3.8,
        px: nx,
        py: ny,
        mx: (nx + 0.5) * 100,
        my: (ny + 0.5) * 100,
        active: 1,
      };
      startLoop();
    };

    const onLeave = () => {
      targetRef.current = { rx: 0, ry: 0, px: 0, py: 0, mx: 50, my: 50, active: 0 };
      startLoop();
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);

    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  const sideCls =
    side === 'center' ? 'slot-center' : side === 'left' ? 'slot-left' : 'slot-right';
  const phaseCls = phase === 'exiting' ? 'is-exiting' : 'is-entering';

  return (
    <div
      ref={cardRef}
      className={`alt-card-slot ${sideCls} ${expanded ? 'is-expanded' : ''} ${phaseCls} ${className}`}
    >
      <div className="alt-card-tilt">
        <div className="alt-card-backplate" aria-hidden="true" />
        <aside className="alt-card-surface">
          <div className="alt-card-sheen" aria-hidden="true" />
          <div className="alt-card-content">{children}</div>
        </aside>
      </div>
    </div>
  );
};
