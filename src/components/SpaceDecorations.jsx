export function Planet({ size = 60, color = '#f5a623', top, right, bottom, left, glow = true, animate = true }) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${animate ? 'float-animation' : ''}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${color}, ${color}88)`,
        top, right, bottom, left,
        boxShadow: glow ? `0 0 ${size}px ${color}40` : 'none',
      }}
    />
  );
}

export function SaturnPlanet({ size = 180, top = '10%', right = '5%', className = '' }) {
  return (
    <div
      className={`absolute pointer-events-none z-10 ${className}`}
      style={{ top, right, width: size, height: size }}
    >
      <div className="relative w-full h-full float-animation">
        {/* Outer Glow */}
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.4) 0%, rgba(232,160,32,0.1) 60%, transparent 80%)' }}
        />
        {/* Planet Sphere */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden shadow-2xl"
          style={{
            width: '60%',
            height: '60%',
            background: 'radial-gradient(circle at 30% 25%, #f9d06a 0%, #e8a020 30%, #c07018 65%, #4a2404 95%)',
            boxShadow: 'inset -10px -8px 24px rgba(0,0,0,0.7), 0 0 40px rgba(245,166,35,0.3)',
          }}
        >
          {/* Surface Bands */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background: 'repeating-linear-gradient(165deg, transparent 0%, rgba(255,220,130,0.2) 10%, transparent 20%, rgba(0,0,0,0.25) 30%)',
            }}
          />
          {/* Highlight Specular */}
          <div
            className="absolute top-2 left-3 w-1/3 h-1/4 rounded-full opacity-50"
            style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.6) 0%, transparent 70%)', transform: 'rotate(-25deg)' }}
          />
        </div>
        {/* Saturn 3D Rings */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4"
          style={{
            width: '100%',
            height: '28%',
            borderColor: 'rgba(245,166,35,0.5)',
            transform: 'translate(-50%, -50%) rotateX(72deg) rotateY(-15deg)',
            boxShadow: '0 0 24px rgba(245,166,35,0.35), inset 0 0 12px rgba(245,166,35,0.2)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
          style={{
            width: '84%',
            height: '22%',
            borderColor: 'rgba(255,220,120,0.35)',
            transform: 'translate(-50%, -50%) rotateX(72deg) rotateY(-15deg)',
          }}
        />
      </div>
    </div>
  );
}

export function Rocket({ top, right, bottom, left, size = '4rem', opacity = 0.12, rotate = -45 }) {
  return (
    <div
      className="absolute pointer-events-none float-animation"
      style={{ top, right, bottom, left, fontSize: size, opacity, transform: `rotate(${rotate}deg)` }}
    >
      🚀
    </div>
  );
}

export function Star({ top, right, bottom, left, size = 2, delay = 0 }) {
  return (
    <div
      className="absolute rounded-full bg-white pointer-events-none"
      style={{
        width: size,
        height: size,
        top, right, bottom, left,
        animation: `twinkle ${2 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export function Ring({ top, right, bottom, left, size = 80, color = '#f5a623' }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none border-2"
      style={{
        width: size,
        height: size,
        top, right, bottom, left,
        borderColor: `${color}30`,
        transform: 'rotateX(60deg)',
      }}
    />
  );
}
