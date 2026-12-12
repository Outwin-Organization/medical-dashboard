import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import SectionHeader from '@/components/shared/section-header';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { ArrowRight } from 'lucide-react';
import { data } from '../../../../../public/data/data';
import ServiceCard from './_components/service-card';
import Container from '@/components/shared/Container';

export default async function HomeServices() {
  const t = await getTranslations('services');
  const { services } = data

  return (
    <section className="relative py-24 md:py-28 overflow-hidden bg-container border-y border-border/30">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-s-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 inset-e-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <Container className="mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal yOffset={24}>
          <SectionHeader
            badge={t('section-badge')}
            title={
              <>
                {t('section-title-start')}
                <span className="text-primary">{t('section-title-highlight')}</span>
                {t('section-title-end')}
              </>
            }
            subtitle={t('section-subtitle')}
            theme="light"
            className="mb-16"
          />
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delay={index * 0.1}
              yOffset={36}
              className="h-full"
            >
              <div className="h-full min-h-0 flex-1">
                <ServiceCard service={service} />
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.2} yOffset={20} className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/10 hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 text-sm hover:-translate-y-px active:translate-y-0"
          >
            {t('view-all')}
            <ArrowRight size={16} className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5" />
          </a>
        </ScrollReveal>

      </Container>

    </section>
  );
}
