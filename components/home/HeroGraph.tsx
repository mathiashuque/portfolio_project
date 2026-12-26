"use client";

import { useEffect, useRef } from "react";

const LINK_DISTANCE = 150;
const CURSOR_RADIUS = 170;
/** One node per this many square pixels, up to MAX_NODES. */
const AREA_PER_NODE = 15_000;
const MAX_NODES = 90;
const MAX_SPEED = 0.22;

type Node = { x: number; y: number; vx: number; vy: number };

/**
 * Decorative graph behind the hero. Nodes drift, close ones are linked, and
 * the part around the cursor lights up. It stops while off screen, and stays
 * still for visitors who prefer reduced motion.
 */
export default function HeroGraph() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let base = "";
    let accent = "";
    let visible = true;
    let frame = 0;

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      base = style.getPropertyValue("--graph").trim();
      accent = style.getPropertyValue("--accent").trim();
    };

    const resize = () => {
      const previousWidth = width;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Mobile browsers resize the height while scrolling: keep the nodes then.
      if (width === previousWidth) return;
      const count = Math.min(
        MAX_NODES,
        Math.round((width * height) / AREA_PER_NODE),
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2 * MAX_SPEED,
        vy: (Math.random() - 0.5) * 2 * MAX_SPEED,
      }));
    };

    const move = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }
    };

    /** 0 far from the cursor, 1 right under it. */
    const heat = (x: number, y: number) =>
      Math.max(0, 1 - Math.hypot(x - cursor.x, y - cursor.y) / CURSOR_RADIUS);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;

          const closeness = 1 - distance / LINK_DISTANCE;
          const h = heat((a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.strokeStyle =
            h > 0
              ? `rgb(${accent} / ${closeness * (0.35 + h * 0.65)})`
              : `rgb(${base} / ${closeness * 0.42})`;
          ctx.lineWidth = 1 + h;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        const h = heat(a.x, a.y);
        ctx.fillStyle = h > 0 ? `rgb(${accent})` : `rgb(${base} / 0.7)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2.2 + h * 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = () => {
      move();
      draw();
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !reducedMotion.matches)
        frame = requestAnimationFrame(tick);
      else draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      cursor.x = event.clientX - rect.left;
      cursor.y = event.clientY - rect.top;
      if (reducedMotion.matches && visible) draw();
    };

    readColors();
    resize();
    update();

    const themeObserver = new MutationObserver(() => {
      readColors();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    visibility.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-dvh mask-[linear-gradient(to_bottom,black_70%,transparent)]"
    >
      {/* Second mask: keeps the graph quiet behind the text. */}
      <canvas
        ref={canvasRef}
        className="h-full w-full mask-[radial-gradient(ellipse_46%_44%_at_50%_44%,rgb(0_0_0/0.3)_35%,black)]"
      />
    </div>
  );
}
