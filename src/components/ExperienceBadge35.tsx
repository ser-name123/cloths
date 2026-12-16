'use client';

import React from 'react';

interface ExperienceBadge35Props {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function ExperienceBadge35({ size = 'md', className = '' }: ExperienceBadge35Props) {
  const paddingClass =
    size === 'sm' ? 'px-3.5 py-2' : size === 'lg' ? 'px-6 py-3' : 'px-4.5 py-2.5';
  const numberClass =
    size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-4xl' : 'text-[28px] sm:text-3xl';
  const subClass =
    size === 'sm' ? 'text-[8.5px]' : size === 'lg' ? 'text-[11px]' : 'text-[9.5px]';

  return (
    <div className={`relative inline-flex items-center justify-center select-none shrink-0 ${className}`}>
      {/* Offset Golden-Amber Backing Layer (Option 5 Badge Style) */}
      <span
        className="absolute inset-0 rounded-2xl bg-amber-400 -rotate-6 translate-x-0.5 translate-y-0.5 scale-[1.08] shadow-md shadow-amber-400/35"
        aria-hidden="true"
      />
      {/* Main Dark Slate-950 Skewed Badge */}
      <div
        className={`relative ${paddingClass} rounded-2xl bg-slate-950 -skew-x-6 border border-amber-400/40 shadow-xl shadow-amber-500/20 flex flex-col items-center justify-center leading-none`}
      >
        <span className={`${numberClass} font-black italic tracking-tight text-white leading-none`}>
          35<span className="text-amber-400">+</span>
        </span>
        <span className={`${subClass} font-extrabold tracking-[0.24em] text-amber-300 uppercase mt-1`}>
          YEARS
        </span>
      </div>
    </div>
  );
}
