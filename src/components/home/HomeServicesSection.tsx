import Link from 'next/link';
import { getServices } from '@/lib/data';
import {
  Building2,
  ShoppingBag,
  Smartphone,
  LayoutDashboard,
  Cpu,
  Code2,
  ShieldCheck,
  Search,
  ArrowLeft,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  ShoppingBag,
  Smartphone,
  LayoutDashboard,
  Cpu,
  Code2,
  ShieldCheck,
  Search,
};

export async function HomeServicesSection() {
  const services = await getServices();

  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-brand-dark-bg border-b border-brand-border dark:border-brand-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-latin text-[11px] font-bold uppercase tracking-[0.2em] text-brand-indigo dark:text-brand-gold block">
              SOLUTIONS & CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory tracking-tight">
              خدمات وحلول تقنية مصممة لنمو أعمالك
            </h2>
            <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
              نترجم التعقيد التقني إلى منتجات واضحة ترفع مبيعاتك، تنظّم عملياتك، وتمنح عملاءك تجربة رقمية موثوقة.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-mist/70 dark:bg-brand-dark-surface text-brand-navy dark:text-brand-ivory border border-brand-border dark:border-brand-dark-border text-xs font-bold hover:border-brand-indigo dark:hover:border-brand-gold transition-colors self-start md:self-auto"
          >
            <span>استعراض كافة الخدمات</span>
            <ArrowLeft className="w-3.5 h-3.5 text-brand-indigo dark:text-brand-gold" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon_name] || Code2;
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group p-6 rounded-2xl bg-brand-ivory/60 dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border hover:border-brand-indigo dark:hover:border-brand-gold hover:bg-white dark:hover:bg-brand-dark-elevated transition-all duration-200 flex flex-col justify-between hover:shadow-editorial"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-brand-dark-elevated border border-brand-border dark:border-brand-dark-border text-brand-indigo dark:text-brand-gold flex items-center justify-center transition-colors group-hover:bg-brand-navy group-hover:text-brand-gold">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-brand-navy dark:text-brand-ivory group-hover:text-brand-indigo dark:group-hover:text-brand-gold transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-xs text-brand-muted dark:text-brand-dark-muted leading-relaxed line-clamp-3">
                    {service.short_description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-brand-border/70 dark:border-brand-dark-border flex items-center justify-between text-xs font-bold text-brand-indigo dark:text-brand-gold">
                  <span>استكشف الحل</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
