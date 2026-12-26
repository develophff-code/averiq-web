import React from 'react';

interface GridBackgroundProps {
  variant?: 'hero' | 'saas';
}

export const GridBackground: React.FC<GridBackgroundProps> = ({ variant = 'hero' }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Architectural 40x40 grid with radial fade mask */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_32%,#000_45%,transparent_100%)]"
      />

      {variant === 'hero' ? (
        <>
          {/* Ambient diffused cyan/blue glow behind the right column (On-Premise card) */}
          <div className="absolute top-[18%] right-[6%] lg:right-[10%] w-[520px] h-[520px] rounded-full bg-cyan-500/[0.11] blur-[120px]" />
          <div className="absolute top-[36%] right-[16%] w-[360px] h-[360px] rounded-full bg-blue-600/[0.10] blur-[110px]" />
          {/* Subtle top-left depth glow */}
          <div className="absolute -top-24 left-[8%] w-[420px] h-[320px] rounded-full bg-cyan-500/[0.05] blur-[100px]" />
        </>
      ) : (
        <>
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-cyan-500/[0.09] blur-[110px]" />
          <div className="absolute top-12 right-[12%] w-[320px] h-[260px] rounded-full bg-emerald-500/[0.06] blur-[100px]" />
        </>
      )}
    </div>
  );
};
