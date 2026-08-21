import { useState, useEffect, useRef } from 'react';
import logoSrc from '../assets/images/logo.png';
import heroBgSrc from '../assets/images/hero-bg.jpg';
import authorPhotoSrc from '../assets/images/author-photo.jpg';
import bookHeroSrc from '../assets/images/book-hero.png';

/* ─────────────────────────────────────────────────────────
   JustMarriedBooth-Exact Loading Architecture (Ultra Responsive)
   ✦ 0ms Instant Load (Zero Blank Screen Delay)
   ✦ Centered Progress Track & Expanding Gold Fill
   ✦ Gliding Saturn Planet Icon moving along the track line
   ✦ Large Elegant % Counter above the line (0% → 100%)
   ✦ "Loading..." Label below the left side of the line
   ✦ Smooth Atmospheric Progress Engine (Never hangs)
   ✦ Fade & Curtain Transition into Home Page
───────────────────────────────────────────────────────── */

const ASSETS = [heroBgSrc, authorPhotoSrc, bookHeroSrc];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Instant Canvas Starfield Background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random() * 0.6 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.005,
    }));

    let lastTime = performance.now();
    const render = (now) => {
      const delta = now - lastTime;
      lastTime = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.phase += star.speed;
        const currentAlpha = star.alpha * (0.3 + (Math.sin(star.phase) + 1) * 0.35);
        ctx.beginPath();
        ctx.arc(star.x * canvas.width, star.y * canvas.height, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.fill();
      });

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Preload key images in background without blocking frame 0 render
  useEffect(() => {
    ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Atmospheric Smooth Counter (0% -> 100%)
  useEffect(() => {
    const duration = 2000; // 2.0s smooth transition
    const startTime = performance.now();

    const updateProgress = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Hold briefly at 100% then execute JustMarriedBooth fade/slide transition
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 800);
        }, 200);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#04050e] font-sans select-none transition-opacity duration-700 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Atmospheric Ambient Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#f5a623]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#4da6ff]/10 blur-[100px] pointer-events-none" />

      {/* Header: Logo + EST 2024 */}
      <div className="absolute top-5 left-5 sm:top-8 sm:left-12 z-20 flex items-center gap-3">
        <img src={logoSrc} alt="Adam of Dadam" className="h-8 sm:h-12 w-auto drop-shadow-[0_0_20px_rgba(245,166,35,0.35)]" />
      </div>

      <div className="absolute top-6 right-5 sm:top-8 sm:right-12 z-20 font-mono text-[9px] sm:text-xs tracking-[0.35em] text-white/40 uppercase">
        EST. 2024
      </div>

      {/* ─────────────────────────────────────────────────────────────
         JUST MARRIED BOOTH EXACT LAYOUT STRUCTURE (Fully Responsive)
         • Percentage above the track line
         • Track line centered with expanding fill
         • Animated Saturn gliding along the track
         • "Loading..." below the left side of the track line
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-20 w-full max-w-[764px] px-5 sm:px-10 flex flex-col">
        {/* Percentage Number (Above Track Line) */}
        <div className="flex items-baseline justify-start mb-2 sm:mb-3">
          <span className="font-serif font-extrabold text-white text-4xl sm:text-7xl md:text-[54px] leading-none drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)] tracking-tight">
            {progress}%
          </span>
        </div>

        {/* Horizontal Track Line & Expanding Fill */}
        <div className="relative w-full h-[1px] bg-white/20 my-1 flex items-center">
          {/* Progress Fill (Gold Line) */}
          <div
            className="absolute top-[-1px] left-0 h-[3px] bg-gradient-to-r from-[#f5a623]/60 via-[#f5a623] to-[#ffe082] rounded-full transition-all duration-75 ease-linear shadow-[0_0_12px_#f5a623]"
            style={{ width: `${progress}%` }}
          />

          {/* Gliding Saturn Planet Icon (Moves along the track line) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-75 ease-linear pointer-events-none"
            style={{ left: `${progress}%` }}
          >
            <div className="relative w-9 sm:w-12 h-9 sm:h-12 flex items-center justify-center animate-spin-slow">
              {/* Saturn Glow */}
              <div className="absolute inset-0 rounded-full bg-[#f5a623]/30 blur-md" />
              {/* Saturn Body */}
              <div className="w-4 sm:w-6 h-4 sm:h-6 rounded-full bg-gradient-to-br from-[#f9d06a] via-[#e8a020] to-[#5c3008] shadow-[inset_-3px_-2px_8px_rgba(0,0,0,0.7)]" />
              {/* Saturn 3D Ring */}
              <div className="absolute w-7 sm:w-10 h-2 sm:h-3 border-2 border-[#f5a623] rounded-full [transform:rotateX(72deg)_rotateY(-15deg)] shadow-[0_0_8px_rgba(245,166,35,0.8)]" />
            </div>
          </div>
        </div>

        {/* Loading Label (Below Left Side of Track Line) */}
        <div className="flex items-center justify-between mt-3 sm:mt-4 flex-wrap gap-2">
          <span className="font-serif text-base sm:text-xl text-white/70 tracking-wider">
            Loading...
          </span>
          <span className="font-mono text-[10px] sm:text-xs text-[#f5a623]/80 tracking-widest uppercase">
            Stories That Ignite Dreams
          </span>
        </div>
      </div>

      {/* Decorative Space Corner Saturn */}
      <div className="absolute bottom-6 right-6 hidden md:block opacity-40 pointer-events-none z-10">
        <div className="relative w-28 h-28 float-animation">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f9d06a] via-[#e8a020] to-[#5c3008] shadow-[0_0_30px_rgba(245,166,35,0.3)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-8 border-2 border-[#f5a623]/50 rounded-full [transform:translate(-50%,-50%)_rotateX(70deg)]" />
        </div>
      </div>
    </div>
  );
}
