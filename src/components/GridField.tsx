import { useEffect, useRef } from 'react';

const GAP = 30;
const REACH = 190;

/** One fixed canvas of bits that light up around the cursor, with a slow scan wave. */
export function GridField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    const mouse = { x: -999, y: -999 };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '11px monospace';
      const wave = still ? -999 : ((t / 9) % (h + 600)) - 300;
      for (let x = GAP / 2; x < w; x += GAP) {
        for (let y = GAP / 2; y < h; y += GAP) {
          const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / REACH);
          const scan = Math.max(0, 1 - Math.abs(y - wave) / 90);
          const glow = Math.max(near, scan * 0.35);
          ctx.fillStyle = glow > 0.02
            ? `rgba(52, 211, 153, ${0.1 + glow * 0.7})`
            : 'rgba(255, 255, 255, 0.09)';
          if (near > 0.12) {
            const bit = (Math.abs(Math.floor(Math.sin(x * 12.9 + y * 78.2) * 43758 + t / 400)) % 2).toString();
            ctx.fillText(bit, x - 3, y + 4);
          } else {
            ctx.fillRect(x, y, 1.5, 1.5);
          }
        }
      }
    };

    const loop = (t: number) => {
      // ~30fps is plenty for a background
      if (t - last > 32) {
        draw(t);
        last = t;
      }
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    // Also feeds the card spotlight effect
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const card = (e.target as Element).closest?.('[data-slot="card"]') as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };

    resize();
    if (!still) frame = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}
