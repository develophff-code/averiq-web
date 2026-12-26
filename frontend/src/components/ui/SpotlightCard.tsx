import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  featured?: boolean;
  delay?: number;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(6, 182, 212, 0.14)',
  featured = false,
  delay = 0
}) => {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-2xl backdrop-blur-xl transition-colors duration-300 ${
        featured
          ? 'bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-[#081224]/80 border border-cyan-500/45 shadow-[0_0_40px_-14px_rgba(6,182,212,0.35)]'
          : 'bg-slate-900/50 border border-white/10 hover:border-cyan-500/30 shadow-xl shadow-black/30'
      } ${className}`}
    >
      {/* Subtle top edge highlight */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
          featured ? 'via-cyan-400/70' : 'via-white/15 group-hover:via-cyan-400/40'
        } to-transparent transition-colors duration-300`}
        aria-hidden="true"
      />

      {/* Cursor-tracking spotlight overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBackground }}
        aria-hidden="true"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
