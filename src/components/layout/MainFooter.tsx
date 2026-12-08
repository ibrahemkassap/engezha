import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { Mail, MessageCircle, ShieldCheck } from 'lucide-react';

export function MainFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-brand-mist border-t border-brand-indigo/40 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm text-brand-mist/75 max-w-sm leading-relaxed">
              شركة تقنية متخصصة في تحويل الأفكار الطموحة إلى منتجات رقمية قابلة للتوسع؛ نصمم ونبني المواقع، المتاجر الإلكترونية، تطبيقات الموبايل، والأنظمة السحابية بمعايير هندسية عالمية.
            </p>
            <div className="space-y-1">
              <p className="text-xs font-bold text-brand-ivory">
                رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع.
              </p>
              <p className="font-latin text-[11px] font-semibold tracking-wider uppercase text-brand-gold">
                Your Vision. Our Technology.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="https://wa.me/201017358087"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-brand-ivory hover:text-brand-gold transition-colors font-latin"
                dir="ltr"
              >
                <MessageCircle className="w-4 h-4 text-brand-gold" />
                <span>+20 101 735 8087 (WhatsApp)</span>
              </a>
              <a
                href="mailto:ibrahem.kassap@gmail.com"
                className="inline-flex items-center gap-2 text-xs text-brand-mist/80 hover:text-brand-ivory transition-colors font-latin"
                dir="ltr"
              >
                <Mail className="w-4 h-4 text-brand-gold" />
                <span>ibrahem.kassap@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Solutions & Services */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-brand-gold uppercase tracking-wider">
              الخدمات والحلول
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-mist/75">
              <li>
                <Link href="/services/website-development" className="hover:text-brand-ivory transition-colors">
                  مواقع الشركات والواجهات الرقمية
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development" className="hover:text-brand-ivory transition-colors">
                  المتاجر الإلكترونية المتكاملة
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="hover:text-brand-ivory transition-colors">
                  تطبيقات الهواتف الذكية
                </Link>
              </li>
              <li>
                <Link href="/services/management-systems" className="hover:text-brand-ivory transition-colors">
                  الأنظمة الإدارية ونقاط البيع
                </Link>
              </li>
              <li>
                <Link href="/services/ai-solutions" className="hover:text-brand-ivory transition-colors">
                  حلول الذكاء الاصطناعي والأتمتة
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance" className="hover:text-brand-ivory transition-colors">
                  الصيانة والتأمين السحابي
                </Link>
              </li>
              <li>
                <Link href="/services/technical-seo" className="hover:text-brand-ivory transition-colors">
                  تحسين محركات البحث التقني
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Discovery */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-brand-gold uppercase tracking-wider">
              استكشاف المنصة
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-mist/75">
              <li>
                <Link href="/projects" className="hover:text-brand-ivory transition-colors">
                  معرض المشاريع والنماذج
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-ivory transition-colors">
                  كافة الحلول الهندسية
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-brand-ivory transition-colors">
                  منهجية ومراحل العمل
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-ivory transition-colors">
                  الرؤى التقنية والمدونة
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="hover:text-brand-ivory transition-colors">
                  اطلب مشروعك الآن
                </Link>
              </li>
              <li>
                <Link href="/sell-project" className="text-brand-gold hover:text-brand-ivory font-semibold transition-colors">
                  اعرض مشروعك للبيع
                </Link>
              </li>
              <li>
                <Link href="/my-inquiries" className="hover:text-brand-ivory transition-colors">
                  بوابة العميل ومتابعة الطلبات
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Trust */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-brand-gold uppercase tracking-wider">
              الحوكمة والأمان
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-mist/75">
              <li>
                <Link href="/privacy" className="hover:text-brand-ivory transition-colors">
                  سياسة الخصوصية وحماية البيانات
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-ivory transition-colors">
                  شروط الخدمة والتعاقد
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-brand-mist/60 block pt-1 leading-relaxed">
                  تلتزم إنجزها باتفاقيات عدم الإفصاح (NDA) وحماية الملكية الفكرية لجميع العملاء.
                </span>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-brand-mist/80 hover:text-brand-ivory hover:border-brand-gold/40 text-[11px] transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
                  <span>بوابة الإدارة</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-mist/60 gap-4">
          <p>© {currentYear} إنجزها (ENGEZHA). جميع الحقوق محفوظة.</p>
          <p className="text-brand-mist/80 font-medium">
            رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع.
          </p>
        </div>
      </div>
    </footer>
  );
}
