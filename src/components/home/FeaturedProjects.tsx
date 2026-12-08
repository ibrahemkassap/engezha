import Link from 'next/link';
import { Project } from '@/types';
import { ProjectCard } from '../projects/ProjectCard';
import { ArrowLeft } from 'lucide-react';

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section className="py-20 sm:py-24 bg-brand-mist/35 dark:bg-brand-dark-surface/40 border-b border-brand-border dark:border-brand-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="font-latin text-[11px] font-bold tracking-[0.2em] uppercase text-brand-indigo dark:text-brand-gold block">
              FEATURED PORTFOLIO
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory">
              مشاريع ونماذج حية يمكنك البدء منها
            </h2>
            <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
              استكشف مشاريعنا التوضيحية الحقيقية، اختبر المعاينة التفاعلية لكل منها، واطلب تخصيصها لهويتك التجارية.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-indigo dark:text-brand-gold hover:underline self-start md:self-auto"
          >
            <span>عرض كافة المشاريع ({projects.length})</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.slice(0, 6).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
