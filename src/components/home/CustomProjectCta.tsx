import Link from 'next/link';
import { ArrowLeft, MessageSquare, ShieldCheck } from 'lucide-react';

export function CustomProjectCta() {
  return (
    <section className="py-20 sm:py-24 bg-brand-indigo text-brand-ivory relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-navy/50 text-brand-gold text-xs font-bold border border-brand-gold/30">
          <span className="font-latin tracking-wider uppercase">CUSTOM ENGINEERING</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-ivory leading-tight">
          هل لديك رؤية لمشروع رقمي مخصص؟
        </h2>

        <p className="text-base sm:text-lg text-brand-mist/85 max-w-2xl mx-auto leading-relaxed">
          شاركنا فكرتك لنبني لك منتجاً رقمياً مصمماً خصيصاً لأهداف شركتك بأعلى معايير الأداء، الأمان، وقابلية التوسع.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-brand-mist/90">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-navy/40 border border-white/10">
            <MessageSquare className="w-4 h-4 text-brand-gold" />
            <span>متابعة مباشرة وتواصل سريع</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-navy/40 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-brand-gold" />
            <span>حماية كاملة للبيانات والملكية</span>
          </div>
        </div>

        <div className="pt-4">
          <Link
            href="/start-project?mode=custom"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-brand-gold hover:bg-brand-accentHover text-brand-navy font-bold text-base transition-colors shadow-editorial"
          >
            <span>ابدأ مشروعك الآن</span>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
