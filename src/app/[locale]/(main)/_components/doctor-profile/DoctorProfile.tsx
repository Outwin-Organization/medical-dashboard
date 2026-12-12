'use client';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/shared/section-header';
import DoctorAvatar from './_components/doctor-avatar';
import DoctorBio from './_components/doctor-bio';

import DoctorEducation from './_components/doctor-education';
import DoctorCertifications from './_components/doctor-certifications';
import { useTranslations } from 'next-intl';
import { data } from '../../../../../../public/data/data';
import { EducationItem } from '../../../../../../public/data/data.types';

export const scrollToSection = () => {
  const el = document.getElementById('booking');
  el?.scrollIntoView({ behavior: 'smooth' });
};

export default function DoctorProfile() {
  const t = useTranslations('doctor');
  const { doctor_profile } = data.doctor;

  // Merge static education (institution + year) with translated degrees from i18n
  const education: EducationItem[] = doctor_profile.education.map(
    (item, index) => ({
      ...item,
      degree: t(`education.${index}.degree`),
    }),
  );

  return (
    <section className="from-background via-primary/5 to-background border-border/40 relative w-full border-y bg-gradient-to-tr py-20 md:py-24">
      {/* Decorative grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:14px_24px]" />

      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-brand-action/10 absolute start-[-10%] top-[-10%] h-[50%] w-[50%] rounded-full blur-[120px]" />
        <div className="bg-interactive-primary/20 absolute end-[-10%] bottom-[-10%] h-[50%] w-[50%] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 xl:px-20">
        {/* Section header */}
        <SectionHeader
          badge={t('section-badge')}
          title={t('section-title')}
          subtitle={t('section-subtitle')}
          theme="light"
          className="mb-16"
        />

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT – Avatar */}
          <div className="relative flex flex-col items-center gap-8 self-start lg:sticky lg:top-32 lg:items-start">
            <DoctorAvatar image={doctor_profile.image} name={t('name')} />
          </div>

          {/* RIGHT – Bio + Education + Certifications + CTA */}
          <div className="flex flex-col gap-8">
            <DoctorBio
              name={t('name')}
              specialty={t('specialty')}
              bio={t('bio')}
              licenseNumber={doctor_profile.licenseNumber}
              yearsOfExperience={doctor_profile.yearsOfExperience}
              licenseLabel={t('license')}
              experienceLabel={t('experience')}
            />

            <DoctorEducation
              education={education}
              title={t('education-title')}
            />

            <DoctorCertifications
              certifications={doctor_profile.certifications}
              title={t('certifications-title')}
            />

            {/* CTA Button */}
            <Button
              onClick={scrollToSection}
              className="text-brand-action-text from-brand-action to-interactive-primary shadow-brand-action/30 animate-cta-pulse inline-flex h-auto w-full items-center gap-2 self-start rounded-full border-none bg-gradient-to-r px-8 py-4 text-base font-bold shadow-lg transition-all hover:opacity-90 sm:w-auto"
            >
              {t('cta')}
              <svg
                className="h-5 w-5 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
