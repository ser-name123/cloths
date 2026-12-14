'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export default function Logo({ 
  variant = 'light', 
  size = 'md', 
  className = '' 
}: LogoProps) {
  const isDark = variant === 'dark';
  const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-10';

  return (
    <Link
      href="/"
      className={`inline-flex items-center group select-none shrink-0 ${className}`}
    >
      {isDark ? (
        <span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
          <span className="text-2xl sm:text-[28px] font-black tracking-tighter leading-none text-amber-400">
            US
          </span>
          <span className="flex flex-col leading-[0.95] text-left">
            <span className="text-sm sm:text-[15px] font-black tracking-tight text-white uppercase">
              UNIFORM
            </span>
            <span className="text-sm sm:text-[15px] font-black tracking-tight text-white uppercase">
              STUDIO <span className="text-amber-400">81</span>
            </span>
          </span>
        </span>
      ) : (
        <img
          src="/images/efzee-logo.png"
          alt="Uniform Studio 81"
          className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
        />
      )}
    </Link>
  );
}

