import { getTranslations } from 'next-intl/server';
import SectionHeader from '@/components/shared/section-header';
import TestimonialsCarousel from './testimonial-carousel';
import Section from '@/components/shared/section';

export default async function Testimonials() {
  const t = await getTranslations('testimonials');

  return (
    <Section>
      {/* Title */}
      <SectionHeader
        badge={t('section-badge')}
        title={t('page-title')}
        subtitle={t('page-subtitle')}
        theme="light"
        className="mb-12"
      />
      {/* Testimonials Carousel */}
      <TestimonialsCarousel />
    </Section>
  );
}
