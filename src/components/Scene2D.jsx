import { useEffect, useRef } from 'react';

/**
 * The no-WebGL hero: the same knot drawn as a projected wireframe on a 2D
 * canvas, with drifting glow dots, mouse parallax and a scroll fade. It is a
 * deliberate piece of the design, not a placeholder.
 */
export default function Scene2D({ animate = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = true;

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const scroll = { p: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const h = window.innerHeight || 1;
      scroll.p = Math.min(1, Math.max(0, window.scrollY / h));
    };

    // torus knot points, pre-computed once
    const STEPS = 240;
    const RINGS = 7;
    const knot = [];
    for (let r = 0; r < RINGS; r += 1) {
      const ring = [];
      const wobble = 0.1 + r * 0.045;
      for (let i = 0; i <= STEPS; i += 1) {
        const t = (i / STEPS) * Math.PI * 2;
        const p = 2;
        const q = 3;
        const rr = 1 + 0.34 * Math.cos(q * t);
        ring.push({
          x: rr * Math.cos(p * t) * (1 + wobble * Math.sin(r * 1.3)),
          y: rr * Math.sin(p * t) * (1 + wobble * Math.cos(r * 1.1)),
          z: 0.34 * Math.sin(q * t) * (1 + wobble * 0.6),
        });
      }
      knot.push(ring);
    }

    const dots = Array.from({ length: 46 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random(),
      size: 0.6 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.5 ? '43, 232, 255' : '255, 59, 212',
    }));

    const project = (point, cosY, sinY, cosX, sinX, scale, cx, cy) => {
      const x1 = point.x * cosY - point.z * sinY;
      const z1 = point.x * sinY + point.z * cosY;
      const y1 = point.y * cosX - z1 * sinX;
      const z2 = point.y * sinX + z1 * cosX;
      const depth = 3.4 + z2;
      const k = (scale * 2.6) / depth;
      return { x: cx + x1 * k, y: cy + y1 * k, z: z2 };
    };

    const draw = (time) => {
      if (!running) return;
      const w = width;
      const h = height;
      ctx.clearRect(0, 0, w, h);

      eased.x += (pointer.x - eased.x) * 0.06;
      eased.y += (pointer.y - eased.y) * 0.06;

      const cx = w * 0.62 + eased.x * w * 0.045;
      const cy = h * 0.5 - eased.y * h * 0.05;
      const scale = Math.min(w, h) * 0.5 * (1 - scroll.p * 0.28);
      const rotY = time * 0.00016 + eased.x * 0.35;
      const rotX = Math.sin(time * 0.00012) * 0.28 - eased.y * 0.22;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // glow behind the form
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.5);
      glow.addColorStop(0, 'rgba(43, 232, 255, 0.16)');
      glow.addColorStop(0.45, 'rgba(255, 59, 212, 0.09)');
      glow.addColorStop(1, 'rgba(6, 7, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // the knot, one path per ring
      knot.forEach((ring, ringIndex) => {
        ctx.beginPath();
        for (let i = 0; i < ring.length; i += 1) {
          const p = project(ring[i], cosY, sinY, cosX, sinX, scale, cx, cy);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        const alpha = Math.max(0.1, 0.5 - ringIndex * 0.055);
        const magenta = ringIndex === 2;
        ctx.strokeStyle = magenta
          ? `rgba(255, 120, 226, ${alpha * 0.75})`
          : `rgba(130, 231, 255, ${alpha})`;
        ctx.lineWidth = ringIndex === 0 ? 1.9 : 0.9;
        ctx.stroke();
      });

      // bright nodes along the main curve
      const main = knot[0];
      for (let i = 0; i < main.length; i += 6) {
        const p = project(main[i], cosY, sinY, cosX, sinX, scale, cx, cy);
        const a = Math.max(0.1, Math.min(0.95, (p.z + 1.2) / 2.2));
        ctx.beginPath();
        ctx.fillStyle = `rgba(43, 232, 255, ${a * 0.75})`;
        ctx.arc(p.x, p.y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // drifting dots
      dots.forEach((dot) => {
        const drift = Math.sin(time * 0.0004 + dot.phase) * 0.02;
        const px = (dot.x + drift) * w * 0.5 + w * 0.5;
        const py = (dot.y + drift * 0.6) * h * 0.5 + h * 0.5;
        const size = dot.size * (0.6 + dot.z * 0.9);
        const alpha = 0.12 + dot.z * 0.35;
        const g = ctx.createRadialGradient(px, py, 0, px, py, size * 6);
        g.addColorStop(0, `rgba(${dot.hue}, ${alpha})`);
        g.addColorStop(1, `rgba(${dot.hue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, size * 6, 0, Math.PI * 2);
        ctx.fill();
      });

      if (animate) frame = window.requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    frame = window.requestAnimationFrame(draw);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block', width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  );
}
