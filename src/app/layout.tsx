import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic, Manrope } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ProjectTransitionProvider } from '@/components/transitions/ProjectTransitionContext';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-latin',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://engezha.vercel.app')
  ),
  title: {
    default: 'إنجزها | ENGEZHA — رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع',
    template: '%s | إنجزها ENGEZHA',
  },
  description:
    'رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع. شركة تقنية متخصصة في هندسة وتطوير المواقع، المتاجر الإلكترونية، تطبيقات الموبايل، والحلول الرقمية القابلة للتوسع.',
  keywords: [
    'إنجزها',
    'ENGEZHA',
    'تطوير مواقع',
    'تصميم متاجر إلكترونية',
    'تطبيقات الجوال',
    'برمجة أنظمة سحابية',
    'حلول الذكاء الاصطناعي',
    'هندسة برمجيات',
  ],
  authors: [{ name: 'إنجزها | ENGEZHA' }],
  creator: 'ENGEZHA Technology',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
    url: '/',
    title: 'إنجزها | ENGEZHA — Your Vision. Our Technology.',
    description:
      'رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع. منتجات رقمية وهندسة برمجيات بمعايير عالمية.',
    siteName: 'إنجزها | ENGEZHA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'إنجزها | ENGEZHA — رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع',
    description:
      'رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع. منتجات رقمية وهندسة برمجيات بمعايير عالمية.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen w-full max-w-full overflow-x-hidden relative flex flex-col bg-brand-bg dark:bg-brand-dark-bg text-brand-text dark:text-brand-dark-text font-arabic antialiased selection:bg-brand-mist selection:text-brand-navy dark:selection:bg-brand-dark-elevated dark:selection:text-brand-gold transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            <ProjectTransitionProvider>{children}</ProjectTransitionProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
