'use client';

import Image from 'next/image';
import { useRef } from 'react';

interface DoctorAvatarProps {
  image: string;
  name: string;
}

export default function DoctorAvatar({ image, name }: DoctorAvatarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rootRef.current || !spotRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotRef.current.style.background = `radial-gradient(
      circle at ${x}% ${y}%,
      color-mix(in srgb, var(--color-brand-action) 55%, transparent) 0%,
      transparent 65%
    )`;
  };

  return (
    <div className='flex justify-center w-full'>
      <div className="relative mx-auto lg:mx-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 group">
        {/* Glow border */}
        <div
          className="pointer-events-none absolute -inset-1.5 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 border-[1.5px] border-brand-action/40 shadow-[0_0_20px_4px_var(--color-brand-action)/20,_inset_0_0_20px_4px_var(--color-brand-action)/8]"
        />

        {/* Avatar */}
        <div
          className="relative w-full h-full rounded-3xl overflow-hidden border-[3px] border-brand-action/20 shadow-[0_0_0_1px_var(--color-surface-raised)/50,_0_4px_6px_-1px_rgba(0,0,0,0.1),_0_12px_28px_-4px_var(--color-brand-action)/20,_0_0_50px_var(--color-brand-action)/10] transition-all duration-300 group-hover:scale-[1.02]"
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 224px, 256px"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Badge */}
        <div
          className="absolute -bottom-2 -end-2 rounded-full p-2.5 bg-gradient-to-br from-brand-action to-interactive-primary shadow-[0_4px_12px_var(--color-brand-action)/40] z-10"
        >
          <svg className="w-5 h-5 text-brand-action-text" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
          </svg>
        </div>
      </div>
    </div>
  );
}