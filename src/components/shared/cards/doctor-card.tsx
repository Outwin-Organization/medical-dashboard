'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

interface DoctorCardComponentProps {
  doctor: DoctorCardProps;
  readMoreLabel: string;
}

export function DoctorCard({ doctor, readMoreLabel }: DoctorCardComponentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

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
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="group relative rounded-3xl p-6 lg:p-8 flex flex-col items-center text-center transition-all duration-400 overflow-hidden cursor-pointer shadow-sm hover:shadow-lg hover:-translate-y-1 bg-surface-raised/70 border border-border backdrop-blur-md"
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

      <div
        className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-6 border-4 border-brand-action/20 transition-all duration-400 group-hover:scale-105 group-hover:shadow-md"
      >
        <Image src={doctor.image} alt={doctor.name} fill sizes="(max-width: 768px) 128px, 160px" className="object-cover" />
      </div>
      
      <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2 group-hover:text-brand-action transition-colors relative z-10">{doctor.name}</h3>
      <p className="text-text-muted text-sm lg:text-base font-medium mb-8 relative z-10">{doctor.specialty}</p>
      
      <Button 
        asChild 
        variant="outline" 
        className="mt-auto w-full rounded-xl border-border bg-transparent hover:bg-brand-action/10 text-foreground hover:text-brand-action transition-all h-12 relative z-10"
      >
        <Link href={`/doctors/${doctor.id}`}>{readMoreLabel}</Link>
      </Button>
    </div>
  );
}

export function DoctorCardSkeleton() {
  return (
    <div
      className="relative rounded-3xl p-6 lg:p-8 flex flex-col items-center text-center overflow-hidden bg-surface-raised/50 border border-border"
    >
      <Skeleton className="w-32 h-32 lg:w-40 lg:h-40 rounded-full mb-6 bg-foreground/10" />
      <Skeleton className="h-6 lg:h-8 w-3/4 mb-2 bg-foreground/10" />
      <Skeleton className="h-4 lg:h-5 w-1/2 mb-8 bg-foreground/10" />
      <Skeleton className="h-12 w-full rounded-xl bg-foreground/10" />
    </div>
  );
}
