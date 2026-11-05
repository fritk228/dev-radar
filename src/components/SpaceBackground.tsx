"use client";
import { useEffect, useRef } from "react";

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Создаем звезды
    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.3,
      alpha: Math.random(),
      alphaSpeed: 0.005 + Math.random() * 0.01,
    }));

    // Создаем кометы
    const comets = Array.from({ length: 2 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.5, // Начинают полет сверху
      length: 80 + Math.random() * 100,
      speed: 2 + Math.random() * 2,
      angle: Math.PI / 4, // Летят по диагонали (45 градусов)
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Рисуем мерцающие звезды
      stars.forEach((star) => {
        star.alpha += star.alphaSpeed;
        if (star.alpha <= 0 || star.alpha >= 1) star.alphaSpeed *= -1;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.fill();
      });

      // Рисуем кометы
      comets.forEach((comet) => {
        // Хвост кометы (градиент)
        const tailX = comet.x - Math.cos(comet.angle) * comet.length;
        const tailY = comet.y - Math.sin(comet.angle) * comet.length;
        
        const gradient = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY);
        gradient.addColorStop(0, "rgba(168, 85, 247, 0.8)"); // Фиолетовая голова
        gradient.addColorStop(1, "rgba(168, 85, 247, 0)");   // Прозрачный хвост

        ctx.beginPath();
        ctx.moveTo(comet.x, comet.y);
        ctx.lineTo(tailX, tailY);
        ctx.lineWidth = 2;
        ctx.strokeStyle = gradient;
        ctx.stroke();

        // Движение кометы
        comet.x += Math.cos(comet.angle) * comet.speed;
        comet.y += Math.sin(comet.angle) * comet.speed;

        // Если комета улетела за экран, возвращаем её наверх
        if (comet.x > width + comet.length || comet.y > height + comet.length) {
          comet.x = -comet.length;
          comet.y = Math.random() * height * 0.3;
        }
      });

      requestAnimationFrame(draw);
    };

    draw();

    // Обработка ресайза окна
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}