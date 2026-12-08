import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types';
import { ProjectLaunchButton } from '../transitions/ProjectLaunchButton';
import { Globe, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const previewHref = `/preview/${project.slug}`;

  const getStatusBadge = () => {
    switch (project.production_status) {
      case 'ready_to_launch':
        return {
          label: 'جاهز للإطلاق الفوري',
          color: 'text-emerald-700 dark:text-emerald-400',
          dot: 'bg-emerald-500',
        };
      case 'customizable':
        return {
          label: 'قابل للتخصيص المباشر',
          color: 'text-brand-indigo dark:text-brand-gold',
          dot: 'bg-brand-indigo dark:bg-brand-gold',
        };
      case 'under_development':
        return {
          label: 'قيد التطوير الهندسي',
          color: 'text-brand-indigo dark:text-brand-dark-primary',
          dot: 'bg-brand-indigo',
        };
      case 'requires_customization':
        return {
          label: 'يتطلب تخصيصاً وربطاً',
          color: 'text-amber-700 dark:text-brand-gold',
          dot: 'bg-brand-gold',
        };
      default:
        return {
          label: 'متاح للمعاينة والتجربة',
          color: 'text-emerald-700 dark:text-emerald-400',
          dot: 'bg-emerald-500',
        };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <article className="group relative bg-white dark:bg-brand-dark-surface rounded-2xl border border-brand-border dark:border-brand-dark-border overflow-hidden hover:shadow-editorial-lg hover:border-brand-indigo/60 dark:hover:border-brand-gold/60 transition-all duration-200 flex flex-col">
      {/* Cover image wrapper */}
      <div className="relative aspect-[16/10] bg-brand-navy overflow-hidden border-b border-brand-border/60 dark:border-brand-dark-border">
        <Image
          src={project.cover_image}
          alt={project.title}
          fill
          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/15 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2 z-10">
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-brand-navy/90 text-brand-gold border border-brand-gold/30 backdrop-blur-sm">
            {project.badge || 'نموذج معتمد'}
          </span>

          {project.category && (
            <span className="bg-white/90 dark:bg-brand-navy/85 backdrop-blur-sm text-brand-navy dark:text-brand-ivory text-[10px] font-bold px-2.5 py-1 rounded-full border border-brand-border/60 dark:border-white/15">
              {project.category.name}
            </span>
          )}
        </div>

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-brand-navy/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3 p-4 z-20">
          <Link
            href={previewHref}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-ivory text-brand-navy font-bold text-xs shadow-md hover:bg-white transition-colors"
            title="تجربة ومعاينة الموقع لايف"
          >
            <Globe className="w-4 h-4 text-brand-indigo" />
            <span>معاينة حية</span>
          </Link>
          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-navy text-brand-ivory font-bold text-xs border border-brand-gold/40 hover:bg-brand-indigo transition-colors"
            title="عرض دراسة الحالة والتفاصيل"
          >
            <span>دراسة الحالة</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Project type pill */}
        <div className="absolute bottom-3 right-3 z-10 pointer-events-none">
          <span className="bg-brand-navy/80 backdrop-blur-sm text-brand-ivory text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/10">
            {project.project_type}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${statusBadge.color}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
              <span>{statusBadge.label}</span>
            </span>
            <span className="text-[11px] font-latin font-semibold text-brand-muted dark:text-brand-dark-muted">
              {project.technology_tags[0] || 'Digital Product'}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-brand-navy dark:text-brand-ivory group-hover:text-brand-indigo dark:group-hover:text-brand-gold transition-colors line-clamp-1">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>

          <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-dark-muted mt-2 line-clamp-2 leading-relaxed">
            {project.short_description}
          </p>

          {project.features && project.features.length > 0 && (
            <div className="mt-4 space-y-1.5 pt-3 border-t border-brand-border/60 dark:border-brand-dark-border/60">
              {project.features.slice(0, 2).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-indigo dark:text-brand-gold flex-shrink-0" />
                  <span className="truncate text-[11px] sm:text-xs text-brand-muted dark:text-brand-dark-muted">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dual Action Footer */}
        <div className="pt-4 border-t border-brand-border/70 dark:border-brand-dark-border flex items-center justify-between gap-2.5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-xl bg-brand-mist/70 dark:bg-brand-dark-elevated text-brand-navy dark:text-brand-ivory hover:bg-brand-mist dark:hover:bg-brand-dark-border transition-colors flex-1 text-center"
          >
            <span>التفاصيل</span>
          </Link>

          <ProjectLaunchButton
            href={`/start-project?project=${project.id}`}
            variant="glow"
            showIcon={false}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl flex-1 text-center"
            title="اطلب مشروعاً مشابهاً لهويتك"
          >
            <span>اطلب مثله</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </ProjectLaunchButton>
        </div>
      </div>
    </article>
  );
}
