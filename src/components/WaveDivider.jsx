export default function WaveDivider({ from = '#0b1a30', to = '#111d35', flip = false }) {
  return (
    <div className={`w-full leading-[0] ${flip ? 'rotate-180' : ''}`} style={{ marginTop: '-1px', marginBottom: '-1px' }}>
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none" style={{ height: '80px' }}>
        <path d="M0 0L48 8C96 16 192 32 288 42.7C384 53 480 59 576 53.3C672 48 768 32 864 26.7C960 21 1056 27 1152 37.3C1248 48 1344 64 1392 72L1440 80V120H0V0Z" fill={to} />
        <path d="M0 0L48 5.3C96 11 192 21 288 32C384 43 480 53 576 48C672 43 768 21 864 16C960 11 1056 21 1152 32C1248 43 1344 53 1392 59L1440 64V120H0Z" fill={to} opacity="0.5" />
      </svg>
    </div>
  );
}
