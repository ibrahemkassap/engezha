import Link from 'next/link';
import {
  Code2,
  ArrowLeft,
  MonitorPlay,
  ShieldCheck,
  Coins,
} from 'lucide-react';

export function DevelopersMarketplaceBanner() {
  return (
    <section className="py-20 sm:py-24 bg-brand-navy text-brand-ivory border-b border-brand-indigo/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-brand-gold/30 text-xs font-bold text-brand-gold">
            <Code2 className="w-4 h-4" />
            <span>بوابة المطورين وشركاء الإنتاج</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-brand-ivory leading-tight">
            هل لديك مشاريع برمجية جاهزة{' '}
            <span className="text-brand-gold">تبحث عن عملاء؟</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-mist/80 leading-relaxed max-w-2xl mx-auto">
            انضم إلى شبكة مطوري إنجزها؛ قدّم مشروعك ليُعرض في استوديو المعاينة التفاعلي، ونتولى تسويقه للشركات ورواد الأعمال مع حماية كاملة لحقوق الملكية الفكرية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-indigo/40 text-brand-gold flex items-center justify-center">
              <MonitorPlay className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-brand-ivory">
              استوديو معاينة حي وتفاعلي
            </h3>
            <p className="text-xs sm:text-sm text-brand-mist/75 leading-relaxed">
              نجهز لمشروعك صفحة عرض احترافية ومعاينة تفاعلية عبر متصفح الجوال وسطح المكتب ليختبرها العميل بنفسه.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-indigo/40 text-brand-gold flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-brand-ivory">
              خيارات تسويق وبيع مرنة
            </h3>
            <p className="text-xs sm:text-sm text-brand-mist/75 leading-relaxed">
              إمكانية البيع الحصري الكامل أو طرح تراخيص تخصيص متكررة وفق اتفاق واضح وشفاف.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-indigo/40 text-brand-gold flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-brand-ivory">
              حماية حقوق الملكية الفكرية
            </h3>
            <p className="text-xs sm:text-sm text-brand-mist/75 leading-relaxed">
              لا يتم تسليم أي ملفات مصدرية أو قواعد بيانات إلا بعد إتمام التعاقد الرسمي وضمان مستحقاتك بالكامل.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/sell-project"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-gold hover:bg-brand-accentHover text-brand-navy font-bold text-sm transition-colors"
          >
            <span>اعرض مشروعك للبيع</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
