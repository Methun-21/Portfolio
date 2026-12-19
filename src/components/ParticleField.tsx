import { useEffect, useRef } from "react";

interface NodeDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: "amber" | "teal";
}

interface PulseRing {
  x: number;
  y: number;
  r: number;
  alpha: number;
  hue: "amber" | "teal";
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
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

    const count = Math.min(60, Math.max(28, Math.floor((width * height) / 24000)));
    const dots: NodeDot[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.2 + Math.random() * 1.9,
      hue: i % 2 === 0 ? "amber" : "teal",
    }));

    const rings: PulseRing[] = [];
    const sparks: Spark[] = [];
    const mouse = { x: -9999, y: -9999 };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      if (reduced) return;
      const hue = Math.random() > 0.5 ? "amber" : "teal";
      rings.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.65, hue });
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        const spd = 1.6 + Math.random() * 2.8;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          hue: i % 2 === 0 ? "amber" : "teal",
        });
      }
    };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("click", onClick, { passive: true });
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

          const mdx = mouse.x - d.x;
          const mdy = mouse.y - d.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 190 && mdist > 0) {
            d.x += (mdx / mdist) * 0.3;
            d.y += (mdy / mdist) * 0.3;
          }
        }

        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = d.x - b.x;
          const dy = d.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.18;
            ctx.strokeStyle =
              d.hue === "amber"
                ? `rgba(245, 158, 11, ${alpha})`
                : `rgba(20, 184, 166, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const cdx = mouse.x - d.x;
        const cdy = mouse.y - d.y;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist < 170) {
          const alpha = (1 - cdist / 170) * 0.36;
          ctx.strokeStyle =
            d.hue === "amber"
              ? `rgba(251, 191, 36, ${alpha})`
              : `rgba(45, 212, 191, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle =
          d.hue === "amber"
            ? "rgba(251, 191, 36, 0.6)"
            : "rgba(45, 212, 191, 0.6)";
        ctx.fill();
      }

      // Click pulse rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += 3.2;
        ring.alpha -= 0.018;
        if (ring.alpha <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring.hue === "amber"
            ? `rgba(245, 158, 11, ${ring.alpha})`
            : `rgba(20, 184, 166, ${ring.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Click radial sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.028;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8 * s.life, 0, Math.PI * 2);
        ctx.fillStyle =
          s.hue === "amber"
            ? `rgba(253, 230, 138, ${s.life})`
            : `rgba(94, 234, 212, ${s.life})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}
