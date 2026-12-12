'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState } from 'react';

interface DoctorCertificationsProps {
  certifications: string[];
  title: string;
}

export default function DoctorCertifications({
  certifications,
  title,
}: DoctorCertificationsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <h3 className="text-brand-action text-sm font-semibold tracking-widest uppercase">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {certifications.map((src, index) => (
          <Button
            key={index}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            className="border-border hover:border-brand-action focus:ring-ring/50 bg-surface-raised relative h-28 w-28 overflow-hidden rounded-2xl border shadow-md transition-all duration-300 hover:scale-105 focus:ring-2 focus:outline-none sm:h-36 sm:w-36"
            aria-label={`Certification ${index + 1}`}
          >
            <Image
              src={src}
              alt={`Certification ${index + 1}`}
              fill
              sizes="(max-width: 640px) 112px, 144px"
              className="object-contain p-2 transition-transform duration-300 hover:scale-110"
            />
          </Button>
        ))}
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bg-surface-raised relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={certifications[activeIndex]}
              alt={`Certification ${activeIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-contain"
            />
            <Button
              onClick={() => setActiveIndex(null)}
              className="absolute end-3 top-3 rounded-full bg-black/50 p-1.5 text-white transition-colors hover:bg-black/70"
              aria-label="Close"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
