'use client';

import React from 'react';
import { useProjectTransition } from './ProjectTransitionContext';
import { ArrowLeft, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectLaunchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'header' | 'glow';
  showIcon?: boolean;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
  className?: string;
}

export function ProjectLaunchButton({
  href = '/start-project',
  variant = 'primary',
  showIcon = true,
  iconPosition = 'left',
  children = 'ابدأ مشروعك',
  className,
  onClick,
  ...props
}: ProjectLaunchButtonProps) {
  const { triggerLaunch, isTransitioning } = useProjectTransition();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.metaKey || e.ctrlKey) {
      window.open(href, '_blank');
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);
    triggerLaunch(href);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'glow':
        return 'relative overflow-hidden group bg-brand-navy hover:bg-brand-indigo dark:bg-brand-gold dark:hover:bg-brand-accentHover text-brand-ivory dark:text-brand-navy font-bold shadow-editorial hover:shadow-editorial-lg active:scale-[0.99]';
      case 'accent':
        return 'bg-brand-gold hover:bg-brand-accentHover text-brand-navy font-bold shadow-sm active:scale-[0.99]';
      case 'header':
        return 'bg-brand-navy hover:bg-brand-indigo dark:bg-brand-gold dark:hover:bg-brand-accentHover text-brand-ivory dark:text-brand-navy text-xs sm:text-sm font-bold shadow-sm active:scale-[0.99]';
      case 'secondary':
        return 'bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border text-brand-navy dark:text-brand-ivory font-bold hover:border-brand-indigo dark:hover:border-brand-gold shadow-xs active:scale-[0.99]';
      case 'primary':
      default:
        return 'bg-brand-indigo hover:bg-brand-navy dark:bg-brand-indigo dark:hover:bg-brand-dark-primary text-white font-bold shadow-sm active:scale-[0.99]';
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isTransitioning}
      className={cn(
        'inline-flex items-center justify-center gap-2.5 transition-all duration-200 select-none cursor-pointer',
        getVariantStyles(),
        className
      )}
      {...props}
    >
      {showIcon && iconPosition === 'right' && (
        <Compass className="w-4 h-4 text-brand-gold dark:text-brand-navy transition-transform group-hover:rotate-12" />
      )}

      <span>{children}</span>

      {showIcon && iconPosition === 'left' && (
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      )}
    </button>
  );
}
