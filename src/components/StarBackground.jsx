import { useEffect, useRef } from "react";

const rand = (min, max) => Math.random() * (max - min) + min;

const DARK = ["170,200,255", "255,255,255", "255,214,160", "200,170,255"];
const LIGHT = ["55,80,180", "90,70,160", "180,100,30", "120,60,170"];

const isDarkPage = () => {
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  for (const el of [document.documentElement, document.body]) {
    c.fillStyle = getComputedStyle(el).backgroundColor;
    c.fillRect(0, 0, 1, 1);
  }
  const [r, g, b, a] = c.getImageData(0, 0, 1, 1).data;
  if (!a) return document.documentElement.classList.contains("dark");
  return r * 0.3 + g * 0.6 + b * 0.1 < 128;
};

export const StarBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    const mouse = { x: -999, y: -999 };
    let w, h, frame, stars = [], meteors = [];
    let last = performance.now();
    let nextMeteor = 1;
    let themeTimer = 0;
    let dark = isDarkPage();

    const resize = () => {
      const oldW = w;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (oldW === w) return;
      stars = Array.from({ length: Math.min(Math.floor((w * h) / 6000), 350) }, () => {
        const depth = Math.random() ** 2; // most stars are far away
        return {
          x: rand(0, w),
          y: rand(0, h),
          depth,
          r: 0.5 + depth * 1.8,
          color: Math.floor(rand(0, 4)),
          phase: rand(0, Math.PI * 2),
          speed: rand(0.6, 2.5),
        };
      });
    };

    const addMeteor = (x, y, angle) => {
      const v = rand(500, 900);
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0,
        max: rand(0.8, 1.6),
        color: Math.floor(rand(0, 4)),
      });
    };

    const line = (x1, y1, x2, y2, style, width) => {
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const dot = (x, y, r, style) => {
      ctx.fillStyle = style;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      themeTimer += dt;
      if (themeTimer > 0.5) {
        dark = isDarkPage();
        themeTimer = 0;
      }
      const colors = dark ? DARK : LIGHT;
      ctx.clearRect(0, 0, w, h);

      // Drifting nebula clouds
      [["110,70,220", 0.2, 0.3], ["30,150,200", 0.8, 0.7], ["220,70,150", 0.6, 0.15]].forEach(
        ([rgb, px, py], i) => {
          const x = w * px + Math.sin(t * 0.07 + i * 2) * w * 0.1;
          const y = h * py + Math.cos(t * 0.09 + i) * h * 0.1;
          const size = Math.max(w, h) * 0.4;
          const g = ctx.createRadialGradient(x, y, 0, x, y, size);
          g.addColorStop(0, `rgba(${rgb},${dark ? 0.13 : 0.07})`);
          g.addColorStop(1, `rgba(${rgb},0)`);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }
      );

      const wander = touch && !still && mouse.x === -999;
      const fx = wander ? w * (0.5 + 0.38 * Math.sin(t * 0.31)) : mouse.x;
      const fy = wander ? h * (0.5 + 0.35 * Math.sin(t * 0.47)) : mouse.y;
      const near = [];
      for (const s of stars) {
        if (!still) {
          s.x = (s.x + (2 + s.depth * 14) * dt) % w;
          s.y = (s.y - (1 + s.depth * 5) * dt + h) % h;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(t * s.speed + s.phase);
        const color = colors[s.color];

        if (s.depth > 0.6) {
          dot(s.x, s.y, s.r * 4, `rgba(${color},${0.1 * twinkle})`);
          const flare = s.r * 5 * twinkle;
          line(s.x - flare, s.y, s.x + flare, s.y, `rgba(${color},0.3)`, 0.6);
          line(s.x, s.y - flare, s.x, s.y + flare, `rgba(${color},0.3)`, 0.6);
        }
        dot(s.x, s.y, s.r, `rgba(${color},${twinkle})`);

        const d = Math.hypot(s.x - fx, s.y - fy);
        if (d < 160) near.push({ ...s, d });
      }

      near.forEach((a, i) => {
        const color = colors[a.color];
        line(a.x, a.y, fx, fy, `rgba(${color},${(1 - a.d / 160) * 0.35})`, 0.7);
        for (const b of near.slice(i + 1)) {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 90) line(a.x, a.y, b.x, b.y, `rgba(${color},${(1 - d / 90) * 0.6})`, 0.8);
        }
      });

      // Shooting stars with fading gradient tails
      nextMeteor -= dt;
      if (!still && nextMeteor <= 0) {
        addMeteor(rand(0, w * 0.8), rand(0, h * 0.35), rand(0.35, 0.75));
        nextMeteor = rand(0.8, 3);
      }
      meteors = meteors.filter((m) => (m.life += dt) < m.max);
      ctx.lineCap = "round";
      for (const m of meteors) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const fade = Math.sin((m.life / m.max) * Math.PI);
        const tx = m.x - m.vx * 0.22;
        const ty = m.y - m.vy * 0.22;
        const color = colors[m.color];
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(${color},${fade})`);
        g.addColorStop(1, `rgba(${color},0)`);
        line(m.x, m.y, tx, ty, g, 2.5);
        dot(m.x, m.y, 7, `rgba(${color},${fade * 0.25})`);
        dot(m.x, m.y, 2, `rgba(${color},${fade})`);
      }

      frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };
    const onTouch = (e) => onMove(e.touches[0]);
    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onLeave);
    window.addEventListener("touchcancel", onLeave);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onLeave);
      window.removeEventListener("touchcancel", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};