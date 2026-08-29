import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const hovering = useRef(false);

  useEffect(() => {
    // Hide default cursor
    document.documentElement.style.cursor = 'none';

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const particles = [];
    const colors = [
      { r: 245, g: 166, b: 35 },   // Gold
      { r: 255, g: 215, b: 120 },  // Light Amber
      { r: 255, g: 240, b: 210 },  // Soft Warm Smoke
      { r: 77,  g: 166, b: 255 },  // Cosmic Blue Hint
    ];

    const createSmokeParticle = (x, y, isBurst = false) => {
      const colorObj = colors[Math.floor(Math.random() * colors.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? Math.random() * 3.5 + 1.8 : Math.random() * 1.2 + 0.4;
      
      particles.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 0 : 0.6), // Billow upwards
        size: isBurst ? Math.random() * 18 + 14 : Math.random() * 16 + 10,
        maxSize: isBurst ? Math.random() * 65 + 45 : Math.random() * 55 + 35,
        opacity: isBurst ? 0.75 : Math.random() * 0.45 + 0.3,
        decay: Math.random() * 0.01 + 0.006,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05,
        color: colorObj,
      });
    };

    let lastPos = { x: -100, y: -100 };

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };

      const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
      if (dist > 2) {
        // Emit billowy smoke clouds on cursor move
        const numParticles = Math.min(6, Math.floor(dist / 4) + 2);
        for (let i = 0; i < numParticles; i++) {
          createSmokeParticle(e.clientX, e.clientY);
        }
        lastPos = { x: e.clientX, y: e.clientY };
      }
    };

    const onClick = (e) => {
      for (let i = 0; i < 22; i++) {
        createSmokeParticle(e.clientX, e.clientY, true);
      }
    };

    const onEnter = () => { hovering.current = true; };
    const onLeave = () => { hovering.current = false; };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);

    const bindInteractives = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, select, textarea');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
      return interactives;
    };
    let interactives = bindInteractives();

    // Re-bind periodically for dynamic elements
    const bindInterval = setInterval(() => {
      interactives = bindInteractives();
    }, 2000);

    let animationFrameId;

    const animate = () => {
      // 1. Render Smoke Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.globalCompositeOperation = 'screen'; // Ethereal glowing smoke blend

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96; // Drag
        p.vy *= 0.96;
        p.size += (p.maxSize - p.size) * 0.06; // Smooth billow expansion
        p.opacity -= p.decay;
        p.rotation += p.rotSpeed;

        if (p.opacity <= 0 || p.size <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        const { r, g, b } = p.color;
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${p.opacity})`);
        grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${p.opacity * 0.5})`);
        grad.addColorStop(0.8, `rgba(${r}, ${g}, ${b}, ${p.opacity * 0.15})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      // Limit particle count for high FPS
      if (particles.length > 150) {
        particles.splice(0, particles.length - 150);
      }

      // 2. Render Cursor Ring & Dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 4}px, ${pos.current.y - 4}px, 0)`;
      }

      ring.current.x += (pos.current.x - ring.current.x) * 0.15;
      ring.current.y += (pos.current.y - ring.current.y) * 0.15;

      if (ringRef.current) {
        const scale = hovering.current ? 1.6 : 1;
        ringRef.current.style.transform = `translate3d(${ring.current.x - 18}px, ${ring.current.y - 18}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = hovering.current ? 'rgba(245,166,35,0.9)' : 'rgba(255,255,255,0.4)';
        ringRef.current.style.background = hovering.current ? 'rgba(245,166,35,0.1)' : 'transparent';
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      document.documentElement.style.cursor = '';
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      clearInterval(bindInterval);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Billowy Smoke Canvas Overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 99990,
        }}
      />
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#f5a623',
          boxShadow: '0 0 10px #f5a623',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,0.4)',
          pointerEvents: 'none',
          zIndex: 99998,
          willChange: 'transform',
          transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.1s ease',
        }}
      />
    </>
  );
}

