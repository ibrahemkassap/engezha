import { Metadata } from 'next';
import { MainHeader } from '@/components/layout/MainHeader';
import { MainFooter } from '@/components/layout/MainFooter';
import { HeroSection } from '@/components/home/HeroSection';
import { ThreeBusinessModelsSection } from '@/components/home/ThreeBusinessModelsSection';
import { HomeServicesSection } from '@/components/home/HomeServicesSection';
import { WhyEngezhaSection } from '@/components/home/WhyEngezhaSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { DevelopersMarketplaceBanner } from '@/components/home/DevelopersMarketplaceBanner';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { HomeInsightsSection } from '@/components/home/HomeInsightsSection';
import { CustomProjectCta } from '@/components/home/CustomProjectCta';
import { getCategories, getPublishedProjects } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'إنجزها | ENGEZHA — رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع',
  description:
    'شركة تقنية متخصصة في هندسة وتطوير المواقع، المتاجر الإلكترونية، تطبيقات الموبايل، البرمجيات المخصصة، وحلول الذكاء الاصطناعي. Your Vision. Our Technology.',
};

export default async function HomePage() {
  const [categories, projects] = await Promise.all([
    getCategories(),
    getPublishedProjects(),
  ]);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://engezha.vercel.app';

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'إنجزها | ENGEZHA',
    alternateName: 'ENGEZHA Technology',
    url: baseUrl,
    logo: `${baseUrl}/favicon.ico`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+201017358087',
      contactType: 'customer support',
      areaServed: 'Worldwide',
      availableLanguage: ['Arabic', 'English'],
    },
    sameAs: ['https://github.com/ibrahemkassap/engezha'],
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'إنجزها | ENGEZHA',
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/projects?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />

      <MainHeader />
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <HeroSection />
        <ThreeBusinessModelsSection />
        <FeaturedProjects projects={projects} />
        <HomeServicesSection />
        <WhyEngezhaSection />
        <CategoryGrid categories={categories} />
        <HowItWorksSection />
        <HomeInsightsSection />
        <DevelopersMarketplaceBanner />
        <CustomProjectCta />
      </main>
      <MainFooter />
    </>
  );
}
