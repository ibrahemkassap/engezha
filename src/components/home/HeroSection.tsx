import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ProjectLaunchButton } from '@/components/transitions/ProjectLaunchButton';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-ivory dark:bg-brand-dark-bg pt-14 pb-20 lg:pt-24 lg:pb-28 border-b border-brand-border dark:border-brand-dark-border transition-colors duration-200">
      {/* Subtle architectural grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #101B35 1px, transparent 1px), linear-gradient(to bottom, #101B35 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Main Copy */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-right">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-brand-gold" />
              <span className="font-latin text-[11px] font-bold tracking-[0.18em] uppercase text-brand-indigo dark:text-brand-gold">
                Your Vision. Our Technology.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-brand-navy dark:text-brand-ivory leading-[1.22] tracking-tight text-balance">
              رؤيتك تبدأ بفكرة،{' '}
              <span className="text-brand-indigo dark:text-brand-gold block sm:inline">
                وإنجزها تحوّلها إلى واقع.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-brand-muted dark:text-brand-dark-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              نصمم ونطوّر منتجات رقمية قابلة للتوسع — من مواقع الشركات والمتاجر الإلكترونية إلى تطبيقات الهواتف والأنظمة السحابية وحلول الذكاء الاصطناعي — بهندسة برمجية رصينة وتجربة مستخدم استثنائية.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <ProjectLaunchButton
                href="/start-project"
                variant="glow"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base"
              >
                <span>ابدأ مشروعك</span>
              </ProjectLaunchButton>

              <Link
                href="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border text-brand-navy dark:text-brand-ivory font-bold text-base hover:border-brand-indigo dark:hover:border-brand-gold transition-colors shadow-2xs"
              >
                <span>استكشف المشاريع</span>
                <ArrowLeft className="w-4 h-4 text-brand-indigo dark:text-brand-gold" />
              </Link>
            </div>

            {/* Verifiable Trust Indicators (No fabricated numbers) */}
            <div className="pt-7 border-t border-brand-border dark:border-brand-dark-border flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-xs text-brand-muted dark:text-brand-dark-muted font-semibold">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-indigo dark:text-brand-gold" />
                <span>نماذج حية قابلة للمعاينة والتخصيص</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-indigo dark:text-brand-gold" />
                <span>اتفاقيات عدم إفصاح (NDA) وحماية الكود</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-indigo dark:text-brand-gold" />
                <span>تسليم موثق ومراحل متابعة شفافة</span>
              </div>
            </div>
          </div>

          {/* Editorial Project Showcase Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="bg-white dark:bg-brand-dark-surface rounded-3xl border border-brand-border dark:border-brand-dark-border p-4 sm:p-5 shadow-editorial-lg">
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-brand-border/70 dark:border-brand-dark-border">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-navy/20 dark:bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-navy/20 dark:bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
                  </div>
                  <span className="font-latin text-[10px] font-semibold tracking-wider uppercase text-brand-muted dark:text-brand-dark-muted">
                    LIVE CASE STUDY
                  </span>
                </div>

                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-brand-navy border border-brand-border/60 dark:border-brand-dark-border">
                  <Image
                    src="/projects/miraj-cover.png"
                    alt="معاينة منصة ميراج لحجوزات الطيران الخاص"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute top-3 right-3 bg-brand-navy/90 backdrop-blur-sm text-brand-gold text-[11px] font-bold px-3 py-1 rounded-full border border-brand-gold/30">
                    طيران وخدمات تنفيذية
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-brand-navy dark:text-brand-ivory truncate">
                      منصة ميراج للطيران الخاص
                    </h2>
                    <p className="text-xs text-brand-muted dark:text-brand-dark-muted mt-0.5 truncate">
                      حجز طائرات رجال الأعمال وتنسيق الكونسيرج
                    </p>
                  </div>
                  <Link
                    href="/projects/miraj-vip-aviation"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-mist dark:bg-brand-dark-elevated text-brand-navy dark:text-brand-ivory hover:bg-brand-navy hover:text-brand-ivory dark:hover:bg-brand-gold dark:hover:text-brand-navy text-xs font-bold transition-colors"
                  >
                    <span>استعراض</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
