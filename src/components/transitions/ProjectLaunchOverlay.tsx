'use client';

import React from 'react';

interface ProjectLaunchOverlayProps {
  visible: boolean;
  statusText: string;
  progress: number;
}

export function ProjectLaunchOverlay({
  visible,
  statusText,
  progress,
}: ProjectLaunchOverlayProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-brand-navy/95 backdrop-blur-xl transition-opacity duration-300"
      aria-live="polite"
      role="status"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(197, 166, 107, 0.18) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(197, 166, 107, 0.18) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 75%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full">
        {/* Geometric Emblem */}
        <div className="w-16 h-16 rounded-2xl bg-[#172546] border border-brand-indigo flex items-center justify-center mb-6 shadow-editorial-lg">
          <svg
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            className="w-11 h-11"
            aria-hidden="true"
          >
            <path
              d="M18 18 H46 V46 H18 Z"
              fill="none"
              stroke="#343B75"
              strokeWidth="1.5"
            />
            <path
              d="M21 22 H43 M21 32 H36 M21 42 H43"
              stroke="#F5F3EE"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="43" cy="32" r="3.5" fill="#C5A66B" />
          </svg>
        </div>

        <p className="font-latin text-xs tracking-[0.25em] uppercase text-brand-gold font-bold mb-2">
          ENGEZHA STUDIO
        </p>

        <h2 className="text-lg sm:text-xl font-bold text-brand-ivory mb-6">
          {statusText || 'جاري تجهيز مساحة مشروعك...'}
        </h2>

        {/* Minimal Progress Bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-gold transition-all duration-300 rounded-full"
            style={{ width: `${Math.min(100, Math.max(10, progress))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
