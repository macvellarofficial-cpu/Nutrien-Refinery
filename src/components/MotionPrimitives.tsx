import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

export function PageScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[70] bg-gradient-to-r from-[#0B5D3B] via-[#D4AF37] to-[#F7E594] no-print pointer-events-none"
    />
  );
}

export function GoldSpotlightCursor() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({ x: -500, y: -500, visible: false });

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[65] pointer-events-none hidden lg:block no-print"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(212, 175, 55, 0.075), transparent 72%)`,
      }}
    />
  );
}

export type RevealDirection = 'up' | 'left' | 'right' | 'zoom' | 'blur';

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialMap = {
    up: { opacity: 0, y: 24 },
    left: { opacity: 0, x: -28 },
    right: { opacity: 0, x: 28 },
    zoom: { opacity: 0, scale: 0.94 },
    blur: { opacity: 0, filter: 'blur(8px)', y: 12 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  variant = 'gold',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  variant?: 'gold' | 'emerald' | 'ghost';
}) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || disabled || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({ x: dx, y: dy });
  };

  const onMouseLeave = () => setOffset({ x: 0, y: 0 });

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, key: Date.now() });
    }
    onClick?.();
  };

  const baseStyles =
    variant === 'gold'
      ? 'gold-shimmer text-[#121212] font-bold shadow-[0_8px_28px_rgba(212,175,55,0.28)] hover:shadow-[0_12px_34px_rgba(212,175,55,0.45)]'
      : variant === 'emerald'
        ? 'bg-[#0B5D3B] hover:bg-[#0e7047] text-white font-semibold border border-emerald-500/30 shadow-[0_6px_22px_rgba(11,93,59,0.3)]'
        : 'border border-black/15 dark:border-white/25 bg-white/5 hover:bg-white/15 font-semibold';

  return (
    <motion.button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className={`relative overflow-hidden rounded-lg px-5 py-3 text-xs sm:text-sm tracking-wide transition-shadow whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 disabled:opacity-50 ${baseStyles} ${className}`}
    >
      {ripple && !prefersReduced && (
        <motion.span
          key={ripple.key}
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.55 }}
          style={{ left: ripple.x, top: ripple.y }}
          className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full bg-white/50 pointer-events-none"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
