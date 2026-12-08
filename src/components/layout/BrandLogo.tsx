import Link from 'next/link';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

/**
 * ENGEZHA Geometric Brand Mark (Replaceable Placeholder Direction)
 * Built on a strict geometric architectural grid in Deep Navy (#101B35),
 * Indigo (#343B75), Ivory (#F5F3EE), and Champagne Gold (#C5A66B).
 */
export function BrandLogo({
  className,
  variant = 'dark',
  showSubtitle = false,
}: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      href="/"
      className={cn(
        'inline-flex items-center gap-3 transition-opacity hover:opacity-90 select-none group',
        className
      )}
      aria-label="الصفحة الرئيسية لشركة إنجزها"
    >
      {/* Distinctive Geometric Architectural Emblem */}
      <div className="relative flex-shrink-0 w-10 h-10 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Base Container */}
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="16"
            fill={isLight ? '#172546' : '#101B35'}
            stroke={isLight ? '#343B75' : '#343B75'}
            strokeWidth="1.5"
          />

          {/* Structural Precision Grid Lines */}
          <path
            d="M18 18 H46 V46 H18 Z"
            fill="none"
            stroke="#343B75"
            strokeWidth="1.5"
            opacity="0.7"
          />

          {/* Geometric E / Vector Trajectory */}
          <path
            d="M21 22 H43 M21 32 H36 M21 42 H43"
            stroke="#F5F3EE"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Champagne Gold Precision Node */}
          <circle cx="43" cy="32" r="3.5" fill="#C5A66B" />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none gap-1">
        <span
          className={cn(
            'font-bold text-xl leading-none tracking-tight font-arabic',
            isLight ? 'text-brand-ivory' : 'text-brand-navy dark:text-brand-ivory'
          )}
        >
          إنجزها
        </span>

        <span
          className={cn(
            'font-latin font-bold text-[10px] tracking-[0.26em] uppercase leading-none',
            isLight
              ? 'text-brand-gold'
              : 'text-brand-indigo dark:text-brand-gold'
          )}
        >
          ENGEZHA
        </span>

        {showSubtitle && (
          <span
            className={cn(
              'text-[10px] font-medium tracking-wide leading-none mt-0.5 hidden lg:block',
              isLight ? 'text-brand-mist/80' : 'text-brand-muted dark:text-brand-dark-muted'
            )}
          >
            Your Vision. Our Technology.
          </span>
        )}
      </div>
    </Link>
  );
}
