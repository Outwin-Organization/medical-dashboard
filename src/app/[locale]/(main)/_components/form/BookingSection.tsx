'use client';

import { useTranslations } from 'next-intl';
import Booking from '../../_components/form/Booking';
import SectionHeader from '@/components/shared/section-header';

export default function BookingSection() {
  const tBooking = useTranslations('booking');

  return (
    <section className="border-border/40 bg-muted/30 border-b py-16">
      <div className="container mx-auto px-4 xl:px-20">
        <SectionHeader title={tBooking('title')} />
        <div className="mx-auto mt-10 max-w-3xl">
          <Booking />
        </div>
      </div>
    </section>
  );
}
