'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { WORKS_CASE_IMAGES } from '@/lib/works-images';
import Image from 'next/image';

const MAX_CARDS = 4;

type WorksSectionProps = {
  limit?: number;
  showDescription?: boolean;
};

export default function WorksSection({
  limit,
  showDescription = false,
}: WorksSectionProps) {
  const t = useTranslations('worksPage');

  const cases = WORKS_CASE_IMAGES.map((imageSrc, index) => {
    const id = String(index + 1);
    return {
      id,
      beforeSrc: imageSrc,
      afterSrc: imageSrc,
      title: t(`cases.${id}.title`),
      description: t(`cases.${id}.description`),
    };
  });

  const cardCount = limit ? Math.min(limit, MAX_CARDS) : MAX_CARDS;
  const displayedCases = cases.slice(0, cardCount);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {displayedCases.map((c) => (
          <div
            key={c.id}
            className={`bg-card/50 border-border/50 hover:border-primary/20 flex h-full flex-col rounded-3xl border shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md ${
              showDescription ? 'gap-3 p-3 sm:p-4' : 'p-4 sm:p-5'
            }`}
          >
            <Image
              src={c.afterSrc}
              alt={c.title}
              width={400}
              height={400}
              className="aspect-square w-full rounded-2xl object-cover"
            />

            {showDescription ? (
              <div className="flex flex-col gap-1 px-0.5">
                <h3 className="text-foreground line-clamp-2 text-sm leading-snug font-bold">
                  {c.title}
                </h3>
                <p className="text-muted-foreground line-clamp-3 text-xs leading-relaxed">
                  {c.description}
                </p>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
