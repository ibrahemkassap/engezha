'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="w-9 h-9 rounded-xl border border-brand-border bg-white/80 dark:bg-brand-dark-surface dark:border-brand-dark-border"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 rounded-xl text-brand-navy hover:text-brand-indigo dark:text-brand-ivory dark:hover:text-brand-gold bg-brand-mist/60 hover:bg-brand-mist dark:bg-brand-dark-surface dark:hover:bg-brand-dark-elevated border border-brand-border dark:border-brand-dark-border transition-colors duration-200"
      aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
      title={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-brand-gold" />
      ) : (
        <Moon className="w-4 h-4 text-brand-indigo" />
      )}
    </button>
  );
}
