
"use client";

import { useEffect, useRef } from "react";

interface Circle {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
}

interface ParticlesProps {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
}

const FIXED_COLOR = "82, 49, 158";

const FRAME_DURATION = 1000 / 60;
const MAX_DPR = 2;
const EDGE_FADE_DISTANCE = 20;

export default function Particles({
  className = "",
  quantity = 30,
  staticity = 50,
  ease = 50,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!ctx) return;

    // Безопасные настройки.
    const count = Math.min(
      200,
      Math.max(
        0,
        Math.floor(Number.isFinite(quantity) ? quantity : 30),
      ),
    );

    const safeStaticity = Math.max(
      1,
      Number.isFinite(staticity) ? staticity : 50,
    );

    const safeEase = Math.max(
      1,
      Number.isFinite(ease) ? ease : 50,
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const mouseQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    // Размеры canvas в CSS-пикселях.
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Состояние анимации.
    let circles: Circle[] = [];
    let animationFrame = 0;
    let previousTime = 0;

    // Координаты мыши.
    let mouseX = 0;
    let mouseY = 0;

    // ─────────────────────────────────────────────────────────
    // CREATE PARTICLE
    // ─────────────────────────────────────────────────────────

    const createCircle = (): Circle => ({
      x: Math.random() * Math.max(width, 1),
      y: Math.random() * Math.max(height, 1),

      translateX: 0,
      translateY: 0,

      size: Math.floor(Math.random() * 2) + 1,

      alpha: 0,

      targetAlpha: Number(
        (Math.random() * 0.6 + 0.1).toFixed(1),
      ),

      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2,

      magnetism: 0.1 + Math.random() * 4,
    });

    // ─────────────────────────────────────────────────────────
    // DRAW PARTICLES
    // ─────────────────────────────────────────────────────────

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const circle of circles) {
        if (circle.alpha <= 0) continue;

        ctx.beginPath();

        ctx.arc(
          circle.x + circle.translateX,
          circle.y + circle.translateY,
          circle.size,
          0,
          Math.PI * 2,
        );

        ctx.fillStyle =
          `rgba(${FIXED_COLOR}, ${circle.alpha})`;

        ctx.fill();
      }
    };

    // ─────────────────────────────────────────────────────────
    // RESIZE CANVAS
    // ─────────────────────────────────────────────────────────

    const resize = () => {
      const rect = container.getBoundingClientRect();

      const nextWidth = Math.max(
        0,
        Math.round(rect.width),
      );

      const nextHeight = Math.max(
        0,
        Math.round(rect.height),
      );

      const nextDpr = Math.min(
        Math.max(window.devicePixelRatio || 1, 1),
        MAX_DPR,
      );

      if (
        width === nextWidth &&
        height === nextHeight &&
        dpr === nextDpr
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Полностью устанавливаем transform.
      // Это исключает накопление scale после resize.
      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0,
      );

      // При изменении размера создаём частицы заново.
      circles = Array.from(
        { length: count },
        createCircle,
      );

      // При reduced-motion показываем неподвижный фон.
      if (motionQuery.matches) {
        for (const circle of circles) {
          circle.alpha = circle.targetAlpha;
        }
      }

      draw();
    };

    // ─────────────────────────────────────────────────────────
    // ANIMATION FRAME
    // ─────────────────────────────────────────────────────────

    const animate = (time: number) => {
      animationFrame = 0;

      if (
        document.hidden ||
        motionQuery.matches ||
        width <= 0 ||
        height <= 0
      ) {
        return;
      }

      // Нормализация времени относительно 60 FPS.
      // На 120 FPS dt примерно 0.5.
      // На 60 FPS dt примерно 1.
      // Это сохраняет одинаковую скорость движения.
      const dt =
        previousTime === 0
          ? 1
          : Math.min(
              Math.max(
                (time - previousTime) / FRAME_DURATION,
                0,
              ),
              2.5,
            );

      previousTime = time;

      // Плавность притяжения к курсору.
      const follow =
        1 - Math.pow(1 - 1 / safeEase, dt);

      for (let i = circles.length - 1; i >= 0; i--) {
        const circle = circles[i];

        const x =
          circle.x + circle.translateX;

        const y =
          circle.y + circle.translateY;

        const left = x - circle.size;
        const right = width - x - circle.size;
        const top = y - circle.size;
        const bottom = height - y - circle.size;

        const closestEdge = Math.min(
          left,
          right,
          top,
          bottom,
        );

        // Затухание частиц у границ canvas.
        const edgeFade = Math.min(
          1,
          Math.max(
            0,
            closestEdge / EDGE_FADE_DISTANCE,
          ),
        );

        if (edgeFade >= 1) {
          circle.alpha = Math.min(
            circle.alpha + 0.02 * dt,
            circle.targetAlpha,
          );
        } else {
          circle.alpha =
            circle.targetAlpha * edgeFade;
        }

        // Независимое от FPS движение.
        circle.x += circle.dx * dt;
        circle.y += circle.dy * dt;

        // Притяжение к курсору.
        const targetX =
          mouseX * (circle.magnetism / safeStaticity);

        const targetY =
          mouseY * (circle.magnetism / safeStaticity);

        circle.translateX +=
          (targetX - circle.translateX) * follow;

        circle.translateY +=
          (targetY - circle.translateY) * follow;

        // Создаём новую частицу, если старая вышла за экран.
        if (
          circle.x < -circle.size ||
          circle.x > width + circle.size ||
          circle.y < -circle.size ||
          circle.y > height + circle.size
        ) {
          circles[i] = createCircle();
        }
      }

      draw();

      animationFrame =
        window.requestAnimationFrame(animate);
    };

    // ─────────────────────────────────────────────────────────
    // START / STOP
    // ─────────────────────────────────────────────────────────

    const start = () => {
      if (
        animationFrame ||
        document.hidden ||
        motionQuery.matches ||
        width <= 0 ||
        height <= 0
      ) {
        return;
      }

      previousTime = 0;

      animationFrame =
        window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }

      previousTime = 0;
    };

    // ─────────────────────────────────────────────────────────
    // MOUSE INTERACTION
    // ─────────────────────────────────────────────────────────

    const handlePointerMove = (
      event: PointerEvent,
    ) => {
      if (event.pointerType !== "mouse") return;

      const rect = canvas.getBoundingClientRect();

      const x =
        event.clientX - rect.left - width / 2;

      const y =
        event.clientY - rect.top - height / 2;

      const inside =
        x >= -width / 2 &&
        x <= width / 2 &&
        y >= -height / 2 &&
        y <= height / 2;

      if (inside) {
        mouseX = x;
        mouseY = y;
      } else {
        mouseX = 0;
        mouseY = 0;
      }
    };

    // ─────────────────────────────────────────────────────────
    // VISIBILITY
    // ─────────────────────────────────────────────────────────

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    // ─────────────────────────────────────────────────────────
    // REDUCED MOTION
    // ─────────────────────────────────────────────────────────

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stop();

        // Статичные частицы вместо анимации.
        for (const circle of circles) {
          circle.alpha = circle.targetAlpha;
        }

        draw();
      } else {
        start();
      }
    };

    // ─────────────────────────────────────────────────────────
    // INITIALIZATION
    // ─────────────────────────────────────────────────────────

    resize();

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);

    // Дополнительно отслеживаем изменение viewport и DPR.
    window.addEventListener("resize", resize, {
      passive: true,
    });

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    );

    motionQuery.addEventListener(
      "change",
      handleMotionChange,
    );

    if (mouseQuery.matches) {
      window.addEventListener(
        "pointermove",
        handlePointerMove,
        { passive: true },
      );
    }

    if (!motionQuery.matches) {
      start();
    }

    // ─────────────────────────────────────────────────────────
    // CLEANUP
    // ─────────────────────────────────────────────────────────

    return () => {
      stop();

      resizeObserver.disconnect();

      window.removeEventListener("resize", resize);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );

      motionQuery.removeEventListener(
        "change",
        handleMotionChange,
      );

      window.removeEventListener(
        "pointermove",
        handlePointerMove,
      );

      circles = [];
    };
  }, [quantity, staticity, ease]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />
    </div>
  );
}
