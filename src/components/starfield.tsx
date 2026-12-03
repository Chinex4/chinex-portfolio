import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; tw: number; hue: number };

/**
 * Canvas starfield with depth. Stars drift slowly toward the viewer and the
 * whole field leans away from the pointer for a parallax feel. Pauses when
 * off-screen; renders a single still frame for reduced-motion users.
 */
const Starfield = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const spawn = (z = Math.random()): Star => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z,
      r: Math.random() * 1.1 + 0.25,
      tw: Math.random() * Math.PI * 2,
      hue: Math.random(),
    });

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(520, Math.floor((width * height) / 2600));
      stars = Array.from({ length: count }, () => spawn());
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      const cx = width / 2 - pointer.x * 40;
      const cy = height / 2 - pointer.y * 40;
      const scale = Math.max(width, height) * 0.5;

      for (const star of stars) {
        if (!reduced) {
          star.z -= 0.00055;
          if (star.z <= 0.02) Object.assign(star, spawn(1));
        }
        const depth = 1 / star.z;
        const sx = cx + star.x * scale * depth * 0.35;
        const sy = cy + star.y * scale * depth * 0.35;
        if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) {
          if (!reduced) Object.assign(star, spawn(1));
          continue;
        }
        const near = 1 - star.z;
        const twinkle = 0.65 + Math.sin(t * 0.002 + star.tw) * 0.35;
        const alpha = Math.min(1, near * 1.3) * twinkle;
        const radius = star.r * (0.4 + near * 1.6);
        ctx.beginPath();
        ctx.fillStyle =
          star.hue > 0.93
            ? `rgba(255,150,100,${alpha})`
            : star.hue > 0.86
              ? `rgba(160,215,255,${alpha})`
              : `rgba(236,232,223,${alpha})`;
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.tx = event.clientX / window.innerWidth - 0.5;
      pointer.ty = event.clientY / window.innerHeight - 0.5;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      draw(0);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default Starfield;
