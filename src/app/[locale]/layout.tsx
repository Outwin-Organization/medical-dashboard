import type { Metadata } from 'next';
import { Alexandria } from 'next/font/google';
import '@/app/globals.css';
import Providers from '@/components/providers';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/navigation';

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-sans',
  display: 'swap',
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ }: Omit<
  LayoutProps,
  'children'
>): Promise<Metadata> {
  const t = await getTranslations('common');

  return {
    title: {
      default: t('title'),
      template: `%s | ${t('title')}`,
    },
    description: t('description'),
    keywords: [t('title'), 'medical', 'clinic', 'healthcare', 'doctor', 'hospital'],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: '/',
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
    openGraph: {
      type: 'website',
      locale: 'ar_SA',
      siteName: t('title'),
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body
        className={`${alexandria.variable} font-sans antialiased flex flex-col min-h-screen [@media(min-width:1920px)]:container [@media(min-width:1920px)]:mx-auto`}
      >
        <Providers locale={locale}>
          <main className="flex-1">{children}</main>
        </Providers>
      </body>
    </html>
  );
}