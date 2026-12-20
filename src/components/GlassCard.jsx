import { useRef } from 'react';

export default function GlassCard({
  children,
  className = '',
  tilt = false,
  as: Tag = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (
      tilt &&
      window.innerWidth > 768 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const px = x / rect.width;
      const py = y / rect.height;
      const rotX = (0.5 - py) * 6;
      const rotY = (px - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    }
  };

  const handlePointerLeave = () => {
    if (tilt && cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`glass-surface ${className}`}
      style={tilt ? { transformStyle: 'preserve-3d', willChange: 'transform' } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
