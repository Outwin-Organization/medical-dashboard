import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';
import DoctorStatsSection from './_components/doctor-profile/DoctorStatsSection';
import HomeFAQ from './_components/testimonials/home-faq';
import HomeServices from './services/home-services';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../public/data/data';
import WorksSection from '@/components/shared/works-section';
import SectionHeader from '@/components/shared/section-header';
import ContactContent from './contact/_components/contact-content';
import BookingSection from './_components/form/BookingSection';
import { Link } from '@/i18n/navigation';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { domainName } = data;
  const t = await getTranslations<'common'>({
    locale,
    namespace: 'common',
  });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `https://${domainName}/${locale}`,
      siteName: t('title'),
      images: [
        {
          url: '/og-image.jpg', // Placeholder for actual OG image
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg'],
    },
  };
}

export default async function Home() {
  const t = await getTranslations('worksPage');
  const tc = await getTranslations('contactPage');

  return (
    <main className="flex w-full flex-col items-center">
      {/* Hero Section */}
      <div id="home" className="w-full">
        <Hero />
      </div>

      <DoctorStatsSection />

      {/* About Section */}
      <div id="about" className="w-full">
        <ScrollReveal>
          <DoctorProfile />
        </ScrollReveal>
      </div>

      {/* Services Section */}
      <div id="services" className="w-full">
        <HomeServices />
      </div>

      {/* Works Section */}
      <div id="works" className="w-full">
        <ScrollReveal delay={0.1}>
          <section className="bg-secondary/5 border-border/30 flex w-full justify-center border-y py-20 md:py-24">
            <div className="container mx-auto w-full max-w-screen-2xl px-4 xl:px-20">
              <SectionHeader
                badge={t('badge')}
                title={t('title')}
                subtitle={t('subtitle')}
                theme="light"
                className="mb-12"
              />
              <WorksSection showDescription />
              <div className="mt-12 text-center">
                <div className="mt-12 text-center">
                  <Link
                    href="#contact"
                    className="bg-primary text-primary-foreground shadow-primary/10 hover:bg-primary/95 hover:shadow-primary/20 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold shadow-md transition-all duration-300 hover:-translate-y-px hover:shadow-lg active:translate-y-0"
                  >
                    {t('bookingNow')}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>

      {/* Testimonials */}
      <ScrollReveal delay={0.1}>
        <Testimonials />
      </ScrollReveal>

      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-background border-border/30 flex w-full justify-center border-t py-20 md:py-24"
      >
        <div className="w-full max-w-5xl items-start px-4">
          <HomeFAQ />
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-secondary/5 border-border/30 flex w-full justify-center border-t py-20 md:py-24"
      >
        <div className="w-full max-w-7xl items-start px-4">
          <SectionHeader
            title={tc('title')}
            subtitle={tc('subtitle')}
            theme="light"
            className="mb-12"
          />
          <ContactContent />
        </div>
      </section>
      {/* Booking Section */}
      <section
        id="booking"
        className="bg-background border-border/30 flex w-full justify-center border-t"
      >
        <div className="w-full max-w-7xl px-4">
          <BookingSection />
        </div>
      </section>
    </main>
  );
}
