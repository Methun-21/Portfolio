import { useEffect, useRef } from "react";

interface NodeDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: "amber" | "teal";
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(54, Math.max(26, Math.floor((width * height) / 26000)));
    const dots: NodeDot[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.2 + Math.random() * 1.7,
      hue: i % 2 === 0 ? "amber" : "teal",
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!reduced) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > width) d.vx *= -1;
          if (d.y < 0 || d.y > height) d.vy *= -1;

          // Subtle magnetic drift toward cursor
          const mdx = mouse.x - d.x;
          const mdy = mouse.y - d.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 180 && mdist > 0) {
            d.x += (mdx / mdist) * 0.25;
            d.y += (mdy / mdist) * 0.25;
          }
        }

        // Connect nearby nodes
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = d.x - b.x;
          const dy = d.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.16;
            ctx.strokeStyle =
              d.hue === "amber"
                ? `rgba(245, 158, 11, ${alpha})`
                : `rgba(20, 184, 166, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Connect node to cursor
        const cdx = mouse.x - d.x;
        const cdy = mouse.y - d.y;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist < 160) {
          const alpha = (1 - cdist / 160) * 0.32;
          ctx.strokeStyle = `rgba(251, 191, 36, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle =
          d.hue === "amber"
            ? "rgba(251, 191, 36, 0.55)"
            : "rgba(45, 212, 191, 0.55)";
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-75"
    />
  );
}
