import { useRef, useState, type ReactNode } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard3D({ children, className = '', maxTilt = 5.5 }: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg)');
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    setTransform(`perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`);
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg)');
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      style={{ transform, transformStyle: 'preserve-3d' }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[var(--card-radius)] transition-opacity duration-200"
        style={{
          opacity: sheen.opacity,
          background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(34, 211, 238, 0.10), transparent 55%)`,
        }}
      />
    </div>
  );
}
