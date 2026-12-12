'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useMemo } from 'react';

import { useLocale, useTranslations } from 'next-intl';
import Autoplay from 'embla-carousel-autoplay';
import { Testimonial } from '@/lib/types/testimonials/testimonials';
import { TestimonialCard } from './testimonial-card';
import Section from '@/components/shared/section';
import { data } from '../../../../../../public/data/data';
import Container from '@/components/shared/Container';

type TestimonialsCarouselProps = {
  feedback: Testimonial[] | null;
};

export default function TestimonialsCarousel() {
  // Translation
  const t = useTranslations('testimonials');
  const { reviews } = data.doctor

  // Translation
  const locale = useLocale();
  const isRTL = locale === 'ar';

  // Ref
  const plugin = useMemo(
    () =>
      Autoplay({
        delay: 2000,
        stopOnInteraction: true,
        stopOnMouseEnter: false,
        stopOnFocusIn: true,
      }),
    [],
  );

  const feedback = reviews

  return (
    <section id="testimonials">
      {/* use Static Color because wait design system */}
      <div className="my-6 w-full bg-card py-10 sm:my-11 sm:py-20 md:py-10 flex justify-center">
        <Container className="w-full">
          <Carousel
            plugins={[plugin]}
            opts={{
              align: 'start',
              loop: true,
              direction: isRTL ? 'rtl' : 'ltr',
            }}
          >
            <CarouselContent className="-ml-1 sm:-ml-1">
              {feedback && feedback.length > 0 ? (
                feedback.map((testimonial) => (
                  <CarouselItem
                    key={testimonial.id}
                    className="flex py-2 pl-2 sm:py-4 sm:pr-4 sm:pl-4 md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="h-full w-full">
                      <TestimonialCard testimonial={testimonial} />
                    </div>
                  </CarouselItem>
                ))
              ) : (
                <CarouselItem className="flex w-full items-center justify-center py-10">
                  <p className="text-muted-foreground text-lg">
                    {t('testimonial-empty')}
                  </p>
                </CarouselItem>
              )}
            </CarouselContent>
          </Carousel>
        </Container>
      </div>
    </section>
  );
}
