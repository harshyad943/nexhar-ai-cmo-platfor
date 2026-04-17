"use client";

import { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDark, setIsDark] = useState(true);
  const animationFrameRef = useRef<number>();
  const pointsRef = useRef<Point[]>([]);
  const dimensionsRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    // Detect theme changes
    const checkTheme = () => {
      const htmlElement = document.documentElement;
      const isDarkMode = htmlElement.classList.contains('dark') || 
                        (!htmlElement.classList.contains('light') && 
                         window.matchMedia('(prefers-color-scheme: dark)').matches);
      setIsDark(isDarkMode);
    };

    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      dimensionsRef.current.w = canvas.width = window.innerWidth;
      dimensionsRef.current.h = canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      const { w, h } = dimensionsRef.current;
      pointsRef.current = [];
      const num = Math.floor((w * h) / 8000);
      for (let i = 0; i < num; i++) {
        pointsRef.current.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
        });
      }
    };

    const draw = () => {
      const { w, h } = dimensionsRef.current;
      const points = pointsRef.current;
      
      ctx.clearRect(0, 0, w, h);
      
      const color = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)";
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.lineWidth = 0.3;
            ctx.stroke();
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      id="network-bg"
      className="fixed top-0 left-0 w-screen h-screen pointer-events-none"
      style={{ 
        zIndex: -1,
        background: 'transparent'
      }}
    />
  );
}