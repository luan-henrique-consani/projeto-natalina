"use client";
import { useEffect, useRef } from "react";

function random(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function sparkle(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - r);
  for (const [a, b] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ])
    c.quadraticCurveTo(x, y, x + a * r * 0.74, y + b * r);
  c.fill();
}

function sky() {
  const rand = random(485);
  const flakes = Array.from({ length: 720 }, () => [
    rand(),
    rand(),
    rand(),
    rand(),
  ]);
  return (c, w, h, t) => {
    flakes
      .slice(0, Math.max(120, (w * h) / 2600))
      .forEach(([x, y, z, s], i) => {
        const left = x * w + Math.sin(t * 0.28 + y * 120) * 10;
        const top = ((y * h + t * (3 + z * 12)) % (h + 16)) - 8;
        c.globalAlpha =
          (0.24 + s * 0.7) * (0.8 + 0.2 * Math.sin(t * 1.3 + x * 50));
        if (i % 16 === 0) {
          c.shadowBlur = 10;
          c.shadowColor = "#ffd180";
          sparkle(c, x * w, y * h, 3 + z * 6, "#ffda94");
          c.shadowBlur = 0;
        } else {
          c.fillStyle = i % 7 ? "#e1f4ff" : "#fada9d";
          if (z > 0.92) {
            c.shadowBlur = 7;
            c.shadowColor = "#cfedff";
          }
          c.beginPath();
          c.arc(left, top, 0.5 + z ** 4 * 1.8, 0, 7);
          c.fill();
          c.shadowBlur = 0;
        }
      });
    c.globalAlpha = 1;
  };
}

function tree() {
  const rand = random(21),
    points = [],
    dust = [];
  const chars = "*+x/\\^#%:;~o=<>*";
  for (let level = 0; level < 5; level++) {
    const height = 102 + level * 11;
    for (let row = 0; row < height / 9; row++) {
      const f = (row * 9) / height;
      const r = (17 + level * 23) * (1 - f) + (58 + level * 30) * f;
      const count = Math.floor(r * 0.69);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * 2 * Math.PI + rand() * 0.025;
        points.push({
          a,
          r: r * (0.93 + rand() * 0.1),
          y: 81 + level * 51 + row * 9 + rand() * 3,
          char: chars[Math.floor(rand() * chars.length)],
          k: rand(),
          light: rand(),
          level,
        });
      }
    }
  }
  for (let i = 0; i < 200; i++) dust.push([rand() * 380 - 190, rand(), rand()]);
  return (c, w, h, t) => {
    c.save();
    c.scale(w / 500, h / 500);
    c.translate(250, 0);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 15px monospace";
    c.fillStyle = "#c89157";
    for (let j = 0; j < 4; j++) c.fillText("|||||", 0, 447 + j * 9);
    for (const [x, y, z] of dust) {
      c.globalAlpha = z * 0.85;
      c.fillStyle = "#98d8d2";
      c.fillRect(
        x,
        473 + (y - 0.5) * 34 * (1 - Math.abs(x) / 195),
        z * 2,
        z * 2,
      );
    }
    c.globalAlpha = 1;
    const spin = t * 0.17;
    const dots = [];
    for (const p of points) {
      const a = p.a + spin,
        depth = Math.cos(a);
      if (depth < -0.08) continue;
      const x = Math.sin(a) * p.r,
        y = p.y + depth * p.r * 0.17 + Math.sin(p.a * 9) * 3;
      const shade = p.k * 0.54 + 0.34 * depth + 0.12 * Math.sin(a * 7);
      const color =
        shade < 0.21
          ? "#147569"
          : shade < 0.39
            ? "#24a486"
            : shade < 0.65
              ? "#42d9a3"
              : shade < 0.79
                ? "#78f7bd"
                : "#c2ffdf";
      c.font = "bold 13px monospace";
      c.fillStyle = color;
      c.fillText(p.char, x, y);
      if (p.light < 0.026 && depth > 0.06) dots.push([x, y, p.light, p.k]);
    }
    for (let j = 0; j < 4; j++) {
      const r = 52 + j * 30;
      for (let i = -1.45; i < 1.46; i += 7 / r) {
        const x = Math.sin(i) * r,
          y = 169 + j * 69 + Math.cos(i) * r * 0.21 + x * 0.24;
        c.shadowColor = "#ffac35";
        c.shadowBlur = 8;
        c.fillStyle = "#ffe59c";
        c.font = "bold 14px monospace";
        c.fillText(Math.cos(i * 15 + spin * 6) > 0.55 ? "*" : "·", x, y);
      }
    }
    for (const [x, y, l, k] of dots) {
      c.shadowColor = l < 0.011 ? "#ff3030" : "#ffb300";
      c.shadowBlur = 11;
      c.fillStyle = l < 0.011 ? "#ff635e" : "#fff1a6";
      c.globalAlpha = 0.82 + 0.18 * Math.sin(t * 2 + k * 78);
      c.font = "bold " + (l < 0.011 ? 17 : 15) + "px monospace";
      c.fillText(l < 0.011 ? "@" : "*", x, y);
    }
    c.globalAlpha = 1;
    c.shadowColor = "#ffbd4f";
    c.shadowBlur = 22;
    c.fillStyle = "#ffe698";
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5,
        r = i % 2 ? 14 : 33;
      c.lineTo(Math.sin(a) * r, 51 - Math.cos(a) * r);
    }
    c.closePath();
    c.fill();
    c.fill();
    sparkle(c, 0, 50, 17, "#fffbd7");
    for (const [x, y, r] of [
      [-98, 102, 9],
      [109, 165, 7],
      [-155, 265, 11],
      [170, 325, 10],
      [-65, 50, 4],
      [72, 86, 5],
      [-191, 382, 5],
    ])
      sparkle(c, x, y, r * (1 + 0.2 * Math.cos(t * 2 + x)), "#ffdc8a");
    c.restore();
  };
}

export default function Scene({ background = false, paused = false }) {
  const ref = useRef(null),
    elapsed = useRef(0);
  useEffect(() => {
    const el = ref.current,
      c = el.getContext("2d"),
      draw = background ? sky() : tree();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame,
      last = -100,
      visible = true;
    function paint(time) {
      if (time - last >= 40) {
        if (last >= 0 && !paused && !reduced.matches)
          elapsed.current += Math.min(time - last, 100);
        last = time;
        const w = el.clientWidth,
          h = el.clientHeight,
          d = Math.min(devicePixelRatio, 2);
        if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) {
          el.width = w * d;
          el.height = h * d;
        }
        c.setTransform(d, 0, 0, d, 0, 0);
        c.clearRect(0, 0, w, h);
        draw(c, w, h, reduced.matches ? 0 : elapsed.current / 1000);
      }
      if (!paused && !reduced.matches && visible)
        frame = requestAnimationFrame(paint);
    }
    function start() {
      cancelAnimationFrame(frame);
      last = -100;
      if (visible) paint(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(el);
    reduced.addEventListener("change", start);
    window.addEventListener("resize", start);
    start();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", start);
      reduced.removeEventListener("change", start);
    };
  }, [background, paused]);
  return (
    <canvas
      className={background ? "sky" : "tree"}
      ref={ref}
      aria-hidden={background}
      role={background ? undefined : "img"}
      aria-label={
        background
          ? undefined
          : "Árvore de Natal em ASCII com uma estrela dourada"
      }
    />
  );
}
