'use client';

import React, { useRef } from 'react';
import { StarRating } from '@/components/shared/star-rating';
import { Testimonial } from '@/lib/types/testimonials/testimonials';
import { useLocale } from 'next-intl';

export const TestimonialCard = ({
  testimonial,
  onMouseEnter,
  onMouseLeave,
}: {
  testimonial: Testimonial;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  const locale = useLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const formattedDate = new Date(testimonial.created_at).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rootRef.current || !spotRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotRef.current.style.background = `radial-gradient(
      circle at ${x}% ${y}%,
      color-mix(in srgb, var(--color-brand-action) 12%, transparent) 0%,
      transparent 65%
    )`;
  };

  return (
    <div className="flex h-full flex-col">
      {/* Card */}
      <article
        ref={rootRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="group relative p-3 bg-container/70 flex flex-1 flex-col rounded-xl transition-all duration-400 overflow-hidden shadow-sm hover:shadow-lg border border-border backdrop-blur-md"
      >
        {/* Spotlight */}
        <div
          ref={spotRef}
          className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top gradient line on hover to match ServiceCard */}
        <div
          className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-brand-action to-interactive-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div className='flex gap-3'>
          {/* Avatar */}
          <div
            className="z-20 flex justify-center"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            <div
              className="flex size-15 items-center justify-center rounded-full border text-2xl font-bold shadow-sm bg-container dark:bg-slate-800 transition-transform duration-300 hover:scale-105"
            >
              {testimonial.name?.charAt(0).toUpperCase()}
            </div>
          </div>

          <div className='text-start space-y-3'>
            <div>
              {/* Name */}
              <h3 className="font-bold text-foreground sm:text-sm relative z-10 group-hover:text-brand-action transition-colors">
                {testimonial.name}
              </h3>

              {/* Rating */}
              <StarRating rating={testimonial.rating} />
            </div>
            {/* Message */}
            <p className="wrap-break-words flex-1 text-start leading-relaxed font-medium whitespace-normal text-text-muted min-[400px]:mb-5 sm:mb-6 lg:mb-8 relative z-10">
              {testimonial.message}
            </p>
          </div>

        </div>



        {/* Date */}
        <p className="absolute bottom-2 right-3 text-[12px] text-text-muted/70 z-10">
          {formattedDate}
        </p>
      </article>
    </div>
  );
};
